import { mkdir, mkdtemp, readdir, rename, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, extname, relative, resolve } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { buildWrapperReadme, README_ASSET_DIR, sliceAssetPath } from "../src/lib/readme-export";
import { getSliceDocument } from "../src/lib/render-document";
import { extractStyles, splitSource, type Segment } from "../src/lib/segments";
import { SLICE_WIDTHS, type RenderTheme, type SliceSize } from "../src/lib/theme";

/* ---------- Options: flags, or RPP_* environment variables ---------- */

const USAGE = `Usage: bun run export <README.source.md> [output-dir] [options]

  --format webp|png          still images (default webp; RPP_FORMAT)
  --quality lossless|1-100   WebP quality (default lossless; RPP_QUALITY)
  --effort 0-9               WebP compression effort: higher is smaller and slower (default 6; RPP_EFFORT)
  --wide-scale <n>           pixel density of desktop images (default ${SLICE_WIDTHS.wide.scale}; RPP_WIDE_SCALE)
  --narrow-scale <n>         pixel density of phone images (default ${SLICE_WIDTHS.narrow.scale}; RPP_NARROW_SCALE)
  --animation webp|gif       animated slices (default webp; RPP_ANIMATION)`;

const positional: string[] = [];
const flags = new Map<string, string>();
for (let index = 2; index < process.argv.length; index += 1) {
  const arg = process.argv[index];
  if (arg === "--help" || arg === "-h") { console.log(USAGE); process.exit(0); }
  if (!arg.startsWith("--")) { positional.push(arg); continue; }
  const [name, inline] = arg.slice(2).split("=", 2);
  const value = inline ?? process.argv[++index];
  if (value === undefined) throw new Error(`--${name} needs a value.\n\n${USAGE}`);
  flags.set(name, value);
}
function option(name: string, fallback: string): string {
  return flags.get(name) ?? process.env[`RPP_${name.toUpperCase().replaceAll("-", "_")}`] ?? fallback;
}
function numberOption(name: string, fallback: number, min: number, max: number): number {
  const value = Number(option(name, String(fallback)));
  if (!Number.isFinite(value) || value < min || value > max) throw new Error(`--${name} must be a number from ${min} to ${max}.`);
  return value;
}
const known = new Set(["format", "quality", "effort", "wide-scale", "narrow-scale", "animation"]);
for (const name of flags.keys()) if (!known.has(name)) throw new Error(`Unknown option --${name}.\n\n${USAGE}`);

const options = {
  format: option("format", "webp") as "webp" | "png",
  quality: option("quality", "lossless"),
  effort: numberOption("effort", 6, 0, 9),
  scale: { wide: numberOption("wide-scale", SLICE_WIDTHS.wide.scale, 1, 4), narrow: numberOption("narrow-scale", SLICE_WIDTHS.narrow.scale, 1, 4) },
  animation: option("animation", "webp") as "webp" | "gif",
};
if (!["webp", "png"].includes(options.format)) throw new Error(`--format must be webp or png.`);
if (!["webp", "gif"].includes(options.animation)) throw new Error(`--animation must be webp or gif.`);
const lossless = options.quality === "lossless";
const quality = lossless ? 100 : numberOption("quality", 90, 1, 100);

const [input, outputDir = "export"] = positional;
if (!input) throw new Error(USAGE);

const rootDir = process.cwd();
const sourcePath = resolve(input);
const sourceDir = dirname(sourcePath);
const fontsDir = resolve(import.meta.dir, "../public/fonts");
const exportRoot = resolve(rootDir, outputDir);
const assetsDir = resolve(exportRoot, README_ASSET_DIR);
const wrapperPath = resolve(exportRoot, "README.md");

const ASSET_EXTENSIONS = new Set([".apng", ".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp", ".woff2"]);

/**
 * `<!-- rpp:include "art/hello.svg" -->` inside a slice is replaced by that file's text, read
 * next to README.source.md. It keeps big artwork (an inline SVG, say) out of the source file.
 */
async function resolveIncludes(text: string): Promise<string> {
  const pattern = /<!--\s*rpp:include\s+"([^"]+)"\s*-->/g;
  let out = text;
  for (const match of text.matchAll(pattern)) {
    const target = resolve(sourceDir, match[1]);
    if (relative(sourceDir, target).startsWith("..")) throw new Error(`rpp:include "${match[1]}" points outside the README's folder.`);
    const file = Bun.file(target);
    if (!(await file.exists())) throw new Error(`rpp:include "${match[1]}": no such file next to ${sourcePath}.`);
    out = out.replace(match[0], (await file.text()).replace(/^<\?xml[^>]*>\s*/, ""));
  }
  return out;
}

