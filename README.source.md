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

/* ---------- Contour before and after ---------- */
.rpp-demo {
  --plate: #f47940;
  --plate-side: #a84725;
  --plate-top: #ffae73;
  --outline: polygon(0 46%, 17% 24%, 39% 21%, 52% 4%, 74% 7%, 100% 27%, 98% 62%, 83% 80%, 61% 80%, 48% 96%, 23% 91%, 1% 72%);
  margin: 0;
  padding-inline: 14px;
}
[data-theme="light"] .rpp-demo {
  --plate: #e16a34;
  --plate-side: #a44122;
  --plate-top: #f7a66e;
}
.rpp-demo__pages {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
}
.slice:has(> .rpp-demo) { padding-top: 8px; }
.slice .rpp-demo__intro {
  margin: 0 0 5px;
  padding: 0;
  border: 0;
  color: var(--ink);
  font: 650 24px/1.25 var(--font-text);
}
.slice .rpp-demo__lede { margin: 0 0 24px; color: var(--muted); font-size: 16px; }
.rpp-demo__page {
  position: relative;
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 4;
  min-width: 0;
  font: 400 16px/1.5 var(--font-text);
}
.rpp-demo__page + .rpp-demo__page::before {
  position: absolute;
  inset: 0 auto 0 -20px;
  width: 1px;
  background: var(--line);
  content: "";
}
.slice .rpp-demo__label {
  margin: 0 0 18px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font: 400 15px/1.4 var(--font-text);
}
.rpp-demo__label strong { color: var(--ink); }
.slice .rpp-demo__page h1 { margin: 0; color: var(--ink); }
.slice .rpp-demo__plain h1 {
  margin-bottom: 16px;
  padding-bottom: .3em;
  border-bottom: 1px solid var(--rule);
  font: 600 2em/1.25 var(--font-text);
}
.rpp-demo__page pre {
  margin: 0;
  padding: 16px;
  border-radius: 6px;
  color: var(--text);
  background: var(--code);
  font: 400 13.6px/1.45 var(--font-mono);
}
.rpp-demo__page pre code { padding: 0; color: inherit; background: none; font: inherit; }
.rpp-demo__cover {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 154px;
  align-items: center;
  min-height: 92px;
}
.slice .rpp-demo__cover h1 {
  font: 825 53px/.98 var(--font-display);
  letter-spacing: -.06em;
}
.slice .rpp-demo__cover p { margin: 10px 0 0; color: var(--ink); font-weight: 500; }
.rpp-demo__cover mark { --c: var(--w1); rotate: none; }
.rpp-demo__cover mark::before { inset: .12em -.04em 0; border-radius: .24em; }

