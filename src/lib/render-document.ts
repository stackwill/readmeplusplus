import { renderMarkdown } from "./markdown";
import { extractStyles, splitSource } from "./segments";
import { GITHUB_RENDER_THEMES, SLICE_WIDTHS, type RenderTheme } from "./theme";

/** GitHub draws README text in the visitor's system font (SF Pro, Segoe UI, Noto Sans). Inter is the open stand-in closest to SF Pro. */
const SANS = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif';
const DISPLAY = '"Hubot Sans", "Mona Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const MONO = '"Monaspace Neon", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const NOTE = '"Monaspace Radon", "Monaspace Neon", ui-monospace, monospace';

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function fontFaces(): string {
  return `
    @font-face { font-family: "Mona Sans"; src: url("/fonts/mona-sans-200_900-normal.woff2") format("woff2"); font-weight: 200 900; font-stretch: 75% 125%; font-display: block; }
    @font-face { font-family: "Inter"; src: url("/fonts/inter-latin-var.woff2") format("woff2"); font-weight: 100 900; font-display: block; }
    @font-face { font-family: "Hubot Sans"; src: url("/fonts/hubot-sans-200_900-normal.woff2") format("woff2"); font-weight: 200 900; font-stretch: 75% 125%; font-display: block; }
    @font-face { font-family: "Monaspace Neon"; src: url("/fonts/monaspace-neon-var.woff2") format("woff2"); font-weight: 200 800; font-stretch: 100% 125%; font-display: block; }
    @font-face { font-family: "Monaspace Radon"; src: url("/fonts/monaspace-radon-var.woff2") format("woff2"); font-weight: 200 800; font-stretch: 100% 125%; font-display: block; }`;
}