const source = await resolveIncludes(await Bun.file(sourcePath).text());
const segments = splitSource(source);
const sharedCss = extractStyles(source);
const slices = segments.filter((segment): segment is Extract<Segment, { kind: "slice" }> => segment.kind === "slice");
const lives = segments.filter((segment) => segment.kind === "live");

if (slices.length === 0) throw new Error("Nothing to render: the source has no slice content.");

/* ---------- Tokens: facts about this README, filled in at render time ---------- */

function fillTokens(markdown: string, id: string, heights: Record<string, number>): string {
  const pngs = slices.length * 4;
  return markdown
    .replaceAll("{{rpp.slices}}", String(slices.length))
    .replaceAll("{{rpp.lives}}", String(lives.length))
    .replaceAll("{{rpp.pngs}}", String(pngs))
    .replaceAll("{{rpp.wide}}", String(SLICE_WIDTHS.wide.width))
    .replaceAll("{{rpp.narrow}}", String(SLICE_WIDTHS.narrow.width));
}

/* ---------- A tiny server: slice documents, fonts, and assets next to the source ---------- */

let heights: Record<string, number> = {};

function safeJoin(base: string, pathname: string): string | null {
  const target = resolve(base, `.${decodeURIComponent(pathname)}`);
  const rel = relative(base, target);
  return rel.startsWith("..") || rel === "" ? null : target;
}

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/slice") {
      const slice = slices.find((candidate) => candidate.id === url.searchParams.get("id"));
      const theme = (url.searchParams.get("theme") ?? "light") as RenderTheme;
      if (!slice) return new Response("Unknown slice", { status: 404 });
      const html = getSliceDocument(fillTokens(slice.source, slice.id, heights), theme, {
        id: slice.id,
        index: slice.index,
        total: slices.length,
      }, sharedCss);
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    const base = url.pathname.startsWith("/fonts/") ? fontsDir : sourceDir;
    const pathname = url.pathname.startsWith("/fonts/") ? url.pathname.slice("/fonts".length) : url.pathname;
    const filePath = safeJoin(base, pathname);
    if (!filePath || !ASSET_EXTENSIONS.has(extname(filePath).toLowerCase())) return new Response("Not found", { status: 404 });
    const file = Bun.file(filePath);
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});

/* ---------- Rendering ---------- */

async function openSlice(browser: Browser, id: string, theme: RenderTheme, size: SliceSize, scaleOverride?: number): Promise<{ page: Page; failures: string[] }> {
  const { width } = SLICE_WIDTHS[size];
  const scale = scaleOverride ?? options.scale[size];
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: scale, colorScheme: theme });
  const failures: string[] = [];
  page.on("response", (response) => {
    if (!response.ok() && ["image", "font"].includes(response.request().resourceType())) failures.push(`${response.status()} ${response.url()}`);
  });
  page.on("requestfailed", (request) => failures.push(`${request.failure()?.errorText ?? "failed"} ${request.url()}`));

  await page.goto(`http://127.0.0.1:${server.port}/slice?id=${encodeURIComponent(id)}&theme=${theme}`, { waitUntil: "networkidle" });
  const broken = await page.evaluate(async () => {
    await Promise.all(["Mona Sans", "Hubot Sans", "Monaspace Neon", "Monaspace Radon"].map((family) => document.fonts.load(`16px "${family}"`)));
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((image) =>
        image.complete ? null : new Promise((done) => { image.addEventListener("load", done, { once: true }); image.addEventListener("error", done, { once: true }); }),
      ),
    );
    return Array.from(document.images).filter((image) => image.naturalWidth === 0).map((image) => image.currentSrc || image.src);
  });
  failures.push(...broken.map((src) => `broken image ${src}`));
  // Animated slices: stop the clock at the first frame, so the still image is exactly the loop's start.
  await setClock(page, 0);
  return { page, failures };
}

/* ---------- Animation: a stopped clock, so every frame and every export is the same ---------- */

/** Frames per second in animated slices. Frames are the first thing to cut for size: slow motion reads fine at 12. */
const GIF_FPS = 12;
/** GIFs render lighter than stills (2x and 3x): about 1.5x what GitHub shows, sharp on most screens. */
const GIF_SCALE: Record<SliceSize, number> = { wide: 1.5, narrow: 2 };
const GIF_BUDGET_KB = 4 * 1024;

async function setClock(page: Page, ms: number) {
  await page.evaluate((time) => {
    for (const animation of document.getAnimations()) {
      animation.pause();
      animation.currentTime = time;
    }
  }, ms);
}

