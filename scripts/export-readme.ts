import { mkdir, readdir, rename, rm, stat } from "node:fs/promises";
import { dirname, extname, relative, resolve } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { buildWrapperReadme, README_ASSET_DIR, sliceAssetPath } from "../src/lib/readme-export";
import { getSliceDocument } from "../src/lib/render-document";
import { estimateLiveHeight, splitSource, type Segment } from "../src/lib/segments";
import { SLICE_WIDTHS, type RenderTheme, type SliceSize } from "../src/lib/theme";

const input = process.argv[2];
const outputDir = process.argv[3] ?? "export";

if (!input) {
  throw new Error("Usage: bun run scripts/export-readme.ts <input-readme> [output-dir]");
}

const rootDir = process.cwd();
const sourcePath = resolve(input);
const sourceDir = dirname(sourcePath);
const fontsDir = resolve(import.meta.dir, "../public/fonts");
const exportRoot = resolve(rootDir, outputDir);
const assetsDir = resolve(exportRoot, README_ASSET_DIR);
const wrapperPath = resolve(exportRoot, "README.md");

const ASSET_EXTENSIONS = new Set([".apng", ".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp", ".woff2"]);

const source = await Bun.file(sourcePath).text();
const segments = splitSource(source);
const slices = segments.filter((segment): segment is Extract<Segment, { kind: "slice" }> => segment.kind === "slice");
const lives = segments.filter((segment) => segment.kind === "live");

if (slices.length === 0) throw new Error("Nothing to render: the source has no slice content.");

/* ---------- Tokens: facts about this README, filled in at render time ---------- */

function escapeText(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** This README's real layers as flat sheets, pulled apart in an isometric stack. Heights follow the real render. */
function buildStack(heights: Record<string, number>): string {
  const layers = segments.map((segment) => {
    const height = segment.kind === "slice" ? heights[segment.id] ?? 500 : estimateLiveHeight(segment.source);
    const firstLine = segment.kind === "live" ? segment.source.split("\n").find((line) => line.trim()) ?? "" : "";
    const name = segment.kind === "slice" ? `${segment.id}.png` : firstLine.replace(/\*\*/g, "").slice(0, 24);
    return { kind: segment.kind, height, name };
  });
  const gap = Math.min(80, 330 / Math.max(1, layers.length - 1));
  const sheets = layers.map((layer, index) => {
    const h = Math.round(Math.max(60, Math.min(170, layer.height * 0.15)));
    const z = Math.round((layers.length - 1 - index) * gap);
    const lines = Math.max(1, Math.floor((h - 40) / 11));
    const bars = Array.from({ length: lines }, (_, i) => {
      const big = layer.kind === "slice" && index === 0 && i === 0;
      const width = big ? 78 : 30 + ((i * 37 + index * 23) % 62);
      return `<i class="${big ? "big" : ""}" style="width:${width}%"></i>`;
    }).join("");
    return `<div class="sheet sheet--${layer.kind}" style="top:${-h / 2}px;height:${h}px;transform:translateZ(${z}px)"><div class="sheet__face"><span class="sheet__name">${escapeText(layer.name)}</span><div class="sheet__lines">${bars}</div></div></div>`;
  });
  return `<div class="stackfig" aria-hidden="true"><div class="stackfig__iso">${sheets.join("")}</div><span class="note" style="left:0;top:8px">this README, taken apart ↘</span><div class="stackfig__key stackfig__key--l"><span class="key key--slice">rendered image</span><span class="key key--live">real Markdown</span></div><div class="stackfig__key stackfig__key--r"><span class="label">${layers.length} layers</span><span class="label">heights to scale</span></div></div>`;
}

function fillTokens(markdown: string, id: string, heights: Record<string, number>): string {
  const pngs = slices.length * 4;
  return markdown
    .replaceAll("{{rpp.stack}}", buildStack(heights))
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
      });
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

async function openSlice(browser: Browser, id: string, theme: RenderTheme, size: SliceSize): Promise<{ page: Page; failures: string[] }> {
  const { width, scale } = SLICE_WIDTHS[size];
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
  return { page, failures };
}

function assertNoFailures(label: string, failures: string[]) {
  if (failures.length === 0) return;
  throw new Error(`Export failed for ${label} because one or more images or fonts did not load:\n${failures.map((f) => `- ${f}`).join("\n")}`);
}

await rm(assetsDir, { recursive: true, force: true });
await mkdir(assetsDir, { recursive: true });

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
          await target.screenshot({ path: resolve(exportRoot, sliceAssetPath(slice.id, theme, size)), animations: "disabled" });
        } finally {
          await page.close();
        }
      }
    }),
  );
} finally {
  await browser.close();
  server.stop(true);
}

// Lossless squeeze if optipng is around: slices are mostly flat colour.
if (Bun.which("optipng")) {
  const files = (await readdir(assetsDir)).filter((name) => name.endsWith(".png")).map((name) => resolve(assetsDir, name));
  await Promise.all(files.map((file) => Bun.spawn(["optipng", "-quiet", "-o2", "-strip", "all", file]).exited));
}

// Content-hashed file names, so GitHub and browsers never serve a stale slice after a re-export.
const hashedPaths = new Map<string, string>();
for (const name of await readdir(assetsDir)) {
  if (!name.endsWith(".png")) continue;
  const file = resolve(assetsDir, name);
  const hash = new Bun.CryptoHasher("sha256").update(await Bun.file(file).arrayBuffer()).digest("hex").slice(0, 10);
  const hashedName = name.replace(/\.png$/, `.${hash}.png`);
  await rename(file, resolve(assetsDir, hashedName));
  hashedPaths.set(`${README_ASSET_DIR}/${name}`, `${README_ASSET_DIR}/${hashedName}`);
}

await Bun.write(
  wrapperPath,
  buildWrapperReadme(segments, altText, (path) => {
    const hashed = hashedPaths.get(path);
    if (!hashed) throw new Error(`No rendered asset for ${path}`);
    return hashed;
  }),
);

let bytes = 0;
for (const name of await readdir(assetsDir)) bytes += (await stat(resolve(assetsDir, name))).size;

console.log(`Exported ${slices.length} slices (${slices.length * 4} PNGs, ${Math.round(bytes / 1024)} KB) and ${lives.length} live islands.`);
console.log(`Wrapper README: ${wrapperPath}`);
console.log(`Slice heights at ${SLICE_WIDTHS.wide.width} px: ${slices.map((slice) => `${slice.id} ${heights[slice.id]}`).join(", ")}`);
