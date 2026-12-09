import { renderMarkdown } from "./markdown";
import { splitSource } from "./segments";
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
      --w1: ${p.wax[0]}; --w2: ${p.wax[1]}; --w3: ${p.wax[2]}; --w4: ${p.wax[3]};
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

    /* ---------- Wax: soft lava-lamp blobs that merge, for colour behind anything ---------- */
    .wax { position: absolute; inset: 0; z-index: 0; filter: url(#rpp-goo); pointer-events: none; opacity: var(--wax-o, .92); }
    .wax i { position: absolute; left: var(--x); top: var(--y); width: var(--r); aspect-ratio: 1; border-radius: 50%; translate: -50% -50%;
      background: radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--c) 62%, white) 0, var(--c) 46%, color-mix(in oklab, var(--c) 84%, #5a3a2a) 100%); }
    .w1 { --c: var(--w1); } .w2 { --c: var(--w2); } .w3 { --c: var(--w3); } .w4 { --c: var(--w4); } .w5 { --c: var(--proof); }

    /* A highlighter swash behind words, in wax. */
    mark { position: relative; z-index: 0; padding: 0 .08em; background: none; color: inherit; }
    mark { display: inline-block; color: #1f2328; rotate: -1deg; }
    mark::before { content: ""; position: absolute; z-index: -1; inset: .12em -.04em -.02em; border-radius: .25em .45em .35em .2em; background: var(--c, var(--w1)); }
    .ink { color: var(--c, var(--proof)); }

    /* ---------- Hero ---------- */
    .hero { position: relative; height: 300px; }
    .hero__text { position: relative; z-index: 2; padding-top: 58px; }
    .display { position: relative; z-index: 1; margin: 0 0 0 -.05em; color: var(--ink); font: 850 104px/.9 ${DISPLAY}; letter-spacing: -.055em; white-space: nowrap; }
    .display .pp { margin-left: .02em; color: var(--proof); letter-spacing: -.08em; }
    .hero__sub { margin: 22px 0 0; color: var(--ink); font: 500 24px/1.3 ${SANS}; letter-spacing: -.012em; }
    .hero__sub mark { --c: var(--w1); }
    .hero .wax { left: 52%; top: 14px; right: 18px; bottom: 16px; }
    .card { position: absolute; z-index: 2; right: 38px; top: 64px; width: 232px; padding: 16px 16px 14px; border: 1px solid var(--line); border-radius: 12px; background: color-mix(in oklab, var(--ground) 86%, transparent); backdrop-filter: blur(6px); rotate: 3deg; box-shadow: 0 18px 40px -18px rgba(0,0,0,.45); }
    .card__title { color: var(--ink); font: 850 30px/1 ${DISPLAY}; font-stretch: 112%; letter-spacing: -.04em; }
    .card__title span { color: var(--proof); }
    .card__bar { height: 7px; margin-top: 9px; border-radius: 4px; background: var(--line); }
    .card__bar--a { width: 86%; margin-top: 14px; } .card__bar--b { width: 64%; } .card__bar--c { width: 74%; }
    .card__code { margin-top: 12px; padding: 7px 9px; border-radius: 6px; background: var(--subtle); color: var(--muted); font: 500 10.5px/1.2 ${MONO}; }
    .card__code b { color: var(--live); font-weight: 600; }
    .tag { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: end; gap: 24px; margin: 22px 0 0; }
    .tag p { margin: 0; color: var(--ink); font: 500 22px/1.3 ${SANS}; }
    .tag p b { color: var(--proof); font-weight: 600; }
    .tag p i { color: var(--live); font-style: normal; font-weight: 600; }

    /* Markdown's own glyphs as stickers. */
    .stickers { position: relative; height: 150px; margin-top: 26px; }
    .sticker { position: absolute; display: grid; place-items: center; font: 800 var(--s, 40px)/1 ${MONO}; color: var(--c); border: 2px solid var(--c); background: var(--ground); padding: .18em .32em; rotate: var(--r, 0deg); white-space: nowrap; }
    .sticker--fill { color: var(--ground); background: var(--c); }

    /* ---------- GitHub's own heading, with a wax rule ---------- */
    .slice h2.gh { position: relative; border-bottom: 0; }
    .slice h2.gh::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, var(--w2), var(--w1) 18%, var(--w3) 34%, var(--rule) 52%); }
    .slice h2.gh::before { content: ""; position: absolute; left: 0; bottom: -1px; width: 64px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--w2), var(--w1)); }
    .lede { color: var(--text); }
    .chip { display: inline-block; padding: 0 .42em; border-radius: 6px; background: var(--c); color: #1f2328; font-weight: 600; }
    /* Brand chips: the product's own mark and colour. Black brands flip to white on GitHub dark. */
    .chip--brand { display: inline-flex; align-items: center; gap: .32em; padding: .08em .5em .08em .4em; color: var(--f); vertical-align: .02em; }
    .chip--brand svg { width: 1em; height: 1em; fill: currentColor; flex: none; }
    .chip--ink { --c: var(--ink); --f: var(--ground); }

    /* ---------- After the prompt: what your agent does ---------- */
    .slice .steps4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 0; padding: 0; list-style: none; counter-reset: s; }
    .slice .steps4 li { position: relative; margin: 0; padding: 14px 14px 14px 52px; border-radius: 10px; background: var(--subtle); color: var(--text); font: 500 14.5px/1.35 ${SANS}; counter-increment: s; }
    .steps4 li::before { content: counter(s); position: absolute; left: 13px; top: 13px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--c); color: #1f2328; font: 800 14px/1 ${SANS}; }
    .steps4 li:nth-child(1) { --c: var(--w1); } .steps4 li:nth-child(2) { --c: var(--w2); } .steps4 li:nth-child(3) { --c: var(--w3); } .steps4 li:nth-child(4) { --c: var(--w4); }

    /* ---------- What your README can do: six live specimens ---------- */
    .can { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .can figure { position: relative; height: 196px; margin: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 12px; }
    .can figcaption { position: absolute; z-index: 3; left: 16px; bottom: 13px; color: var(--ink); font: 600 15px/1.2 ${SANS}; }
    .can .stage { position: absolute; inset: 0 0 40px; display: grid; place-items: center; }
    .sp-colour p { margin: 0; color: var(--ink); font: 600 27px/1.25 ${SANS}; letter-spacing: -.02em; text-align: center; }
    .sp-colour .ink { --c: var(--proof); }
    .sp-behind h3 { position: relative; z-index: 2; margin: 0; color: #1f2328; font: 800 30px/1 ${DISPLAY}; font-stretch: 110%; letter-spacing: -.035em; text-align: center; }
    .sp-type .big { color: var(--ink); font: 900 76px/1 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; }
    .sp-type .big span { color: var(--proof); }
    .sp-type .note { position: absolute; right: 26px; top: 22px; color: var(--live); font-size: 15px; rotate: -6deg; }
    .sp-side .stage { grid-template-columns: 84px 1fr; gap: 14px; padding: 0 20px; place-items: center stretch; }
    .sp-side .pic { position: relative; height: 84px; border-radius: 10px; overflow: hidden; background: var(--subtle); }
    .sp-side .lines i { display: block; height: 8px; margin: 8px 0; border-radius: 4px; background: var(--line); }
    .sp-side .lines i:first-child { width: 70%; height: 12px; background: var(--ink); }
    .sp-side .lines i:nth-child(3) { width: 82%; } .sp-side .lines i:nth-child(4) { width: 58%; }
    .sp-theme .half { position: absolute; inset: 0; display: grid; place-items: center; padding-bottom: 34px; white-space: nowrap; font: 900 44px/1 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.05em; }
    .sp-theme .half--l { background: #ffffff; color: #1f2328; clip-path: polygon(0 0, 58% 0, 42% 100%, 0 100%); }
    .sp-theme .half--d { background: #0d1117; color: #f0f6fc; clip-path: polygon(58% 0, 100% 0, 100% 100%, 42% 100%); }
    .sp-theme .half b { font-weight: inherit; }
    .sp-theme .half em { color: #ff7a3d; font-style: normal; }
    .sp-theme figcaption { padding: 3px 8px; border-radius: 6px; background: var(--ground); }
    .sp-phone .stage { grid-auto-flow: column; justify-content: center; gap: 22px; align-items: end; }
    .dev { position: relative; border: 2px solid var(--line-strong); border-radius: 8px; padding: 6px; display: grid; gap: 5px; align-content: start; }
    .dev--desk { width: 128px; height: 88px; grid-template-columns: 1fr 1fr; }
    .dev--phone { width: 52px; height: 100px; border-radius: 10px; }
    .dev i { display: block; height: 10px; border-radius: 3px; background: var(--line); }
    .dev i.hot { height: 26px; background: linear-gradient(120deg, var(--w2), var(--w1)); }
    .dev--desk i.hot { grid-column: span 2; }

    /* ---------- Demonstrations ---------- */
    .demos { display: grid; grid-template-columns: 1.2fr 1fr; gap: 12px; }
    .demo { position: relative; margin: 0; border-radius: 12px; display: flex; flex-direction: column; justify-content: space-between; min-height: 230px; padding: 20px 22px; overflow: hidden; }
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


    /* ---------- How it works: one source, one engine, one README ---------- */
    .flow { display: grid; grid-template-columns: 1fr 34px 1fr 34px 1fr; align-items: start; }
    .node { display: grid; justify-items: center; text-align: center; }
    .node__art { position: relative; display: grid; place-items: center; width: 100%; height: 190px; }
    .node__name { margin-top: 12px; color: var(--ink); font: 600 13.5px/1.2 ${MONO}; }
    .node__name--brand { font: 850 20px/1 ${DISPLAY}; letter-spacing: -.04em; }
    .node__name--brand span { color: var(--proof); }
    .node p { margin: 6px 0 0; max-width: 220px; color: var(--text); font: 400 14.5px/1.4 ${SANS}; }
    .arrow { display: grid; place-items: center; height: 190px; color: var(--muted); font: 600 28px/1 ${SANS}; }
    .doc { position: relative; width: 172px; height: 176px; padding: 16px 14px; border: 1.5px solid var(--line-strong); border-radius: 9px; background: var(--ground); display: grid; gap: 7px; align-content: start; }
    .doc i { display: block; height: 9px; border-radius: 3px; background: var(--line); }
    .doc i.img { height: 40px; background: linear-gradient(120deg, var(--w2), var(--w1) 60%, var(--w3)); }
    .doc i.md { height: 9px; background: var(--live); opacity: .85; }
    .doc i.short { width: 62%; }
    .doc b { display: block; text-align: left; overflow: hidden; color: var(--muted); font: 600 12.5px/1.5 ${MONO}; white-space: nowrap; }
    .doc b.s { color: var(--proof); } .doc b.l { color: var(--live); }
    .mini-demos { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; width: 92px; }
    .mini-demos i { height: 22px; border: 1px solid var(--line); border-radius: 4px; background: var(--c); }
    .doc__tab { position: absolute; top: -10px; left: 10px; padding: 1px 6px; border-radius: 4px; background: var(--subtle); color: var(--muted); font: 600 10px/1.4 ${MONO}; }
    .engine { position: relative; display: grid; place-items: center; width: 170px; height: 170px; }
    .engine .wax { inset: -8px; }
    .engine b { position: relative; z-index: 2; color: #1f2328; font: 900 64px/1 ${DISPLAY}; font-stretch: 125%; letter-spacing: -.08em; }
    .legend { display: flex; justify-content: center; gap: 28px; margin: 22px 0 28px; color: var(--text); font: 500 14px/1.3 ${SANS}; }
    .legend span::before { content: ""; display: inline-block; width: 14px; height: 10px; margin-right: 8px; border-radius: 3px; background: var(--c); vertical-align: 0; }
    .legend .l-img { --c: linear-gradient(120deg, var(--w2), var(--w1)); }
    .legend .l-md { --c: var(--live); }

    /* ---------- Building blocks: each class beside what it draws ---------- */
    .blocks { display: grid; grid-template-columns: 150px 1fr 230px; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
    .blocks > * { display: flex; align-items: center; min-height: 66px; padding: 10px 16px; border-top: 1px solid var(--line); }
    .blocks > :nth-child(-n + 3) { border-top: 0; }
    .blocks .k code { font-size: 13px; }
    .blocks .v { color: var(--text); font: 400 15px/1.4 ${SANS}; }
    .blocks .p { position: relative; overflow: hidden; justify-content: center; background: var(--subtle); }
    .blocks .p .display { font-size: 40px; }
    .blocks .p .wax { inset: 0; }

    /* ---------- Limits: GitHub's list, wax bullets ---------- */
    .slice ul.dots { padding-left: 0; list-style: none; }
    .slice ul.dots li { position: relative; padding-left: 26px; }
    .slice ul.dots li::before { content: ""; position: absolute; left: 4px; top: .42em; width: 11px; height: 11px; border-radius: 50%; background: var(--c, var(--w1)); }
    .slice ul.dots li:nth-child(2) { --c: var(--w2); } .slice ul.dots li:nth-child(3) { --c: var(--w3); } .slice ul.dots li:nth-child(4) { --c: var(--w4); }

    /* ---------- End ---------- */
    .end { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 150px; }
    .end .wax { left: auto; right: 18px; top: 16px; bottom: 16px; width: 300px; --wax-o: .85; }
    .end__logo { position: relative; z-index: 1; margin: 0 0 0 -.04em; color: var(--ink); font: 850 64px/.9 ${DISPLAY}; letter-spacing: -.055em; white-space: nowrap; }
    .end__logo span { color: var(--proof); letter-spacing: -.08em; }
    .end__meta { position: relative; z-index: 1; display: grid; justify-items: end; gap: 6px; padding-right: 4px; color: var(--muted); font: 500 14px/1.3 ${SANS}; text-align: right; }

    /* ---------- Plain Markdown inside a slice: GitHub's exact README text ---------- */
    .slice h2 { margin: 24px 0 16px; padding-bottom: .3em; border-bottom: 1px solid var(--rule); color: var(--ink); font-size: 1.5em; font-weight: 600; line-height: 1.25; }
    .slice h3 { margin: 24px 0 16px; color: var(--ink); font-size: 1.25em; font-weight: 600; line-height: 1.25; }
    .slice p { margin: 0 0 16px; }
    .slice strong { font-weight: 600; }
    .slice ul, .slice ol { margin: 0 0 16px; padding-left: 2em; }
    .slice li + li { margin-top: .25em; }
    .slice .steps4 li + li { margin-top: 0; }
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
      .hero { height: auto; padding-bottom: 236px; }
      .hero__text { padding-top: 26px; }
      .display { font-size: 19.5vw; }
      .hero__sub { margin-top: 16px; font-size: 22px; }
      .hero .wax { left: 0; top: auto; bottom: 0; height: 230px; }
      .card { top: auto; bottom: 30px; right: 50%; translate: 50% 0; width: 214px; }
      .slice .steps4 { grid-template-columns: 1fr 1fr; gap: 10px; }
      .slice .steps4 li { padding: 52px 12px 12px; font-size: 16.5px; }
      .can { grid-template-columns: 1fr 1fr; gap: 10px; }
      .can figure { height: 172px; }
      .can figcaption { left: 12px; bottom: 11px; font-size: 15px; }
      .sp-colour p { font-size: 22px; }
      .sp-behind h3 { font-size: 24px; }
      .sp-type .big { font-size: 58px; }
      .sp-type .note { right: 10px; top: 14px; }
      .sp-side .stage { grid-template-columns: 56px 1fr; gap: 10px; padding: 0 12px; }
      .sp-side .pic { height: 56px; }
      .sp-theme .half { font-size: 44px; }
      .dev--desk { width: 88px; height: 64px; }
      .dev--phone { width: 40px; height: 76px; }
      .flow { grid-template-columns: 1fr; }
      .flow .arrow { height: 34px; rotate: 90deg; }
      .node { grid-template-columns: 132px 1fr; justify-items: start; column-gap: 16px; text-align: left; }
      .node__art { grid-row: span 2; height: 150px; }
      .doc { width: 124px; height: auto; padding: 12px 10px; }
      .doc b { font-size: 11px; line-height: 1.55; }
      .node__art { justify-items: center; }
      .engine .wax { inset: 4px; }
      .doc i.img { height: 28px; }
      .engine { width: 128px; height: 128px; }
      .engine b { font-size: 50px; }
      .node__name { align-self: end; margin: 0; }
      .node p { align-self: start; font-size: 16px; }
      .legend { flex-direction: column; align-items: flex-start; gap: 8px; font-size: 16px; }
      .blocks { grid-template-columns: 1fr 120px; }
      .blocks .v { display: none; }
      .blocks > :nth-child(-n + 3) { border-top: 1px solid var(--line); }
      .blocks > :nth-child(-n + 2) { border-top: 0; }
      .blocks .p .display { font-size: 30px; }
      .demos { grid-template-columns: 1fr; }
      .demo { min-height: 200px; }
      .demos__note .label:last-child { display: none; }
      .end { display: block; min-height: 0; }
      .end { padding-bottom: 104px; }
      .end .wax { left: auto; right: 8px; top: auto; bottom: 6px; width: 170px; height: 68px; }
      .sp-side .pic .wax i { width: 64% !important; }
      .demo--orbit svg { top: -110px; right: -90px; }
      .end__logo { font-size: 15vw; }
      .end__meta { justify-items: start; margin-top: 18px; padding: 0; color: var(--muted); text-align: left; font-size: 16px; }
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
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rpp-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="11"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/><feGaussianBlur stdDeviation="0.7"/></filter></svg><section class="slice">${sliceChrome(meta)}${renderMarkdown(html)}</section></body>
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
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rpp-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="11"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/><feGaussianBlur stdDeviation="0.7"/></filter></svg><main class="preview-column" aria-label="${escapeHtml(title)}">${body}</main></body>
</html>`;
}
