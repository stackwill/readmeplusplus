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
    .label { color: var(--muted); font: 500 11px/1.3 ${MONO}; letter-spacing: .06em; text-transform: uppercase; }
    code { padding: .15em .38em; border-radius: 6px; background: var(--code); color: var(--ink); font: .84em/1 ${MONO}; }
    .k-proof { color: var(--proof); }
    .k-live { color: var(--live); }
    p { margin: 0 0 16px; }
    a { color: var(--link); }

    /* ---------- Hero ---------- */
    .hero { padding-top: 26px; }
    .display { position: relative; margin: 0 0 0 -.055em; color: var(--ink); font: 900 144px/.86 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.045em; white-space: nowrap; }
    .display .pp { color: var(--proof); letter-spacing: -.09em; }
    .trace { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 14px; margin: 22px 0 34px; }
    .trace__src { display: inline-flex; align-items: center; gap: 10px; padding: 7px 12px 7px 10px; border: 1px dashed var(--proof); color: var(--ink); font: 500 14px/1 ${MONO}; }
    .trace__src span { color: var(--muted); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; }
    .trace svg { display: block; overflow: visible; }
    .lede { max-width: 30em; margin: 0 0 30px; color: var(--ink); font: 400 21px/1.42 ${SANS}; letter-spacing: -.012em; }
    .lede em { font-style: normal; color: var(--proof); }
    .lede strong { color: var(--live); font-weight: 600; }
    .legend { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line); }
    .legend__item { display: grid; grid-template-columns: 30px 1fr; gap: 0 12px; padding: 16px 24px 4px 0; }
    .legend__item + .legend__item { padding-left: 24px; border-left: 1px solid var(--line); }
    .swatch { width: 30px; height: 30px; margin-top: 2px; }
    .swatch--proof { border: 1.5px dashed var(--proof); background: repeating-linear-gradient(135deg, var(--proof-soft) 0 4px, transparent 4px 8px); }
    .swatch--live { border-left: 4px solid var(--live); background: var(--live-soft); }
    .legend__item strong { display: block; color: var(--ink); font: 650 15px/1.3 ${SANS}; }
    .legend__item p { margin: 2px 0 0; color: var(--muted); font-size: 14px; line-height: 1.45; }
    .handoff { display: flex; align-items: center; gap: 8px; margin-top: 26px; }
    .handoff svg { flex: none; }

    /* ---------- How it works ---------- */
    .how { display: grid; grid-template-columns: 300px 1fr; gap: 44px; align-items: start; }
    .anatomy { position: relative; }
    .anatomy__frame { position: relative; padding: 10px; border: 1px solid var(--line); background: var(--subtle); }
    .anatomy__head { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .anatomy__stack { display: flex; flex-direction: column; gap: 3px; }
    .seg { position: relative; display: flex; align-items: flex-start; justify-content: space-between; min-height: 18px; padding: 4px 7px; font: 500 10px/1.25 ${MONO}; letter-spacing: .02em; overflow: hidden; }
    .seg--slice { border: 1px dashed var(--proof); background: repeating-linear-gradient(135deg, var(--proof-soft) 0 4px, transparent 4px 8px); color: var(--proof); }
    .seg--live { border-left: 3px solid var(--live); background: var(--live-soft); color: var(--live); }
    .seg--here { outline: 2px solid var(--proof); outline-offset: 2px; }
    .seg span:last-child { opacity: .8; }
    .seg__here { position: absolute; left: 7px; bottom: 6px; font-size: 12px; }
    .anatomy__caption { margin-top: 12px; color: var(--muted); font-size: 13px; line-height: 1.45; }
    .slice .steps { margin: 0; padding: 0; list-style: none; counter-reset: step; }
    .steps li { display: grid; grid-template-columns: 44px 1fr; gap: 4px 14px; padding: 0 0 22px; }
    .steps li > * { grid-column: 2; }
    .steps li + li { padding-top: 20px; border-top: 1px solid var(--line); }
    .steps li::before { counter-increment: step; content: counter(step); grid-column: 1; grid-row: 1 / span 3; color: var(--ink); font: 850 38px/.9 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.04em; }
    .steps strong { color: var(--ink); font: 650 17px/1.3 ${SANS}; }
    .steps p { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.5; }
    .steps .out { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .chip { padding: 3px 7px; border: 1px solid var(--line); color: var(--text); font: 500 11px/1.3 ${MONO}; }
    .chip--proof { border-style: dashed; border-color: var(--proof); color: var(--proof); }
    .chip--live { border-color: transparent; border-left: 3px solid var(--live); background: var(--live-soft); color: var(--live); }

    /* ---------- What a slice can hold ---------- */
    .spec { display: grid; grid-template-columns: 7fr 5fr; border-bottom: 1px solid var(--line); }
    .spec__type { padding: 22px 28px 24px 0; border-right: 1px solid var(--line); }
    .ramp { margin: 10px 0 0; }
    .ramp div { display: grid; grid-template-columns: 1fr 84px; align-items: baseline; border-bottom: 1px solid var(--line); }
    .ramp div:last-child { border-bottom: 0; }
    .ramp span:first-child { color: var(--ink); font: 800 50px/1.06 ${DISPLAY}; letter-spacing: -.035em; white-space: nowrap; }
    .ramp span:last-child { color: var(--proof); font: 500 12px/1 ${MONO}; text-align: right; }
    .slice .spec__list { margin: 0; padding: 0; list-style: none; }
    .spec__list li { padding: 18px 0 16px 26px; border-bottom: 1px solid var(--line); }
    .spec__list li:last-child { border-bottom: 0; }
    .spec__list strong { display: block; color: var(--ink); font: 650 15px/1.3 ${SANS}; }
    .spec__list p { margin: 3px 0 0; color: var(--muted); font-size: 14px; line-height: 1.45; }
    .demo { display: flex; gap: 4px; margin-top: 10px; }
    .demo i { display: block; flex: var(--f); height: 8px; background: var(--line-strong); }
    .ruler { position: relative; width: 240px; max-width: 100%; height: 18px; margin-top: 10px; border-left: 1px solid var(--proof); border-right: 1px solid var(--proof); }
    .ruler::before { position: absolute; top: 8px; left: 0; right: 0; border-top: 1px solid var(--proof); content: ""; }
    .ruler span { position: absolute; top: 0; left: 50%; padding: 0 6px; background: var(--ground); color: var(--proof); font: 500 10px/16px ${MONO}; transform: translateX(-50%); }
    .compare { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 26px; }
    .compare > div { padding-top: 12px; border-top: 2px solid var(--line-strong); }
    .compare > div:last-child { border-top-color: var(--proof); }
    .compare p { margin: 6px 0 0; color: var(--muted); font-size: 14px; }

    /* ---------- Colophon ---------- */
    .end { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: end; padding-top: 30px; }
    .end__title { margin: 0 0 14px; color: var(--ink); font: 900 64px/.9 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.045em; }
    .end__title span { color: var(--proof); }
    .end dl { display: grid; grid-template-columns: max-content 1fr; gap: 6px 18px; margin: 0; font-size: 14px; }
    .end dt { color: var(--muted); font: 500 11px/1.9 ${MONO}; letter-spacing: .06em; text-transform: uppercase; }
    .end dd { margin: 0; color: var(--text); }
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
      .slice { padding: 26px 0 30px; }
      .slug { right: 20px; font-size: 10px; }
      .display { font-size: 21.5vw; line-height: .84; }
      .display .pp { display: block; margin-top: .02em; }
      .trace { grid-template-columns: 1fr; gap: 6px; margin: 18px 0 26px; }
      .trace svg { display: none; }
      .trace__src { justify-self: start; font-size: 15px; }
      .lede { font-size: 21px; }
      .legend { grid-template-columns: 1fr; }
      .legend__item + .legend__item { padding-left: 0; border-left: 0; border-top: 1px solid var(--line); }
      .legend__item { padding-right: 0; padding-bottom: 14px; }
      .legend__item strong { font-size: 17px; }
      .legend__item p, .steps p, .spec__list p, .compare p, .anatomy__caption { font-size: 16px; }
      .note { font-size: 14px; }
      .how { grid-template-columns: 1fr; gap: 30px; }
      .anatomy { width: 100%; }
      .note--wide { display: none; }
      .steps li { grid-template-columns: 34px 1fr; }
      .steps li::before { font-size: 28px; }
      .steps strong { font-size: 18px; }
      .spec { grid-template-columns: 1fr; }
      .spec__type { padding-right: 0; border-right: 0; border-bottom: 1px solid var(--line); }
      .ramp span:first-child { font-size: 12.4vw; }
      .ramp div { grid-template-columns: 1fr 76px; }
      .spec__list li { padding-left: 0; }
      .spec__list strong { font-size: 17px; }
      .compare { grid-template-columns: 1fr; gap: 16px; }
      .end { grid-template-columns: 1fr; gap: 18px; }
      .end__title { font-size: 15vw; }
      .end dl { font-size: 15px; }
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