function styles(theme: RenderTheme): string {
  const p = GITHUB_RENDER_THEMES[theme];
  return `
    ${fontFaces()}
    :root {
      color-scheme: ${p.colorScheme};
      --ground: ${p.ground}; --ink: ${p.ink}; --text: ${p.text}; --muted: ${p.muted};
      --line: ${p.line}; --line-strong: ${p.lineStrong}; --subtle: ${p.subtle};
      --proof: ${p.proof}; --proof-soft: ${p.proofSoft}; --live: ${p.live}; --live-soft: ${p.liveSoft};
      --link: ${p.link}; --code: ${p.code}; --rule: ${p.rule};
      --font-text: ${SANS}; --font-display: ${DISPLAY}; --font-mono: ${MONO}; --font-note: ${NOTE};
      --w1: ${p.blob[0]}; --w2: ${p.blob[1]}; --w3: ${p.blob[2]}; --w4: ${p.blob[3]};
      --mark: 14px;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; background: var(--ground); }
    body { color: var(--text); font: 400 16px/1.5 ${SANS}; -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; font-kerning: normal; }
    ::selection { background: ${p.selection}; }

    /* ---------- The slice: a trimmed proof, no frame, no inset ---------- */
    .slice { position: relative; width: 100%; padding: 30px 0 34px; overflow: hidden; }
    .slice > :first-child { margin-top: 0; }
    .slice > :last-child { margin-bottom: 0; }
    /* A one-line caption between two live blocks: sits in the normal paragraph rhythm. */
    .slice:has(> .cap:only-child) { padding: 4px 0 2px; }
    .slice > .cap { margin: 0; }
    .crop { position: absolute; width: var(--mark); height: var(--mark); border: 0 solid var(--proof); pointer-events: none; }
    .crop--tl { top: 0; left: 0; border-top-width: 1.5px; border-left-width: 1.5px; }
    .crop--tr { top: 0; right: 0; border-top-width: 1.5px; border-right-width: 1.5px; }
    .crop--bl { bottom: 0; left: 0; border-bottom-width: 1.5px; border-left-width: 1.5px; }
    .crop--br { bottom: 0; right: 0; border-bottom-width: 1.5px; border-right-width: 1.5px; }
    .slug { position: absolute; top: 1px; right: 22px; color: var(--proof); font: 500 12px/12px ${MONO}; letter-spacing: .03em; white-space: nowrap; }
    .slug b { font-weight: 700; }

    /* ---------- Shared bits ---------- */
    .note { color: var(--proof); font: 400 13px/1.4 ${NOTE}; letter-spacing: -.01em; }
    .note--live { color: var(--live); }
    .note--narrow { display: none; }
    @media (max-width: 500px) { .note--narrow { display: inline; } }
    .mono { font-family: ${MONO}; }
    .label { color: var(--muted); font: 500 13px/1.3 ${MONO}; letter-spacing: .06em; text-transform: uppercase; }
    code { padding: .15em .38em; border-radius: 6px; background: var(--code); color: var(--ink); font: .84em/1 ${MONO}; }
    .k-proof { color: var(--proof); }
    .k-live { color: var(--live); }
    p { margin: 0 0 16px; }
    a { color: var(--link); }

    /* ---------- Blob: soft lava-lamp shapes that merge, for colour behind anything ---------- */
    .blob { position: absolute; inset: 0; z-index: 0; filter: url(#rpp-goo); pointer-events: none; opacity: var(--blob-o, .92); }
    .blob i { position: absolute; left: var(--x); top: var(--y); width: var(--r); aspect-ratio: 1; border-radius: 50%; translate: -50% -50%;
      background: radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--c) 62%, white) 0, var(--c) 46%, color-mix(in oklab, var(--c) 84%, #5a3a2a) 100%); }
    .w1 { --c: var(--w1); } .w2 { --c: var(--w2); } .w3 { --c: var(--w3); } .w4 { --c: var(--w4); } .w5 { --c: var(--proof); }

    /* A highlighter swash behind words, in a blob colour. */
    mark { position: relative; z-index: 0; padding: 0 .08em; background: none; color: inherit; }
    mark { display: inline-block; color: #1f2328; rotate: -1deg; }
    mark::before { content: ""; position: absolute; z-index: -1; inset: .12em -.04em -.02em; border-radius: .25em .45em .35em .2em; background: var(--c, var(--w1)); }
    .ink { color: var(--c, var(--proof)); }

    /* ---------- Display title: a big wordmark; .pp colours part of it ---------- */
    .display { position: relative; z-index: 1; margin: 0 0 0 -.05em; color: var(--ink); font: 850 104px/.9 ${DISPLAY}; letter-spacing: -.055em; white-space: nowrap; }
    .display .pp { margin-left: .02em; color: var(--proof); letter-spacing: -.08em; }
    /* ---------- GitHub's own heading, with a colour rule ---------- */
    .slice h2.gh { position: relative; border-bottom: 0; }
    .slice h2.gh::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, var(--w2), var(--w1) 18%, var(--w3) 34%, var(--rule) 52%); }
    .slice h2.gh::before { content: ""; position: absolute; left: 0; bottom: -1px; width: 64px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--w2), var(--w1)); }
    .lede { color: var(--text); }
    .chip { display: inline-block; padding: 0 .42em; border-radius: 6px; background: var(--c); color: #1f2328; font-weight: 600; }
    /* Brand chips: the product's own mark and colour. Black brands flip to white on GitHub dark. */
    .chip--brand { display: inline-flex; align-items: center; gap: .32em; padding: .08em .5em .08em .4em; color: var(--f); vertical-align: .02em; }
    .chip--brand svg { width: 1em; height: 1em; fill: currentColor; flex: none; }
    .chip--ink { --c: var(--ink); --f: var(--ground); }


    /* ---------- Plain Markdown inside a slice: GitHub's exact README text ---------- */
    .slice h2 { margin: 24px 0 16px; padding-bottom: .3em; border-bottom: 1px solid var(--rule); color: var(--ink); font-size: 1.5em; font-weight: 600; line-height: 1.25; }
    .slice h3 { margin: 24px 0 16px; color: var(--ink); font-size: 1.25em; font-weight: 600; line-height: 1.25; }
    .slice p { margin: 0 0 16px; }
    .slice strong { font-weight: 600; }
    .slice ul, .slice ol { margin: 0 0 16px; padding-left: 2em; }
    .slice li + li { margin-top: .25em; }
    .slice a { color: var(--link); text-decoration: underline; text-underline-offset: .2rem; }
    .code-block { margin: 0 0 16px; padding: 16px; border-radius: 6px; background: var(--code); }
    .code-block__bar { display: none; }
    .code-block pre { margin: 0; font: 13.6px/1.45 ${MONO}; }
    .code-block pre code { padding: 0; background: none; font-size: inherit; }
    .table-shell { overflow-x: auto; }
    .slice table { border-collapse: collapse; }
    .slice th, .slice td { padding: 6px 13px; border: 1px solid var(--line); }
    blockquote { margin: 0 0 16px; padding: 0 1em; border-left: .25em solid var(--line); color: var(--muted); }

    /* ---------- Narrow slices (380 px, shown on phones at about 324 px: 18.75 px draws as GitHub's 16) ---------- */
    @media (max-width: 500px) {
      body { font-size: 18.75px; }
      .slice { padding: 22px 0 26px; }
      .display { font-size: 19.5vw; }
    }`;
}

