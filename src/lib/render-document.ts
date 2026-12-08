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
    .label { color: var(--muted); font: 500 12px/1.3 ${MONO}; letter-spacing: .06em; text-transform: uppercase; }
    code { padding: .15em .38em; border-radius: 6px; background: var(--code); color: var(--ink); font: .84em/1 ${MONO}; }
    .k-proof { color: var(--proof); }
    .k-live { color: var(--live); }
    p { margin: 0 0 16px; }
    a { color: var(--link); }

    /* ---------- Hero ---------- */
    .hero { padding-top: 6px; }
    .display { position: relative; margin: 0 0 0 -.06em; color: var(--ink); font: 900 138px/.84 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; white-space: nowrap; }
    .display .pp { position: relative; top: -.02em; margin-left: .01em; color: var(--proof); letter-spacing: -.12em; }
    .tag { display: flex; justify-content: space-between; align-items: end; gap: 24px; margin: 22px 0 0; }
    .tag p { margin: 0; color: var(--ink); font: 500 22px/1.3 ${SANS}; letter-spacing: -.015em; }
    .tag .label { white-space: nowrap; }
    .tag p b { color: var(--proof); font-weight: 600; }
    .tag p i { color: var(--live); font-style: normal; font-weight: 600; }
    .tag .label { text-align: right; }

    /* The exploded stack: this README's real layers, lying flat, pulled apart. */
    .stackfig { position: relative; height: 440px; margin: 0 0 24px; }
    .stackfig__iso { position: absolute; top: 332px; left: 50%; width: 330px; transform-style: preserve-3d; transform: translateX(-50%) rotateX(58deg) rotateZ(-38deg); }
    .sheet { position: absolute; left: 0; width: 330px; transform-style: preserve-3d; }
    .sheet__face { position: absolute; inset: 0; padding: 12px 14px; overflow: hidden; }
    .sheet--slice .sheet__face { border: 1.5px solid var(--proof); background: var(--ground); background-image: repeating-linear-gradient(135deg, var(--proof-soft) 0 5px, transparent 5px 10px); }
    .sheet--live .sheet__face { border: 1.5px solid var(--live); background: color-mix(in srgb, var(--ground) 82%, var(--live)); }
    .sheet__name { display: block; font: 700 13px/1 ${MONO}; letter-spacing: .02em; }
    .sheet--slice .sheet__name { color: var(--proof); }
    .sheet--live .sheet__name { color: var(--live); }
    .sheet__lines { display: grid; gap: 6px; margin-top: 10px; }
    .sheet__lines i { display: block; height: 5px; border-radius: 1px; background: currentColor; opacity: .35; }
    .sheet--slice .sheet__lines { color: var(--proof); }
    .sheet--live .sheet__lines { color: var(--live); }
    .sheet__lines i.big { height: 16px; opacity: .55; }
    .stackfig__key { position: absolute; display: grid; gap: 6px; }
    .stackfig__key--l { left: 0; top: 40px; }
    .stackfig__key--r { right: 0; top: 18px; text-align: right; }
    .key { display: inline-flex; align-items: center; gap: 8px; font: 500 12px/1.2 ${MONO}; letter-spacing: .03em; }
    .key::before { width: 14px; height: 14px; content: ""; }
    .key--slice { color: var(--proof); }
    .key--slice::before { border: 1.5px solid var(--proof); background: repeating-linear-gradient(135deg, var(--proof-soft) 0 3px, transparent 3px 6px); }
    .key--live { color: var(--live); }
    .key--live::before { border: 1.5px solid var(--live); background: var(--live-soft); }
    .stackfig .note { position: absolute; }

    /* ---------- Numbers band ---------- */
    .band { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .band > div { padding: 22px 0 20px 20px; }
    .band > div:first-child { padding-left: 0; }
    .stackfig__key--r, .tag .label, .end__meta { padding-right: 4px; }
    .band > div + div { border-left: 1px solid var(--line); }
    .num { display: block; color: var(--ink); font: 900 64px/.9 ${SANS}; font-stretch: 125%; letter-spacing: -.05em; }
    .num small { margin-left: 4px; color: var(--proof); font: 600 14px/1 ${MONO}; letter-spacing: 0; }
    .band .label { display: block; margin-top: 12px; }

    /* ---------- Poster tiles ---------- */
    .tiles { display: grid; grid-template-columns: 7fr 5fr; gap: 0; margin-top: 30px; }
    .tile { position: relative; padding: 0 0 24px; }
    .tile + .tile { padding-left: 28px; border-left: 1px solid var(--line); }
    .tile > .label { display: block; margin-bottom: 14px; }
    .ramp { margin: 0; padding-right: 28px; }
    .ramp div { display: grid; grid-template-columns: 1fr auto; align-items: baseline; }
    .ramp span:first-child { color: var(--ink); font: 900 58px/1 ${DISPLAY}; letter-spacing: -.04em; white-space: nowrap; }
    .ramp div:last-child span:first-child { color: var(--proof); }
    .ramp span:last-child { color: var(--muted); font: 500 12px/1 ${MONO}; }
    .quad { display: grid; grid-template-columns: 1fr .52fr; gap: 10px; }
    .frame { position: relative; display: flex; flex-direction: column; justify-content: space-between; height: 132px; padding: 12px; border: 1px solid; }
    .frame b { font: 900 38px/.9 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; }
    .frame b span { color: ${GITHUB_RENDER_THEMES.dark.proof}; }
    .frame em { font: 500 10.5px/1.2 ${MONO}; font-style: normal; letter-spacing: .03em; opacity: .75; }
    .frame--narrow { padding: 10px 8px; }
    .frame--narrow b { font-size: 24px; line-height: .85; }
    .frame--dark { border-color: #3d444d; background: #0d1117; color: #f0f6fc; }
    .frame--light { border-color: #d1d9e0; background: #ffffff; color: #1f2328; }
    .frame--light b span { color: ${GITHUB_RENDER_THEMES.light.proof}; }
    .law { grid-column: 1 / -1; display: flex; align-items: baseline; justify-content: space-between; margin-top: 4px; padding-top: 22px; border-top: 1px solid var(--line); }
    .law span { font: 900 66px/.9 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.055em; }
    .law .px { color: var(--proof); }
    .law .plus { color: var(--muted); font-weight: 300; }
    .law .md { color: var(--live); }

    /* ---------- End ---------- */
    .end { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; padding-top: 8px; }
    .end__logo { margin: 0 0 0 -.05em; color: var(--line-strong); font: 900 112px/.84 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; white-space: nowrap; }
    .end__logo span { color: var(--proof); letter-spacing: -.12em; }
    .end__meta { display: grid; justify-items: end; gap: 10px; padding-bottom: 6px; text-align: right; white-space: nowrap; }
    .reg { display: block; }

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
      .tag .label { display: none; }
      .stackfig { height: 370px; margin: 0 0 20px; }
      .stackfig__iso { top: 218px; transform: translateX(-50%) scale(.66) rotateX(58deg) rotateZ(-38deg); }
      .stackfig__key--r { display: none; }
      .stackfig__key--l { top: auto; bottom: 6px; }
      .stackfig .note { display: none; }
      .band { grid-template-columns: 1fr 1fr; }
      .band > div:nth-child(3) { padding-left: 0; border-left: 0; }
      .band > div:nth-child(n+3) { border-top: 1px solid var(--line); }
      .num { font-size: 54px; }
      .label { font-size: 12px; }
      .tiles { grid-template-columns: 1fr; }
      .tile + .tile { padding-left: 0; border-left: 0; border-top: 1px solid var(--line); padding-top: 22px; }
      .ramp { padding-right: 0; }
      .ramp span:first-child { font-size: 13.5vw; }
      .ramp div { grid-template-columns: 1fr; }
      .ramp span:last-child { display: none; }
      .law { flex-direction: column; align-items: flex-start; gap: 2px; }
      .law span { font-size: 16vw; }
      .law .plus { font-size: 10vw; line-height: .6; }
      .end { display: block; }
      .end__logo { font-size: 17.5vw; }
      .end__meta { justify-items: start; margin-top: 18px; text-align: left; }
      .reg { display: none; }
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