function assertNoFailures(label: string, failures: string[]) {
  if (failures.length === 0) return;
  throw new Error(`Export failed for ${label} because one or more images or fonts did not load:\n${failures.map((f) => `- ${f}`).join("\n")}`);
}

/* ---------- Layout checks: problems an agent might miss when it looks at the images ---------- */

/** On GitHub a narrow slice is drawn at about 324 px, so its text shrinks by this much. */
const NARROW_DISPLAY_SCALE = 324 / SLICE_WIDTHS.narrow.width;

async function checkLayout(page: Page, id: string, size: SliceSize): Promise<string[]> {
  const scale = size === "narrow" ? NARROW_DISPLAY_SCALE : 1;
  const found = await page.evaluate((scale) => {
    const slice = document.querySelector(".slice") as HTMLElement;
    const box = slice.getBoundingClientRect();
    const out: string[] = [];
    const seen = new Set<string>();
    const name = (el: Element) => {
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
      return `<${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? ` class="${el.className}"` : ""}> "${text}"`;
    };
    const add = (message: string) => { if (!seen.has(message)) { seen.add(message); out.push(message); } };
    for (const el of Array.from(slice.querySelectorAll("*"))) {
      if (el.closest('svg, [aria-hidden="true"], .blob')) continue;
      const hasText = Array.from(el.childNodes).some((node) => node.nodeType === 3 && (node.textContent ?? "").trim());
      if (!hasText) continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      // Display type is often set a hair into the margin on purpose: allow a tenth of its size.
      const give = Math.max(1, parseFloat(style.fontSize) * 0.1);
      if (rect.right > box.right + give || rect.left < box.left - give) add(`text runs off the side of the slice: ${name(el)}`);
      else if (rect.bottom > box.bottom + 1 || rect.top < box.top - 1) add(`text is cut off at the top or bottom: ${name(el)}`);
      const html = el as HTMLElement;
      if (/(hidden|clip)/.test(style.overflow + style.overflowX) && html.scrollWidth > html.clientWidth + 1) add(`text is clipped by its box: ${name(el)}`);
      const shown = parseFloat(style.fontSize) * scale;
      if (shown < 11) add(`text shows at ${shown.toFixed(1)} px on GitHub, too small to read (keep it 12 px or more; mark pure decoration aria-hidden="true"): ${name(el)}`);
    }
    for (const a of Array.from(slice.querySelectorAll("a[href]"))) add(`a link inside a slice can't be clicked (it's an image): ${name(a)}. Move it to a live block.`);
    if (slice.querySelector(".code-block")) add("a code block inside a slice can't be copied. Put commands people run in a live block.");
    if (box.height > (scale === 1 ? 900 : 1500)) add(`slice is ${Math.round(box.height)} px tall: split it, or cut content, so it fits about one screen`);
    if ((slice.innerText ?? "").trim() === "" && slice.querySelectorAll("img, svg, i, div").length === 0) add("slice is empty");
    return out;
  }, scale);
  return found.map((message) => `${id} (${size}): ${message}`);
}

const warnings: string[] = [];

await rm(assetsDir, { recursive: true, force: true });
await mkdir(assetsDir, { recursive: true });

// One browser for the whole export, closed only at the very end. Bun 1.3 can close a finished
// child's pipes a second time when it is garbage-collected; if a later Chromium had reused those
// descriptors, its DevTools pipe dies and Playwright waits forever (oven-sh/bun#34785).
const browser = await chromium.launch();
const altText: Record<string, string> = {};

try {
  // Pass 1: measure every slice at the GitHub column width, so the map can be drawn to scale.
  for (const slice of slices) {
    const { page, failures } = await openSlice(browser, slice.id, "dark", "wide");
    assertNoFailures(`${slice.id} (measure)`, failures);
    heights[slice.id] = Math.round(await page.locator(".slice").evaluate((element) => element.getBoundingClientRect().height));
    await page.close();
  }

  // Pass 2: four images per slice.
  const jobs = slices.flatMap((slice) =>
    (["dark", "light"] as const).flatMap((theme) => (["wide", "narrow"] as const).map((size) => ({ slice, theme, size }))),
  );

  await Promise.all(
    Array.from({ length: 4 }, async (_, worker) => {
      for (let index = worker; index < jobs.length; index += 4) {
        const { slice, theme, size } = jobs[index];
        const { page, failures } = await openSlice(browser, slice.id, theme, size);
        try {
          assertNoFailures(`${slice.id} ${theme} ${size}`, failures);
          const target = page.locator(".slice");
          if (theme === "light" && size === "wide") {
            altText[slice.id] = await target.evaluate((element) => {
              const clone = element.cloneNode(true) as HTMLElement;
              clone.querySelectorAll('[aria-hidden="true"], .crop, .slug, svg').forEach((node) => node.remove());
              document.body.append(clone);
              const text = clone.innerText.replace(/\s+/g, " ").trim();
              clone.remove();
              return text;
            });
          }
          if (theme === "dark") warnings.push(...(await checkLayout(page, slice.id, size)));
          await target.screenshot({ path: resolve(exportRoot, sliceAssetPath(slice.id, theme, size)), animations: slice.animate ? "allow" : "disabled" });
        } finally {
          await page.close();
        }
      }
    }),
  );
} catch (error) {
  await browser.close();
  throw error;
}

