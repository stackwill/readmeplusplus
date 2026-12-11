<!-- rpp:style -->
<style>
/* This README's own layouts. readme++ supplies blob, mark, chip, display, gh, label and note. */
/* ---------- Hero ---------- */
.rpp-hero { padding: 8px 0 0; text-align: center; }
.rpp-hero .rpp-hero__wordmark {
  margin: 0 0 22px;
  color: var(--ink);
  font: 825 128px/.96 var(--font-display);
  letter-spacing: -.052em;
  white-space: nowrap;
}
.rpp-hero__wordmark span { margin-left: .075em; color: var(--proof); font-size: .84em; letter-spacing: -.065em; }
/* The pluses turn a quarter turn and back, with the second following a beat later. */
/* Interpolate the angle in CSS so the export clock seeks the rotation and glint together. */
@property --rpp-plus-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.rpp-hero__wordmark i {
  display: inline-block;
  font-style: normal;
  /* Tight tracking shifts the ink centre inside the glyph box. */
  transform-origin: 55.9% 51.1%;
  transform: rotate(var(--rpp-plus-angle));
  animation: rpp-plus 6s infinite;
}
.rpp-hero__wordmark i + i { animation-name: rpp-plus-2; }
@keyframes rpp-plus {
  0%, 29% { --rpp-plus-angle: 0deg; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  36% { --rpp-plus-angle: 90deg; color: var(--plus-glint, #ffb08a); }
  43%, 76% { --rpp-plus-angle: 90deg; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  83% { --rpp-plus-angle: 0deg; color: var(--plus-glint, #ffb08a); }
  90%, 100% { --rpp-plus-angle: 0deg; color: var(--proof); }
}
/* The second + is its own keyframes rather than a delay, so both reset on the same frame. */
@keyframes rpp-plus-2 {
  0%, 32% { --rpp-plus-angle: 0deg; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  39% { --rpp-plus-angle: 90deg; color: var(--plus-glint, #ffb08a); }
  46%, 79% { --rpp-plus-angle: 90deg; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  86% { --rpp-plus-angle: 0deg; color: var(--plus-glint, #ffb08a); }
  93%, 100% { --rpp-plus-angle: 0deg; color: var(--proof); }
}
[data-theme="light"] .rpp-hero__wordmark i { --plus-glint: #f08a55; }
.rpp-hero__summary {
  padding-top: 22px;
  background:
    linear-gradient(90deg, var(--w2), var(--w1), var(--w3)) center top / 86px 3px no-repeat,
    linear-gradient(var(--line), var(--line)) center 1px / 100% 1px no-repeat;
}
.rpp-hero .rpp-hero__sub { margin: 0; color: var(--ink); font: 600 28px/1.35 var(--font-text); letter-spacing: -.02em; }
.rpp-hero__sub mark { --c: var(--w1); rotate: none; }
/* Level with the text: the house tilt and uneven corners read as out of step at this size. */
.rpp-hero__sub mark::before { inset: .1em -.06em 0; border-radius: .28em; }

/* ---------- Contour before and after: two README windows on a stage ---------- */
.cmp {
  --plate: #ff7a3d; --plate-side: #ad421d; --plate-shadow: #73311e; --plate-top: #ffa177;
  --stage: #161b22; --stage-dot: rgba(240, 246, 252, .07); --card-shadow: 0 18px 40px rgba(1, 4, 9, .55), 0 2px 6px rgba(1, 4, 9, .4);
  margin: 0; padding: 26px 24px 18px; border: 1px solid var(--line); border-radius: 16px;
  background: radial-gradient(var(--stage-dot) 1px, transparent 1.5px) 0 0 / 14px 14px, var(--stage);
}
[data-theme="light"] .cmp {
  --plate: #e66a34; --plate-side: #ab411a; --plate-shadow: #6d2e1c; --plate-top: #f49160;
  --stage: #f3f5f8; --stage-dot: rgba(31, 35, 40, .09); --card-shadow: 0 16px 36px rgba(31, 35, 40, .16), 0 2px 6px rgba(31, 35, 40, .08);
}
.cmp__row { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 44px; }
.cmp__side { min-width: 0; }
.slice .cmp__tag { margin: 0 0 12px 2px; color: var(--muted); font: 850 34px/1 var(--font-display); letter-spacing: -.03em; }
.slice .cmp__side--after .cmp__tag { color: var(--ink); }
.cmp__tag span { color: var(--proof); }
/* The arrow between the two windows. */
.cmp__arrow { position: absolute; left: 50%; top: 50%; z-index: 2; display: grid; place-items: center; width: 34px; height: 34px; margin: 0 0 0 -17px; border-radius: 50%; background: var(--proof); box-shadow: 0 0 0 5px var(--stage); }
.cmp__arrow::before { width: 13px; height: 13px; background: #fff; clip-path: polygon(0 40%, 55% 40%, 55% 10%, 100% 50%, 55% 90%, 55% 60%, 0 60%); content: ""; }
.cmp__win { overflow: hidden; border: 1px solid var(--line); border-radius: 10px; background: var(--ground); box-shadow: var(--card-shadow); }
.cmp__bar { display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 12px; border-bottom: 1px solid var(--line); background: var(--subtle); color: var(--ink); font: 600 12.5px/1 var(--font-text); }
.cmp__bar::before { width: 13px; height: 13px; background: var(--muted); clip-path: polygon(0 10%, 30% 10%, 30% 25%, 70% 25%, 70% 10%, 100% 10%, 100% 90%, 0 90%, 0 10%, 12% 22%, 12% 78%, 88% 78%, 88% 37%, 12% 37%, 12% 22%); content: ""; }
.cmp__bar span { color: var(--muted); font-weight: 400; }
.cmp__body { position: relative; height: 414px; overflow: hidden; }
.cmp__body::after { position: absolute; inset: auto 0 0; height: 30px; background: linear-gradient(transparent, var(--ground)); content: ""; }
/* Each page is laid out at full README size, then shrunk to fit the window. */
.pg { width: 540px; --k: .685; padding: 22px 26px 0; transform: scale(var(--k, .66)); transform-origin: 0 0; color: var(--text); font: 400 16px/1.5 var(--font-text); }
.slice .pg h1, .slice .pg h2, .slice .pg p, .slice .pg ul, .slice .pg pre { margin: 0; letter-spacing: normal; }
.slice .pg h2 { margin: 24px 0 14px; padding-bottom: 7px; color: var(--ink); font: 600 24px/1.25 var(--font-text); border-bottom: 1px solid var(--line); }
.slice .pg pre { padding: 15px 16px; border-radius: 6px; background: var(--subtle); color: var(--ink); font: 400 15px/1.5 var(--font-mono); }
/* Before: GitHub's own rendering. */
.slice .pg--md h1 { padding-bottom: .3em; border-bottom: 1px solid var(--line); color: var(--ink); font: 600 32px/1.25 var(--font-text); }
.slice .pg--md h1 + p { margin-top: 16px; }
.slice .pg--md h2 + p { margin-bottom: 14px; }
.slice .pg--md ul { padding-left: 2em; }
.slice .pg--md li + li { margin-top: 4px; }
/* After. */
.pg__head { position: relative; display: flex; flex-direction: column; justify-content: center; height: 156px; }
.pg__title { position: relative; z-index: 1; color: var(--ink); font: 850 76px/.92 var(--font-display); letter-spacing: -.055em; }
.pg__title span { color: var(--proof); }
.slice .pg__sub { position: relative; z-index: 1; margin-top: 14px; color: var(--ink); font: 500 22px/1.3 var(--font-text); letter-spacing: -.012em; }
.pg__sub mark { --c: var(--w1); rotate: none; }
.pg__sub mark::before { inset: .1em -.06em 0; border-radius: .26em; }
.pg__rings { position: absolute; right: -14px; top: 4px; width: 236px; height: 144px; color: var(--line); }
.pg__rings path { fill: none; stroke: currentColor; stroke-width: 1.4; }
.pg__rings path:nth-child(2) { stroke: color-mix(in srgb, var(--proof) 50%, var(--line)); }
.slice .pg--rpp h2.gh { border-bottom: 0; }
.pg__os { display: flex; gap: 8px; margin: -2px 0 12px; }
.pg__os span { display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 14px 0 11px; border: 1px solid var(--line); border-radius: 99px; color: var(--ink); font: 550 16px/1 var(--font-text); }
.pg__os svg { width: 17px; height: 17px; fill: currentColor; }
.pg__feats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.pg__feats figure { margin: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 10px; }
.pg__feats svg { display: block; width: 100%; height: 92px; background: var(--subtle); }
.pg__feats figcaption { padding: 9px 12px 11px; color: var(--ink); font: 600 15px/1.25 var(--font-text); }
.pg__feats figcaption small { display: block; margin-top: 2px; color: var(--muted); font-weight: 400; font-size: 13.5px; }
.ln { fill: none; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
/* The relief map: layered flat colour with hard edges. */
.relief { position: absolute; right: 10px; bottom: 2px; width: 184px; height: 150px; scale: .86; transform-origin: 100% 100%; }
.relief i {
  --outline: polygon(0 46%, 17% 24%, 39% 21%, 52% 4%, 74% 7%, 100% 27%, 98% 62%, 83% 80%, 61% 80%, 48% 96%, 23% 91%, 1% 72%);
  position: absolute; right: calc(13px + var(--level) * 10px); bottom: calc(11px + var(--level) * 16px);
  width: calc(158px - var(--level) * 21px); height: calc(80px - var(--level) * 8px);
  background: var(--plate-side); clip-path: var(--outline);
}
.relief i::before { position: absolute; inset: -6px 0 6px; background: var(--plate); clip-path: var(--outline); content: ""; }
.relief i:nth-child(odd)::before { background: color-mix(in srgb, var(--plate) 83%, var(--plate-shadow)); }
.relief i:last-child::before { background: var(--plate-top); }
.relief i:last-child::after { position: absolute; top: 24%; left: 55%; width: 11px; height: 11px; background: #673019; clip-path: polygon(43% 0, 57% 0, 57% 43%, 100% 43%, 100% 57%, 57% 57%, 57% 100%, 43% 100%, 43% 57%, 0 57%, 0 43%, 43% 43%); content: ""; }
.cmp__cap { display: flex; justify-content: center; margin: 16px 0 0; color: var(--muted); font: 500 14px/1 var(--font-text); }

/* ---------- After the prompt: what your agent does ---------- */
/* What your agent does: four stops on one colour track */
.slice .track { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 0; list-style: none; counter-reset: s; }
.track::before { content: ""; position: absolute; left: 18px; right: 22%; top: 17px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--w1), var(--w2), var(--w3), var(--w4)); }
.slice .track li { position: relative; margin: 0; padding: 52px 18px 0 0; counter-increment: s; }
.track li::before { content: counter(s); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--c); color: #1f2328; font: 800 16px/1 var(--font-text); box-shadow: 0 0 0 6px var(--ground); }
.track li:nth-child(1) { --c: var(--w1); } .track li:nth-child(2) { --c: var(--w2); } .track li:nth-child(3) { --c: var(--w3); } .track li:nth-child(4) { --c: var(--w4); }
.track b { display: block; color: var(--ink); font: 600 17px/1.3 var(--font-text); }
.track span { display: block; margin-top: 5px; color: var(--muted); font: 500 13px/1.45 var(--font-mono); }
/* The line people act on: bigger than body text */
.lede--big { margin-top: 4px; color: var(--ink); font: 500 19px/1.6 var(--font-text); letter-spacing: -.005em; }

/* ---------- What your README can do: six live specimens ---------- */
.can { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.can figure { position: relative; height: 196px; margin: 0; overflow: hidden; border: 1px solid var(--line); border-radius: 12px; }
.can figcaption { position: absolute; z-index: 3; left: 16px; bottom: 13px; color: var(--ink); font: 600 15px/1.2 var(--font-text); }
.can .stage { position: absolute; inset: 0 0 40px; display: grid; place-items: center; }
.sp-colour p { margin: 0; color: var(--ink); font: 600 27px/1.25 var(--font-text); letter-spacing: -.02em; text-align: center; }
.sp-colour .ink { --c: var(--proof); }
.sp-behind h3 { position: relative; z-index: 2; margin: 0; color: #1f2328; font: 800 30px/1 var(--font-display); font-stretch: 110%; letter-spacing: -.035em; text-align: center; }
.sp-type .big { color: var(--ink); font: 900 76px/1 var(--font-display); font-stretch: 125%; letter-spacing: -.05em; }
.sp-type .big span { color: var(--proof); }
.sp-type .note { position: absolute; right: 26px; top: 22px; color: var(--live); font-size: 15px; rotate: -6deg; }
.sp-side .stage { grid-template-columns: 84px 1fr; gap: 14px; padding: 0 20px; place-items: center stretch; }
.sp-side .pic { position: relative; height: 84px; border-radius: 10px; overflow: hidden; background: var(--subtle); }
.sp-side .lines i { display: block; height: 8px; margin: 8px 0; border-radius: 4px; background: var(--line); }
.sp-side .lines i:first-child { width: 70%; height: 12px; background: var(--ink); }
.sp-side .lines i:nth-child(3) { width: 82%; } .sp-side .lines i:nth-child(4) { width: 58%; }
.sp-theme .half { position: absolute; inset: 0; display: grid; place-items: center; padding-bottom: 34px; white-space: nowrap; font: 900 44px/1 var(--font-display); font-stretch: 125%; letter-spacing: -.05em; }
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



/* ---------- How it works: one source, one engine, one README ---------- */
.flow { display: grid; grid-template-columns: 1fr 34px 1fr 34px 1fr; align-items: start; }
.node { display: grid; justify-items: center; text-align: center; }
.node__art { position: relative; display: grid; place-items: center; width: 100%; height: 190px; }
.node__name { margin-top: 12px; color: var(--ink); font: 600 13.5px/1.2 var(--font-mono); }
.node__name--brand { font: 850 20px/1 var(--font-display); letter-spacing: -.04em; }
.node__name--brand span { color: var(--proof); }
.node p { margin: 6px 0 0; max-width: 220px; color: var(--text); font: 400 14.5px/1.4 var(--font-text); }
.arrow { display: grid; place-items: center; height: 190px; color: var(--muted); font: 600 28px/1 var(--font-text); }
.doc { position: relative; width: 172px; height: 176px; padding: 16px 14px; border: 1.5px solid var(--line-strong); border-radius: 9px; background: var(--ground); display: grid; gap: 7px; align-content: start; }
.doc i { display: block; height: 9px; border-radius: 3px; background: var(--line); }
.doc i.img { height: 40px; background: linear-gradient(120deg, var(--w2), var(--w1) 60%, var(--w3)); }
.doc i.md { height: 9px; background: var(--live); opacity: .85; }
.doc i.short { width: 62%; }
.doc b { display: block; text-align: left; overflow: hidden; color: var(--muted); font: 600 12.5px/1.5 var(--font-mono); white-space: nowrap; }
.doc b.s { color: var(--proof); } .doc b.l { color: var(--live); }
.doc__tab { position: absolute; top: -10px; left: 10px; padding: 1px 6px; border-radius: 4px; background: var(--subtle); color: var(--muted); font: 600 10px/1.4 var(--font-mono); }
.engine { position: relative; display: grid; place-items: center; width: 170px; height: 170px; }
.engine .blob { inset: -8px; }
.engine b { position: relative; z-index: 2; color: #1f2328; font: 900 64px/1 var(--font-display); font-stretch: 125%; letter-spacing: -.08em; }
.legend { display: flex; justify-content: center; gap: 28px; margin: 22px 0 28px; color: var(--text); font: 500 14px/1.3 var(--font-text); }
.legend span::before { content: ""; display: inline-block; width: 14px; height: 10px; margin-right: 8px; border-radius: 3px; background: var(--c); vertical-align: 0; }
.legend .l-img { --c: linear-gradient(120deg, var(--w2), var(--w1)); }
.legend .l-md { --c: var(--live); }

/* ---------- Building blocks: each class beside what it draws ---------- */
.blocks { display: grid; grid-template-columns: 150px 1fr 230px; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
.blocks > * { display: flex; align-items: center; min-height: 66px; padding: 10px 16px; border-top: 1px solid var(--line); }
.blocks > :nth-child(-n + 3) { border-top: 0; }
.blocks .k code { font-size: 13px; }
.blocks .v { color: var(--text); font: 400 15px/1.4 var(--font-text); }
.blocks .p { position: relative; overflow: hidden; justify-content: center; background: var(--subtle); }
.blocks .p .display { font-size: 40px; }
.blocks .p .blob { inset: 0; }

/* ---------- Limits: GitHub's list, colour bullets ---------- */
.slice ul.dots { padding-left: 0; list-style: none; }
.slice ul.dots li { position: relative; padding-left: 26px; }
.slice ul.dots li::before { content: ""; position: absolute; left: 4px; top: .42em; width: 11px; height: 11px; border-radius: 50%; background: var(--c, var(--w1)); }
.slice ul.dots li:nth-child(2) { --c: var(--w2); } .slice ul.dots li:nth-child(3) { --c: var(--w3); } .slice ul.dots li:nth-child(4) { --c: var(--w4); }

/* ---------- End ---------- */
.end { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 150px; }
.end .blob { left: auto; right: 18px; top: 16px; bottom: 16px; width: 300px; --blob-o: .85; }
.end__logo { position: relative; z-index: 1; margin: 0 0 0 -.04em; color: var(--ink); font: 850 64px/.9 var(--font-display); letter-spacing: -.055em; white-space: nowrap; }
.end__logo span { color: var(--proof); letter-spacing: -.08em; }
.end__meta { position: relative; z-index: 1; display: grid; justify-items: end; gap: 6px; padding-right: 4px; color: var(--muted); font: 500 14px/1.3 var(--font-text); text-align: right; }

@media (max-width: 500px) {
  .blocks .k code { font-size: 14px; }
  .rpp-hero { padding: 4px 8px 0; }
  .rpp-hero .rpp-hero__wordmark { margin-bottom: 18px; font-size: 70px; }
  .rpp-hero__summary { padding-top: 15px; }
  .rpp-hero .rpp-hero__sub { font-size: 22px; }
  .cmp { padding: 18px 12px 14px; }
  .cmp__row { grid-template-columns: 1fr; gap: 36px; }
  .slice .cmp__tag { font-size: 30px; }
  .pg { --k: .62; }
  .cmp__body { height: 366px; }
  .cmp__side:first-child .cmp__body { height: 296px; }
  .cmp__arrow { display: none; }
  .cmp__bar { height: 40px; font-size: 15px; }
  .cmp__cap { font-size: 15px; }
  .slice .track { grid-template-columns: 1fr; }
  .track::before { left: 17px; right: auto; top: 18px; bottom: 40px; width: 3px; height: auto; background: linear-gradient(180deg, var(--w1), var(--w2), var(--w3), var(--w4)); }
  .slice .track li { min-height: 36px; padding: 4px 0 22px 54px; }
  .slice .track li:last-child { padding-bottom: 0; }
  .track b { font-size: 18.75px; }
  .track span { font-size: 15px; }
  .lede--big { font-size: 20px; line-height: 1.65; }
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
  .engine .blob { inset: 4px; }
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
  .end { display: block; min-height: 0; }
  .end { padding-bottom: 104px; }
  .end .blob { left: auto; right: 8px; top: auto; bottom: 6px; width: 170px; height: 68px; }
  .sp-side .pic .blob i { width: 64% !important; }
  .end__logo { font-size: 15vw; }
  .end__meta { justify-items: start; margin-top: 18px; padding: 0; color: var(--muted); text-align: left; font-size: 16px; }
}
</style>
<!-- /rpp:style -->

<!-- rpp:slice id="hero" animate="6s" -->
<div class="rpp-hero">
<h1 class="rpp-hero__wordmark">readme<span><i>+</i><i>+</i></span></h1>
<div class="rpp-hero__summary">
<p class="rpp-hero__sub">Custom GitHub README engine<br><mark>for your agent.</mark></p>
</div>
</div>

<!-- rpp:live -->
**[Install](#install-with-your-agent)** · [What it can do](#what-it-can-do) · [How it works](#how-it-works) · [Write your own](#write-your-own) · [Building blocks](#building-blocks) · [Limits](#limits) · [Credits](#credits)
<!-- /rpp:live -->

<!-- rpp:slice id="contour" -->
<figure class="cmp" aria-label="Sample project: the Contour README before and after readme++">
<div class="cmp__row">
<div class="cmp__side">
<p class="cmp__tag">Before</p>
<div class="cmp__win"><div class="cmp__bar">README.md <span>· plain Markdown</span></div><div class="cmp__body">
<div class="pg pg--md">
<h1>Contour</h1>
<p>A toolkit for 3D maps.</p>
<h2>Install</h2>
<p>Works on macOS, Linux and Windows.</p>
<pre>bun add contour</pre>
<h2>Features</h2>
<ul><li>Contour lines from any heightmap</li><li>Layered 3D relief</li><li>Export to SVG and PNG</li></ul>
</div></div></div>
</div>
<div class="cmp__arrow" aria-hidden="true"></div>
<div class="cmp__side cmp__side--after">
<p class="cmp__tag">After<span>.</span></p>
<div class="cmp__win"><div class="cmp__bar">README.md <span>· readme++</span></div><div class="cmp__body">
<div class="pg pg--rpp">
<div class="pg__head"><svg class="pg__rings" viewBox="0 0 270 164" aria-hidden="true"><path d="M24 98C32 50 90 16 156 15s108 32 110 74-42 70-116 70S18 140 24 98Z"/><path d="M58 96c5-33 46-57 99-57s83 25 83 52-33 49-91 49-96-16-91-44Z"/><path d="M92 95c3-20 33-35 70-35s53 15 53 33-25 31-63 31-63-11-60-29Z"/></svg>
<strong class="pg__title">Contour<span>.</span></strong><p class="pg__sub">A toolkit for <mark>3D maps.</mark></p>
<div class="relief"><i style="--level:0"></i><i style="--level:1"></i><i style="--level:2"></i><i style="--level:3"></i><i style="--level:4"></i></div></div>
<h2 class="gh">Install</h2>
<div class="pg__os"><span><svg viewBox="0 0 24 24"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>macOS</span><span><svg viewBox="0 0 24 24"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/></svg>Linux</span><span><svg viewBox="0 0 24 24"><path d="M1 3.5 10 2.3V11.4H1ZM11.2 2.1 23 .5v10.9H11.2ZM1 12.6h9v9.1l-9-1.2ZM11.2 12.6H23v10.9l-11.8-1.6Z"/></svg>Windows</span></div>
<pre>bun add contour</pre>
<h2 class="gh">Features</h2>
<div class="pg__feats"><figure><svg viewBox="0 0 160 92" class="ln"><path stroke="var(--w4)" d="M20 64c6-26 34-42 66-42s58 14 58 34-26 30-62 30-68-4-62-22Z"/><path stroke="var(--w3)" d="M40 60c4-16 24-26 46-26s38 9 38 22-18 20-42 20-46-2-42-16Z"/><path stroke="var(--w2)" d="M60 57c3-8 14-13 27-13s21 5 21 12-10 11-24 11-26-2-24-10Z"/><path stroke="var(--w1)" d="M76 55c1-3 5-5 10-5s8 2 8 5-4 5-9 5-10-1-9-5Z"/></svg><figcaption>Contour lines<small>Any heightmap</small></figcaption></figure><figure><svg viewBox="0 0 160 92"><path fill="var(--plate-side)" d="M30 64 80 80l50-16-50-16Z"/><path fill="var(--plate)" d="M30 60 80 76l50-16-50-16Z"/><path fill="var(--plate-side)" d="M46 50 80 61l34-11-34-11Z"/><path fill="color-mix(in srgb, var(--plate) 83%, var(--plate-shadow))" d="M46 46 80 57l34-11-34-11Z"/><path fill="var(--plate-side)" d="M60 36 80 43l20-7-20-7Z"/><path fill="var(--plate-top)" d="M60 32 80 39l20-7-20-7Z"/></svg><figcaption>3D relief<small>Stacked in layers</small></figcaption></figure><figure><svg viewBox="0 0 160 92" class="ln"><g stroke="var(--muted)"><path d="M38 20h38l12 12v42H38Z"/><path d="M76 20v12h12"/><path d="M84 26h26l12 12v40H84"/></g><text x="49" y="60" fill="var(--ink)" style="font:700 13px var(--font-mono)">SVG</text><text x="96" y="66" fill="var(--proof)" style="font:700 13px var(--font-mono)">PNG</text></svg><figcaption>Export<small>SVG and PNG</small></figcaption></figure></div>
</div></div></div>
</div>
</div>
<figcaption class="cmp__cap">Sample project</figcaption>
</figure>

<!-- rpp:slice id="install" anchor="install-with-your-agent" -->
<h2 class="gh">Install with your agent</h2>
<p class="lede lede--big">Paste this into <span class="chip chip--brand" style="--c:#D97757;--f:#ffffff"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>Claude Code</span> <span class="chip chip--brand chip--ink"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>Codex</span> <span class="chip chip--brand chip--ink"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></svg>Cursor</span> or any coding agent:</p>

<!-- rpp:live -->
```text
First, if this repo has a README.md, back it up
to README.backup.md. Then follow the instructions at
https://raw.githubusercontent.com/stackwill/readmeplusplus/main/INSTALL.md
```
<!-- /rpp:live -->

<!-- rpp:slice id="agent-steps" -->
<ol class="track">
<li><b>Installs readme++</b><span>into ~/.readmeplusplus</span></li>
<li><b>Writes your source</b><span>README.source.md, from your README</span></li>
<li><b>Reviews its own work</b><span>screenshots, scores, fixes, repeats</span></li>
<li><b>Hands it over</b><span>you review; nothing is committed</span></li>
</ol>

<!-- rpp:live -->
Rather do it by hand? See [Write your own](#write-your-own) and [INSTALL.md](INSTALL.md#by-hand).
<!-- /rpp:live -->

<!-- rpp:slice id="can" anchor="what-it-can-do" -->
<h2 class="gh">What your README can do</h2>
<div class="can">
<figure class="sp-colour"><div class="stage"><p>Small, fast<br>and <span class="ink">yours</span>.</p></div><figcaption>Colour any word</figcaption></figure>
<figure class="sp-behind"><div class="blob"><i class="w2" style="--x:36%;--y:34%;--r:112px"></i><i class="w1" style="--x:64%;--y:30%;--r:96px"></i><i class="w4" style="--x:54%;--y:56%;--r:72px"></i></div><div class="stage"><h3>Art behind<br>your text</h3></div><figcaption>Images behind text</figcaption></figure>
<figure class="sp-type"><div class="stage"><span class="big">Aa<span>+</span></span></div><span class="note">any font</span><figcaption>Real typography</figcaption></figure>
<figure class="sp-side"><div class="stage"><div class="pic"><div class="blob"><i class="w3" style="--x:40%;--y:50%;--r:60px"></i><i class="w1" style="--x:70%;--y:40%;--r:44px"></i></div></div><div class="lines"><i></i><i></i><i></i><i></i></div></div><figcaption>Side-by-side layout</figcaption></figure>
<figure class="sp-theme"><div class="half half--l"><b>Aa<em>+</em></b></div><div class="half half--d"><b>Aa<em>+</em></b></div><figcaption>Light and dark</figcaption></figure>
<figure class="sp-phone"><div class="stage"><div class="dev dev--desk"><i class="hot"></i><i></i><i></i></div><div class="dev dev--phone"><i class="hot"></i><i></i><i></i></div></div><figcaption>Redrawn for phones</figcaption></figure>
</div>

<!-- rpp:slice id="how" anchor="how-it-works" -->
<h2 class="gh">How it works</h2>
<div class="flow">
<div class="node"><div class="node__art"><div class="doc" aria-hidden="true"><span class="doc__tab">source</span><b class="s">&lt;!-- slice --&gt;</b><b>&lt;h1&gt;my tool…</b><b class="l">&lt;!-- live --&gt;</b><b>```bash</b><b>bun add…</b><b class="s">&lt;!-- slice --&gt;</b><b>&lt;div class…</b></div></div><div class="node__name">README.source.md</div><p>You, or your agent, write one source file.</p></div>
<div class="arrow">→</div>
<div class="node"><div class="node__art"><div class="engine"><div class="blob"><i class="w2" style="--x:42%;--y:46%;--r:100px"></i><i class="w1" style="--x:62%;--y:40%;--r:84px"></i><i class="w3" style="--x:54%;--y:68%;--r:70px"></i></div><b>++</b></div></div><div class="node__name node__name--brand">readme<span>++</span></div><p>Draws the designed parts as images, in light, dark, desktop and phone.</p></div>
<div class="arrow">→</div>
<div class="node"><div class="node__art"><div class="doc" aria-hidden="true"><span class="doc__tab">GitHub</span><i class="img"></i><i class="md"></i><i class="md short"></i><i class="img"></i><i></i></div></div><div class="node__name">README.md</div><p>GitHub shows the images, and real Markdown wherever people copy or click.</p></div>
</div>
<div class="legend"><span class="l-img">designed: an image</span><span class="l-md">copy or click: real Markdown</span></div>

Under the hood, each designed part is drawn by headless Chromium at GitHub's exact column width, in every theme and screen size. GitHub then picks the right image for each visitor, with the full text kept as alt text. Images are lossless WebP, about half the weight of PNG.

<!-- rpp:slice id="write" anchor="write-your-own" -->
<h2 class="gh">Write your own</h2>

<p><span class="chip" style="--c:var(--w1)">1</span> Mark the parts people copy or click as <strong>live</strong>. Design everything else in HTML and CSS:</p>

<!-- rpp:live -->
````md
<!-- rpp:slice id="hero" -->
<h1 class="display">my<span class="pp">tool</span></h1>

<!-- rpp:live -->
```bash
bun add mytool
```
<!-- /rpp:live -->
````
<!-- /rpp:live -->

<!-- rpp:slice id="write-2" -->
<p class="cap"><span class="chip" style="--c:var(--w2)">2</span> Install once (you need Bun 1.1+ and git), then render from your repo root:</p>

<!-- rpp:live -->
```bash
# install once
git clone \
  https://github.com/stackwill/readmeplusplus \
  ~/.readmeplusplus
cd ~/.readmeplusplus
bun install
bunx playwright install chromium
cd -

# render from your repository root
bun run --cwd ~/.readmeplusplus export \
  "$PWD/README.source.md" "$PWD"

# design with a live preview
bun run --cwd ~/.readmeplusplus dev
```

Commit `README.source.md`, `README.md` and `assets/readme/` together.

Other commands, run inside `~/.readmeplusplus`:

```bash
bun run export <source> <out>  # render slices to WebP, write <out>/README.md and <out>/assets/readme/
                               # options: --format png, --quality 90, --narrow-scale 2, --animation gif (see --help)
bun run review <repo>          # GitHub-like screenshots and checks, in <repo>/.readmeplusplus/review
bun run dev                    # editor with a live preview of slices and live blocks
bun run check                  # type-check
bun run verify:export          # export a fixture; a missing image must fail
```
<!-- /rpp:live -->

<!-- rpp:slice id="blocks" anchor="building-blocks" -->
<h2 class="gh">Building blocks</h2>

Slices take any HTML, CSS and inline SVG. Each README brings its own layouts; these come built in:

<div class="blocks">
<div class="k"><code>display</code></div><div class="v">A big title in Hubot Sans; <code>pp</code> colours part of it</div><div class="p"><span class="display">ab<span class="pp">++</span></span></div>
<div class="k"><code>blob</code></div><div class="v">Soft shapes that merge, for colour behind anything</div><div class="p"><div class="blob"><i class="w2" style="--x:38%;--y:52%;--r:64px"></i><i class="w1" style="--x:58%;--y:44%;--r:52px"></i><i class="w4" style="--x:72%;--y:62%;--r:40px"></i></div></div>
<div class="k"><code>mark</code></div><div class="v">A highlighter swash behind words</div><div class="p"><span style="font-size:20px;font-weight:600">a <mark>swash</mark></span></div>
<div class="k"><code>chip</code></div><div class="v">An inline tag; set <code>--c</code> for its colour</div><div class="p"><span class="chip" style="--c:var(--w3)">chip</span></div>
<div class="k"><code>gh</code></div><div class="v">GitHub's own <code>h2</code>, with a colour rule</div><div class="p"><h2 class="gh" style="margin:0;font-size:20px;width:150px">Heading</h2></div>
<div class="k"><code>animate</code></div><div class="v">CSS animation, shipped as a looping animated WebP, like the header up top</div><div class="p"><code style="font-size:13px">animate="4s"</code></div>
<div class="k"><code>rpp:style</code></div><div class="v">Your own CSS, shared by every slice</div><div class="p"><code style="font-size:13px">&lt;!-- rpp:style --&gt;</code></div>
</div>

<!-- rpp:slice id="limits" anchor="limits" -->
<h2 class="gh">Limits</h2>

<ul class="dots">
<li>Text inside a slice is an image. GitHub search and in-page find skip it, so keep anything people look for in live blocks. Screen readers get each slice's full text from its <code>alt</code>.</li>
<li>Phones and tablets get the 380 px slices. Signed-in users who force a GitHub theme unlike their system theme see the system theme there.</li>
<li>Between 1012 and 1280 px wide, GitHub's column narrows and the 838 px slices scale down a little.</li>
<li>Every change means a new export and new images in the commit.</li>
</ul>

<!-- rpp:slice id="credits" anchor="credits" -->
<h2 class="gh">Credits</h2>

<!-- rpp:live -->

Set in [Hubot Sans, Mona Sans](https://github.com/github/mona-sans) and [Monaspace](https://github.com/githubnext/monaspace), GitHub's own typefaces, under the SIL Open Font License. Built with [Bun](https://bun.sh), [Playwright](https://playwright.dev) and [markdown-it](https://github.com/markdown-it/markdown-it).
<!-- /rpp:live -->

<!-- rpp:slice id="end" -->
<div class="end">
<p class="end__logo">readme<span>++</span></p>
<div class="blob"><i class="w1" style="--x:30%;--y:50%;--r:120px"></i><i class="w2" style="--x:56%;--y:40%;--r:100px"></i><i class="w3" style="--x:70%;--y:64%;--r:90px"></i><i class="w4" style="--x:86%;--y:32%;--r:58px"></i></div>
</div>
