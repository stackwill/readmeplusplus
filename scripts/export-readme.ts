import { mkdir, readdir, rename, rm, stat } from "node:fs/promises";
import { dirname, extname, relative, resolve } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { buildWrapperReadme, README_ASSET_DIR, sliceAssetPath } from "../src/lib/readme-export";
import { getSliceDocument } from "../src/lib/render-document";
import { splitSource, type Segment } from "../src/lib/segments";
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

function summarize(source: string): string {
  const text = source
    .replace(/<[^>]+>/g, " ")
    .replace(/[`*_#>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 44 ? `${text.slice(0, 43)}…` : text;
}

/** Source blocks on the left, what GitHub shows on the right: generated from this file's real segments. */
function buildFigure(): string {
  const rows = segments.map((segment) => {
    if (segment.kind === "slice") {
      return `<div class="src row--slice"><b><span class="tag-long">&lt;!-- rpp:slice id="${segment.id}" --&gt;</span><span class="tag-short">slice "${segment.id}"</span></b><span class="sum">${escapeText(summarize(segment.source))}</span></div><div class="arrow row--slice">→</div><div class="out out--slice">${segment.id}<small>image · 4 PNGs</small></div>`;
    }
    const first = segment.source.split("\n").find((line) => line.trim()) ?? "";
    const heading = segment.source.match(/^##\s+(.+)$/m)?.[1];
    return `<div class="src row--live"><b><span class="tag-long">&lt;!-- rpp:live --&gt;</span><span class="tag-short">live</span></b><span class="sum">${escapeText(first.slice(0, 44))}</span></div><div class="arrow row--live">→</div><div class="out out--live">${escapeText(heading ?? summarize(first))}<small>real Markdown</small></div>`;
  });
  return `<div class="figure"><span class="label figure__head">README.source.md</span><span></span><span class="label figure__head"><span class="wide">README.md on GitHub</span><span class="narrow">on GitHub</span></span>${rows.join("")}</div>`;
}

function fillTokens(markdown: string, id: string, heights: Record<string, number>): string {
  const pngs = slices.length * 4;
  return markdown
    .replaceAll("{{rpp.figure}}", buildFigure())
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