// Pass 3: animated slices become looping GIFs, one frame at a time on a stopped clock.
const animated = slices.filter((slice) => slice.animate);
const gifSizes: string[] = [];
if (animated.length) {
  if (!Bun.which("ffmpeg")) throw new Error(`Slice "${animated[0].id}" is animated, and animated slices need ffmpeg on the PATH.`);
  {
    const variants = animated.flatMap((slice) =>
      (["dark", "light"] as const).flatMap((theme) => (["wide", "narrow"] as const).map((size) => ({ slice, theme, size }))),
    );
    // One at a time: each GIF is a few dozen screenshots, and their order keeps memory low.
    for (const { slice, theme, size } of variants) {
      const frames = await mkdtemp(resolve(tmpdir(), "rpp-frames-"));
      try {
        const count = Math.round(slice.animate! * GIF_FPS);
        const { page, failures } = await openSlice(browser, slice.id, theme, size, Math.min(GIF_SCALE[size], options.scale[size]));
        try {
          assertNoFailures(`${slice.id} ${theme} ${size} (animation)`, failures);
          // A clipped page screenshot skips the element checks Playwright runs on every call.
          const box = await page.locator(".slice").evaluate((element) => {
            const rect = element.getBoundingClientRect();
            return { x: rect.x, y: rect.y + window.scrollY, width: rect.width, height: rect.height };
          });
          await page.setViewportSize({ width: SLICE_WIDTHS[size].width, height: Math.ceil(box.y + box.height) });
          for (let frame = 0; frame < count; frame += 1) {
            await setClock(page, (frame / count) * slice.animate! * 1000);
            await page.screenshot({ path: resolve(frames, `${String(frame).padStart(4, "0")}.png`), clip: box, animations: "allow", caret: "initial" });
          }
        } finally {
          await page.close();
        }
        const out = resolve(exportRoot, sliceAssetPath(slice.id, theme, size).replace(/\.png$/, `.anim.${options.animation}`));
        // Chromium writes some frames as RGBA and some as RGB. A format change mid-stream rebuilds
        // ffmpeg's filters, and ffmpeg 9's paletteuse then fails and quietly drops every frame after
        // it. So: never rebuild (-reinit_filter 0), and convert everything to rgb24 first.
        const input = ["ffmpeg", "-loglevel", "error", "-y", "-framerate", String(GIF_FPS), "-reinit_filter", "0", "-i", resolve(frames, "%04d.png")];
        const ffmpeg = Bun.spawn(options.animation === "gif" ? [
          ...input,
          "-vf", "format=rgb24,split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle",
          "-loop", "0", out,
        ] : [
          // Animated WebP: full colour, no 256-colour palette, usually far smaller than a GIF.
          ...input, "-vf", "format=rgb24", "-c:v", "libwebp_anim",
          ...(lossless ? ["-lossless", "1", "-quality", "75"] : ["-quality", String(quality)]),
          "-compression_level", String(Math.min(options.effort, 6)), "-loop", "0", out,
        ], { stderr: "pipe" });
        if ((await ffmpeg.exited) !== 0) throw new Error(`ffmpeg failed for ${slice.id} ${theme} ${size}:\n${await new Response(ffmpeg.stderr).text()}`);
        const kb = Math.round((await stat(out)).size / 1024);
        if (kb > GIF_BUDGET_KB) warnings.push(`${slice.id} (${size}, ${theme}): the animation is ${(kb / 1024).toFixed(1)} MB. Keep each under ${GIF_BUDGET_KB / 1024} MB: shorten the loop, move less of the slice, or use flatter colours.`);
        gifSizes.push(`${slice.id}.${theme}${size === "narrow" ? ".narrow" : ""}.${options.animation} ${kb} KB`);
      } finally {
        await rm(frames, { recursive: true, force: true });
      }
    }
  }
}