/* The stacked cutouts follow the silhouette of the terrain up to the summit. */
.rpp-demo__terrain { position: relative; height: 92px; }
.rpp-demo__relief { position: relative; height: 92px; }
.rpp-demo__relief i {
  position: absolute;
  right: calc(2px + var(--level) * 8px);
  bottom: calc(3px + var(--level) * 15px);
  width: calc(151px - var(--level) * 20px);
  height: calc(63px - var(--level) * 7px);
  background: var(--plate-side);
  clip-path: var(--outline);
}
.rpp-demo__relief i::before {
  position: absolute;
  inset: -5px 0 5px;
  background: color-mix(in srgb, var(--plate-top) calc(var(--level) * 18%), var(--plate));
  clip-path: var(--outline);
  content: "";
}
/* Lift the summit layer to show how the contour cutouts fit together. */
.rpp-demo__relief i:last-child { transform: translateY(-7px); }
.rpp-demo__relief i:last-child::after {
  position: absolute;
  top: 24%;
  left: 56%;
  width: 9px;
  height: 9px;
  color: #692e1a;
  background: currentColor;
  clip-path: polygon(40% 0, 60% 0, 60% 40%, 100% 40%, 100% 60%, 60% 60%, 60% 100%, 40% 100%, 40% 60%, 0 60%, 0 40%, 40% 40%);
  content: "";
}
.rpp-demo__relief svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: color-mix(in srgb, var(--w1) 55%, var(--line));
  stroke-width: 1;
}
.rpp-demo__relief .site-outline {
  stroke: color-mix(in srgb, var(--w3) 70%, var(--line));
}
.slice .rpp-demo__ideas {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0 6px;
  list-style: none;
}
.rpp-demo__ideas::before {
  position: absolute;
  inset: 12px calc(100% / 6) auto;
  height: 12px;
  background: linear-gradient(90deg, var(--w1), var(--w2), var(--w3));
  clip-path: polygon(0 45%, 24% 45%, 24% 75%, 43% 75%, 43% 45%, 67% 45%, 67% 10%, 84% 10%, 84% 45%, 100% 45%, 100% 60%, 83% 60%, 83% 25%, 68% 25%, 68% 60%, 44% 60%, 44% 90%, 23% 90%, 23% 60%, 0 60%);
  content: "";
}
.slice .rpp-demo__ideas li { position: relative; display: grid; grid-template-rows: 36px auto 1fr; justify-items: center; gap: 7px; margin: 0; text-align: center; }
.rpp-demo__ideas small { color: var(--text); font-size: 14px; line-height: 1.35; }
.rpp-demo__ideas li:nth-child(1) { --c: var(--w1); --next: var(--w2); }
.rpp-demo__ideas li:nth-child(2) { --c: var(--w2); --next: var(--w3); }
.rpp-demo__ideas li:nth-child(3) { --c: var(--w3); }
.rpp-demo__ideas .chip {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 36px;
  padding: 0;
  border-radius: 0;
  background: var(--ground);
  box-shadow: 0 0 0 4px var(--ground);
}
.rpp-demo__ideas .chip::before {
  position: absolute;
  inset: 1px 0;
  background: var(--c);
  clip-path: var(--outline);
  content: "";
}
.rpp-demo__ideas svg { position: relative; width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.45; stroke-linejoin: round; stroke-linecap: round; }
.rpp-demo__caption {
  margin-top: 24px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font: 400 15px/1.5 var(--font-text);
}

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
  .rpp-demo { padding-inline: 8px; }
  .slice .rpp-demo__lede { margin-bottom: 20px; }
  .rpp-demo__pages { column-gap: 14px; }
  .rpp-demo__page { grid-row: span 7; }
  .rpp-demo__page + .rpp-demo__page::before { left: -7px; }
  .slice .rpp-demo__label { margin-bottom: 14px; }
  .rpp-demo__workflow, .rpp-demo__workflow ul {
    display: grid;
    grid-template-rows: subgrid;
  }
  .rpp-demo__workflow { grid-row: span 4; }
  .rpp-demo__workflow ul { grid-row: span 3; row-gap: 9px; }
  .slice .rpp-demo__plain ul { margin-bottom: 0; padding-left: 1.15em; }
  .slice .rpp-demo__plain li + li { margin-top: 0; }
  .rpp-demo__plain li strong { display: block; }
  .slice .rpp-demo__page h2 { margin: 17px 0 11px; font-size: 19px; }
  .rpp-demo__cover {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 8px;
    min-height: 0;
  }
  .rpp-demo__cover > div:first-child { display: contents; }
  .slice .rpp-demo__cover h1 { grid-column: 1 / -1; font-size: 39px; }
  .slice .rpp-demo__cover p { margin: 0; line-height: 1.4; white-space: nowrap; }
  .rpp-demo__terrain { width: 96px; height: 43px; margin-top: 7px; justify-self: end; }
  .rpp-demo__relief {
    position: absolute;
    right: 1px;
    bottom: 0;
    width: 154px;
    scale: .56;
    transform-origin: right bottom;
  }
  .rpp-demo__page pre { padding: 12px 8px; font-size: 13.6px; }
  .slice .rpp-demo__ideas { grid-template-columns: 1fr; gap: 9px; padding: 0; }
  .rpp-demo__ideas::before { display: none; }
  .rpp-demo__ideas li:not(:last-child)::before {
    position: absolute;
    inset: 14px auto -23px 11px;
    width: 7px;
    background: linear-gradient(var(--c), var(--next));
    clip-path: polygon(0 0, 25% 0, 25% 35%, 100% 35%, 100% 65%, 25% 65%, 25% 100%, 0 100%, 0 62%, 75% 62%, 75% 38%, 0 38%);
    content: "";
  }
  .slice .rpp-demo__ideas li {
    grid-template: auto auto / 24px minmax(0, 1fr);
    justify-items: start;
    align-items: start;
    align-content: start;
    gap: 0 5px;
    text-align: left;
  }
  .rpp-demo__ideas .chip { grid-row: span 2; width: 24px; height: 27px; margin-top: 2px; }
  .rpp-demo__ideas svg { width: 18px; height: 18px; }
  .rpp-demo__ideas small { max-width: none; font-size: 15.5px; }
  .rpp-demo__caption { font-size: 17px; }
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
<figure class="rpp-demo">
<h2 class="rpp-demo__intro">Contour, before and after</h2>
<p class="rpp-demo__lede">Start with a Markdown README. Your agent can turn a bullet list into a diagram and keep the install command copyable.</p>
<div class="rpp-demo__pages">
<article class="rpp-demo__page rpp-demo__plain">
<p class="rpp-demo__label"><strong>Before:</strong> plain Markdown</p>
<header>
<h1>Contour</h1>
<p>A toolkit for 3D maps.</p>
</header>
<div>
<h2>Install</h2>
<pre><code>bun add contour</code></pre>
</div>
<div class="rpp-demo__workflow">
<h2>Map workflow</h2>
<ul>
<li><strong>Pick terrain.</strong> Use a heightmap.</li>
<li><strong>Trace lines.</strong> Match heights.</li>
<li><strong>Stack layers.</strong> Stack low to high.</li>
</ul>
</div>
</article>
<article class="rpp-demo__page">
<p class="rpp-demo__label"><strong>After:</strong> readme++</p>
<header class="rpp-demo__cover">
<div>
<h1>Contour</h1>
<p>A toolkit for <mark>3D maps.</mark></p>
</div>
<div class="rpp-demo__terrain" aria-hidden="true"><div class="rpp-demo__relief">
<svg viewBox="0 0 154 92" preserveAspectRatio="none">
<path class="site-outline" d="M2 70 18 52l24-3 16-16 26 1 22 9 37 9 9 13-5 15-22 4-32-1-18 8-37-1-22-5Z"/>
<path stroke-dasharray="2 3" d="M12 54h128M25 36h106M36 18h81M38 7v78M57 6v80M76 5v86M95 9v78M114 16v68"/>
</svg>
<i style="--level:0"></i><i style="--level:1"></i><i style="--level:2"></i><i style="--level:3"></i><i style="--level:4"></i>
</div></div>
</header>
<div>
<h2 class="gh">Install</h2>
<pre><code>bun add contour</code></pre>
</div>
<div class="rpp-demo__workflow">
<h2 class="gh">Map workflow</h2>
<ul class="rpp-demo__ideas">
<li><span class="chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m2.5 13 9.5-7 9.5 5-9.5 7Z"/><path d="m5.5 10.8 9.5 5m-6.5-7.2 9.5 5M5.5 14.6l9.5-7m-6.4 8.7 9.5-7"/></svg></span><strong>Pick terrain.</strong><small>Use a heightmap.</small></li>
<li><span class="chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.5 12.5c1-2.8 3.2-2 4.6-4.5s8.2-3.8 11-1.5 1.9 6-1 7.4-3.8 4.6-8 4.4-7.8-2.3-6.6-5.8Z"/><path d="M7.5 13c0-1.2 2-2.2 3.3-3.2s3.3-2 5.3-1 1.6 2.5-.1 3.6-3 2.7-5.5 2.6-3-1-3-2Z"/></svg></span><strong>Trace lines.</strong><small>Match heights.</small></li>
<li><span class="chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 9 4-2 4 .4 4-2.4L21 8l-1 3-5 1-4 2-7-2Z"/><path d="m3 13 1 2 7 2 4-2 5-1 1-2M3 17l1 2 7 2 4-2 5-1 1-2"/></svg></span><strong>Stack layers.</strong><small>Stack low to high.</small></li>
</ul>
</div>
</article>
</div>
<figcaption class="rpp-demo__caption">Contour is a sample project. Try readme++ with the agent prompt below.</figcaption>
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