export interface SliceMeta {
  index: number;
  total: number;
  id: string;
}

/** Crop marks and the "slice 01/04 · hero.png" label. Off for now: they break the visual continuity between slices. */
export const SHOW_PROOF_MARKS = false;

function sliceChrome(meta: SliceMeta | null): string {
  if (!SHOW_PROOF_MARKS) return "";
  const slug = meta
    ? `<span class="slug" aria-hidden="true"><b>slice ${String(meta.index).padStart(2, "0")}/${String(meta.total).padStart(2, "0")}</b> · ${escapeHtml(meta.id)}.png</span>`
    : "";
  return `<span class="crop crop--tl"></span><span class="crop crop--tr"></span><span class="crop crop--bl"></span><span class="crop crop--br"></span>${slug}`;
}

/** One slice, sized to the viewport. The exporter screenshots `.slice`. `css` is the source's shared `rpp:style` CSS. */
export function getSliceDocument(html: string, theme: RenderTheme, meta: SliceMeta | null, css = ""): string {
  return `<!doctype html>
<html lang="en" data-theme="${theme}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>slice</title>
<style>${styles(theme)}</style><style>${css}</style></head>
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rpp-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="11"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/><feGaussianBlur stdDeviation="0.7"/></filter></svg><section class="slice">${sliceChrome(meta)}${renderMarkdown(html)}</section></body>
</html>`;
}

/**
 * Whole-document preview for the editor: slices are drawn as proofs, live islands as
 * GitHub would draw them, all at the GitHub column width.
 */
export function getRenderDocument(title: string, source: string, theme: RenderTheme): string {
  const segments = splitSource(source);
  const css = extractStyles(source);
  const total = segments.filter((segment) => segment.kind === "slice").length;
  const body = segments
    .map((segment) =>
      segment.kind === "slice"
        ? `<section class="slice">${sliceChrome({ index: segment.index, total, id: segment.id })}${renderMarkdown(segment.source)}</section>`
        : `<section class="live-preview">${renderMarkdown(segment.source)}</section>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="en" data-theme="${theme}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(title)}</title>
<style>${styles(theme)}
  .preview-column { width: min(100%, ${SLICE_WIDTHS.wide.width}px); margin: 0 auto; padding: 32px 16px 64px; }
  .live-preview { position: relative; padding: 8px 0 8px 14px; border-left: 3px solid var(--live); }
  .live-preview h2 { margin: 24px 0 16px; padding-bottom: .3em; border-bottom: 1px solid var(--line); font-size: 1.5em; font-weight: 600; }
  .live-preview .code-block { margin: 0 0 16px; padding: 16px; border-radius: 6px; background: var(--code); }
  .live-preview table { border-collapse: collapse; margin-bottom: 16px; }
  .live-preview th, .live-preview td { padding: 6px 13px; border: 1px solid var(--line); }
</style><style>${css}</style></head>
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rpp-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="11"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/><feGaussianBlur stdDeviation="0.7"/></filter></svg><main class="preview-column" aria-label="${escapeHtml(title)}">${body}</main></body>
</html>`;
}