await browser.close();
server.stop(true);

/* ---------- Still images: WebP by default, PNG on request ---------- */

const stills = (await readdir(assetsDir)).filter((name) => name.endsWith(".png")).map((name) => resolve(assetsDir, name));

/** Run jobs a few at a time, one per CPU core. */
async function pool<T>(items: T[], run: (item: T) => Promise<void>) {
  const lanes = Math.max(1, navigator.hardwareConcurrency || 4);
  let next = 0;
  await Promise.all(Array.from({ length: lanes }, async () => { while (next < items.length) await run(items[next++]); }));
}

async function exec(command: string[]) {
  const child = Bun.spawn(command, { stderr: "pipe" });
  if ((await child.exited) !== 0) throw new Error(`${command[0]} failed:\n${await new Response(child.stderr).text()}`);
}

let stillFormat: "webp" | "png" = options.format;
if (options.format === "webp") {
  // cwebp (libwebp's own tool) compresses best; ffmpeg's libwebp is the fallback.
  const cwebp = Bun.which("cwebp");
  const ffmpeg = Bun.which("ffmpeg");
  const encode = cwebp
    ? (png: string, webp: string) => exec([cwebp, "-quiet", "-metadata", "none", ...(lossless ? ["-lossless", "-z", String(options.effort)] : ["-q", String(quality), "-m", String(Math.min(options.effort, 6)), "-sharp_yuv"]), png, "-o", webp])
    : ffmpeg
      ? (png: string, webp: string) => exec([ffmpeg, "-loglevel", "error", "-y", "-i", png, "-c:v", "libwebp", ...(lossless ? ["-lossless", "1", "-quality", "75"] : ["-quality", String(quality)]), "-compression_level", String(Math.min(options.effort, 6)), webp])
      : null;
  if (encode) {
    await pool(stills, async (png) => { await encode(png, png.replace(/\.png$/, ".webp")); await rm(png); });
  } else {
    stillFormat = "png";
    warnings.push("WebP needs cwebp (libwebp) or ffmpeg on the PATH; wrote PNG instead. Install one, or pass --format png to say so.");
  }
}
// Lossless squeeze if optipng is around: slices are mostly flat colour.
if (stillFormat === "png" && Bun.which("optipng")) {
  await pool(stills, (file) => exec(["optipng", "-quiet", "-o2", "-strip", "all", file]));
}

// Content-hashed file names, so GitHub and browsers never serve a stale slice after a re-export.
const hashedPaths = new Map<string, string>();
for (const name of await readdir(assetsDir)) {
  const ext = name.match(/\.(png|gif|webp)$/)?.[1];
  if (!ext) continue;
  const file = resolve(assetsDir, name);
  const hash = new Bun.CryptoHasher("sha256").update(await Bun.file(file).arrayBuffer()).digest("hex").slice(0, 10);
  const hashedName = name.replace(/\.(png|gif|webp)$/, `.${hash}.${ext}`);
  await rename(file, resolve(assetsDir, hashedName));
  hashedPaths.set(`${README_ASSET_DIR}/${name}`, `${README_ASSET_DIR}/${hashedName}`);
}

await Bun.write(
  wrapperPath,
  buildWrapperReadme(segments, altText, { still: stillFormat, animation: options.animation }, (path) => {
    const hashed = hashedPaths.get(path);
    if (!hashed) throw new Error(`No rendered asset for ${path}`);
    return hashed;
  }),
);

let bytes = 0;
for (const name of await readdir(assetsDir)) bytes += (await stat(resolve(assetsDir, name))).size;

console.log(`Exported ${slices.length} slices (${slices.length * 4} ${stillFormat.toUpperCase()}s${animated.length ? `, ${animated.length * 4} animated ${options.animation.toUpperCase()}s` : ""}, ${Math.round(bytes / 1024)} KB) and ${lives.length} live islands.`);
console.log(`Wrapper README: ${wrapperPath}`);
if (gifSizes.length) console.log(`Animations: ${gifSizes.sort().join(", ")}`);
console.log(`Slice heights at ${SLICE_WIDTHS.wide.width} px: ${slices.map((slice) => `${slice.id} ${heights[slice.id]}`).join(", ")}`);

if (warnings.length) {
  console.log(`\nChecks: ${warnings.length} to fix`);
  for (const warning of warnings.sort()) console.log(`- ${warning}`);
} else {
  console.log("Checks: none to fix");
}

// Playwright can leave handles open; the work is done.
process.exit(0);
