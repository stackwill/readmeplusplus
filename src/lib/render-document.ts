import { renderMarkdown } from "./markdown";
import { splitSource } from "./segments";
import { GITHUB_RENDER_THEMES, SLICE_WIDTHS, type RenderTheme } from "./theme";

const SANS = '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif';
const DISPLAY = '"Hubot Sans", "Mona Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const MONO = '"Monaspace Neon", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const NOTE = '"Monaspace Radon", "Monaspace Neon", ui-monospace, monospace';

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function fontFaces(): string {
  return `
    @font-face { font-family: "Mona Sans"; src: url("/fonts/mona-sans-200_900-normal.woff2") format("woff2"); font-weight: 200 900; font-stretch: 75% 125%; font-display: block; }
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
      --link: ${p.link}; --code: ${p.code};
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

    /* ---------- Hero ---------- */
    .hero { position: relative; padding-top: 6px; }
    .display { position: relative; z-index: 1; margin: 0 0 0 -.06em; color: var(--ink); font: 900 138px/.84 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; white-space: nowrap; }
    .display .pp { position: relative; top: -.02em; margin-left: .01em; color: var(--proof); letter-spacing: -.12em; }
    .tag { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: end; gap: 24px; margin: 22px 0 0; }
    .tag p { margin: 0; color: var(--ink); font: 500 22px/1.3 ${SANS}; letter-spacing: -.015em; }
    .tag p b { color: var(--proof); font-weight: 600; }
    .tag p i { color: var(--live); font-style: normal; font-weight: 600; }
    .tag .label { white-space: nowrap; text-align: right; padding-right: 4px; }

    /* Markdown's own glyphs as stickers: the raw syntax, set loose in colour. */
    .stickers { position: relative; height: 150px; margin-top: 26px; }
    .sticker { position: absolute; display: grid; place-items: center; font: 800 var(--s, 40px)/1 ${MONO}; color: var(--c); border: 2px solid var(--c); background: var(--ground); padding: .18em .32em; rotate: var(--r, 0deg); white-space: nowrap; }
    .sticker--fill { color: var(--ground); background: var(--c); }
    .sticker--ghost { border-style: dashed; }

    /* ---------- Demonstrations ---------- */
    .demos { display: grid; grid-template-columns: 1.2fr 1fr; gap: 14px; }
    .demo { position: relative; margin: 0; display: flex; flex-direction: column; justify-content: space-between; min-height: 230px; padding: 20px 22px; overflow: hidden; }
    .demo figcaption { position: relative; z-index: 2; display: flex; justify-content: space-between; margin-top: 14px; font: 500 11.5px/1.2 ${MONO}; letter-spacing: .04em; opacity: .85; }
    .demo--storm { background: #0b0d10; color: #f0b72f; border: 1px solid #2a2f36; }
    .demo--storm .t { font: 800 64px/.9 ${MONO}; font-stretch: 125%; letter-spacing: -.04em; }
    .demo--storm .t::after { content: ""; display: inline-block; width: .45em; height: .82em; margin-left: .08em; background: #f0b72f; vertical-align: -.06em; }
    .demo--storm pre { margin: 14px 0 0; color: #8b949e; font: 500 13px/1.6 ${MONO}; }
    .demo--storm pre b { color: #3fb950; font-weight: 500; }
    .demo--palette { background: #f6f1ff; color: #1b1033; }
    .demo--palette .stripes { position: absolute; inset: 0 0 0 auto; display: flex; width: 34%; }
    .demo--palette figcaption { max-width: 62%; }
    .demo--palette .stripes i { flex: 1; }
    .demo--palette .t { position: relative; z-index: 1; font: 900 58px/.86 ${DISPLAY}; font-stretch: 75%; letter-spacing: -.03em; }
    .demo--palette .t small { display: block; margin-top: 10px; font: 600 14px/1.3 ${SANS}; letter-spacing: 0; opacity: .7; }
    .demo--orbit { background: #071330; color: #e6edff; }
    .demo--orbit svg { position: absolute; right: -60px; top: -50px; }
    .demo--orbit .t { position: relative; z-index: 1; font: 900 64px/.86 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; }
    .demo--orbit .t span { color: #ff7ab6; }
    .demo--grid { background: #0f5323; color: #eaffea; }
    .demo--grid .px { position: absolute; right: 18px; bottom: 18px; display: grid; grid-template-columns: repeat(8, 16px); gap: 3px; }
    .demo--grid .px i { width: 16px; height: 16px; background: #2ea043; }
    .demo--grid .px i.on { background: #aff5b4; }
    .demo--grid .px i.hot { background: #ffd33d; }
    .demo--grid .t { position: relative; z-index: 1; font: 700 46px/.9 ${NOTE}; letter-spacing: -.04em; }
    .demo--grid figcaption { flex-direction: column; gap: 4px; max-width: 48%; }
    .demos__note { display: flex; justify-content: space-between; margin-top: 12px; }

    /* ---------- The mechanism: source on the left, GitHub on the right ---------- */
    .figure { display: grid; grid-template-columns: 1fr 34px 300px; gap: 6px 0; align-items: stretch; }
    .figure__head { padding-bottom: 6px; }
    .src { padding: 10px 14px; border-left: 3px solid var(--c); background: var(--subtle); font: 500 12.5px/1.55 ${MONO}; color: var(--muted); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .src b { display: block; color: var(--c); font-weight: 600; }
    .arrow { display: grid; place-items: center; color: var(--c); font: 700 16px/1 ${MONO}; }
    .out { position: relative; display: flex; flex-direction: column; justify-content: center; padding: 10px 14px; font: 600 13px/1.35 ${SANS}; color: var(--ink); }
    .out small { display: block; margin-top: 2px; color: var(--muted); font: 500 11px/1.3 ${MONO}; }
    .out--slice { border: 1.5px dashed var(--proof); background: repeating-linear-gradient(135deg, var(--proof-soft) 0 5px, transparent 5px 10px); }
    .out--live { border-left: 4px solid var(--live); background: var(--live-soft); }
    .src .tag-short, .figure .narrow { display: none; }
    .row--slice { --c: var(--proof); }
    .row--live { --c: var(--live); }

    /* ---------- End ---------- */
    .end { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; padding-top: 8px; }
    .end__logo { margin: 0 0 0 -.05em; color: var(--line-strong); font: 900 92px/.84 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; white-space: nowrap; }
    .end__logo span { color: var(--proof); letter-spacing: -.12em; }
    .end__meta { display: grid; justify-items: end; gap: 10px; padding: 0 4px 6px 0; text-align: right; white-space: nowrap; }

    /* ---------- Plain Markdown inside a slice, kept close to GitHub ---------- */
    .slice h2 { margin: 0 0 16px; padding-bottom: .3em; border-bottom: 1px solid var(--line); color: var(--ink); font-size: 1.5em; font-weight: 600; line-height: 1.25; }
    .slice h3 { margin: 24px 0 16px; color: var(--ink); font-size: 1.25em; font-weight: 600; }
    .slice ul, .slice ol { padding-left: 2em; }
    .code-block { margin: 0 0 16px; padding: 16px; border-radius: 6px; background: var(--code); }
    .code-block__bar { display: none; }
    .code-block pre { margin: 0; font: 13.6px/1.45 ${MONO}; }
    .code-block pre code { padding: 0; background: none; font-size: inherit; }
    .table-shell { overflow-x: auto; }
    .slice table { border-collapse: collapse; }
    .slice th, .slice td { padding: 6px 13px; border: 1px solid var(--line); }
    blockquote { margin: 0 0 16px; padding: 0 1em; border-left: .25em solid var(--line); color: var(--muted); }

    /* ---------- Narrow slices (380 px, shown on phones) ---------- */
    @media (max-width: 500px) {
      body { font-size: 18px; }
      .slice { padding: 22px 0 26px; }
      .display { font-size: 22vw; line-height: .82; }
      .display .pp { display: block; top: 0; margin-top: .02em; }
      .tag { display: block; margin-top: 18px; }
      .tag p { font-size: 21px; }
      .tag .label { display: block; margin-top: 14px; text-align: left; white-space: normal; }
      .tag .label br { display: none; }
      .stickers { height: 130px; margin-top: 18px; }
      .sticker { font-size: calc(var(--s, 40px) * .72); }
      .sticker.wide-only { display: none; }
      .sticker--end { left: auto !important; right: 6px; }
      .demos { grid-template-columns: 1fr; }
      .demo { min-height: 200px; }
      .demos__note .label:last-child { display: none; }
      .figure { grid-template-columns: 132px 22px 1fr; }
      .src { font-size: 12px; }
      .src .sum, .figure .wide { display: none; }
      .src .tag-long { display: none; }
      .src .tag-short, .figure .narrow { display: inline; }
      .out { padding: 8px 9px; font-size: 13px; }
      .out small { font-size: 10.5px; }
      .end { display: block; }
      .end__logo { font-size: 17.5vw; }
      .end__meta { justify-items: start; margin-top: 18px; text-align: left; }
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

/** One slice, sized to the viewport. The exporter screenshots `.slice`. */
export function getSliceDocument(html: string, theme: RenderTheme, meta: SliceMeta | null): string {
  return `<!doctype html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>slice</title>
<style>${styles(theme)}</style></head>
<body><section class="slice">${sliceChrome(meta)}${renderMarkdown(html)}</section></body>
</html>`;
}

/**
 * Whole-document preview for the editor: slices are drawn as proofs, live islands as
 * GitHub would draw them, all at the GitHub column width.
 */
export function getRenderDocument(title: string, source: string, theme: RenderTheme): string {
  const segments = splitSource(source);
  const total = segments.filter((segment) => segment.kind === "slice").length;
  const body = segments
    .map((segment) =>
      segment.kind === "slice"
        ? `<section class="slice">${sliceChrome({ index: segment.index, total, id: segment.id })}${renderMarkdown(segment.source)}</section>`
        : `<section class="live-preview">${renderMarkdown(segment.source)}</section>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(title)}</title>
<style>${styles(theme)}
  .preview-column { width: min(100%, ${SLICE_WIDTHS.wide.width}px); margin: 0 auto; padding: 32px 16px 64px; }
  .live-preview { position: relative; padding: 8px 0 8px 14px; border-left: 3px solid var(--live); }
  .live-preview h2 { margin: 24px 0 16px; padding-bottom: .3em; border-bottom: 1px solid var(--line); font-size: 1.5em; font-weight: 600; }
  .live-preview .code-block { margin: 0 0 16px; padding: 16px; border-radius: 6px; background: var(--code); }
  .live-preview table { border-collapse: collapse; margin-bottom: 16px; }
  .live-preview th, .live-preview td { padding: 6px 13px; border: 1px solid var(--line); }
</style></head>
<body><main class="preview-column" aria-label="${escapeHtml(title)}">${body}</main></body>
</html>`;
}
