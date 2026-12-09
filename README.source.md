<!-- rpp:style -->
<style>
/* This README's own layouts. readme++ supplies blob, mark, chip, display, gh, label and note. */
/* ---------- Hero: a passing print rule turns Markdown into a designed slice ---------- */
.rpp-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 394px;
  align-items: center;
  gap: 30px;
  padding: 10px 0 6px;
}
.rpp-hero .rpp-hero__wordmark {
  margin: 0;
  color: var(--ink);
  font: 825 85px/.96 var(--font-display);
  letter-spacing: -.052em;
  white-space: nowrap;
}
.rpp-hero__wordmark span { margin-left: .075em; color: var(--proof); font-size: .84em; letter-spacing: -.065em; }
/* Each time the rule finishes a pass (to Markdown, and back to the design), each +
   gives a quarter turn, the second a beat after the first, with a glint of lighter orange. A plus turned 90 degrees is
   the same plus, so the loop has no seam. */
.rpp-hero__wordmark i { display: inline-block; font-style: normal; transform-origin: 55.9% 51.1%; /* the ink centre, measured: tight tracking shifts the glyph in its box */ animation: rpp-plus 6s infinite; }
.rpp-hero__wordmark i + i { animation-name: rpp-plus-2; }
@keyframes rpp-plus {
  0%, 29% { transform: none; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  36% { transform: rotate(90deg); color: var(--plus-glint, #ffb08a); }
  43%, 76% { transform: rotate(90deg); color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  83% { transform: rotate(180deg); color: var(--plus-glint, #ffb08a); }
  90%, 100% { transform: rotate(180deg); color: var(--proof); }
}
/* The second + is its own keyframes rather than a delay, so both reset on the same frame. */
@keyframes rpp-plus-2 {
  0%, 32% { transform: none; color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  39% { transform: rotate(90deg); color: var(--plus-glint, #ffb08a); }
  46%, 79% { transform: rotate(90deg); color: var(--proof); animation-timing-function: cubic-bezier(.5, 0, .2, 1.35); }
  86% { transform: rotate(180deg); color: var(--plus-glint, #ffb08a); }
  93%, 100% { transform: rotate(180deg); color: var(--proof); }
}
[data-theme="light"] .rpp-hero__wordmark i { --plus-glint: #f08a55; }
.rpp-hero .rpp-hero__sub { margin: 20px 0 0; color: var(--ink); font: 500 24px/1.35 var(--font-text); letter-spacing: -.012em; }
.rpp-hero__sub mark { --c: var(--w1); }

.rpp-demo {
  --paper: #20232a;
  --paper-ink: #fff0e5;
  --plate: #ff7a3d;
  --plate-side: #ad421d;
  --plate-shadow: #73311e;
  --plate-top: #ffa177;
  margin: 0;
}
[data-theme="light"] .rpp-demo {
  --paper: #fff2e9;
  --paper-ink: #30231e;
  --plate: #e66a34;
  --plate-side: #ab411a;
  --plate-shadow: #6d2e1c;
  --plate-top: #f49160;
}
.rpp-demo__file {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  color: var(--muted);
  font: 550 13px/1.2 var(--font-mono);
}
.rpp-demo__file::before {
  width: 10px;
  height: 12px;
  background: currentColor;
  clip-path: polygon(0 0, 63% 0, 100% 32%, 100% 100%, 0 100%, 0 0, 1px 1px, 1px calc(100% - 1px), calc(100% - 1px) calc(100% - 1px), calc(100% - 1px) 33%, 60% 1px, 1px 1px);
  content: "";
}
.rpp-demo__page { border: 1px solid var(--line); border-radius: 7px; overflow: hidden; }
.rpp-demo__area { position: relative; overflow: hidden; height: 150px; background: var(--subtle); }
.rpp-demo__raw {
  display: grid;
  align-content: center;
  gap: 10px;
  height: 100%;
  padding: 0 18px;
  color: var(--text);
  font: 500 15px/1.45 var(--font-mono);
}
.rpp-demo__raw b { color: var(--proof); font-weight: 650; }
.rpp-demo__reveal {
  position: absolute;
  inset: 0;
  overflow: hidden;
  animation: rpp-hero-clip 6s cubic-bezier(.48, .08, .22, 1) infinite;
}
.rpp-demo__print {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 18px;
  color: var(--paper-ink);
  background: var(--paper);
  animation: rpp-hero-art 6s cubic-bezier(.48, .08, .22, 1) infinite;
}
.rpp-demo__title {
  z-index: 1;
  font: 850 44px/.95 var(--font-display);
  letter-spacing: -.052em;
}
.rpp-demo__detail {
  z-index: 1;
  margin-top: 11px;
  font: 550 16px/1.25 var(--font-text);
}

/* A small relief map, drawn with layered flat colour and hard edges. */
.rpp-demo__relief {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 184px;
  height: 100%;
}
.rpp-demo__relief i {
  --outline: polygon(0 46%, 17% 24%, 39% 21%, 52% 4%, 74% 7%, 100% 27%, 98% 62%, 83% 80%, 61% 80%, 48% 96%, 23% 91%, 1% 72%);
  position: absolute;
  right: calc(13px + var(--level) * 10px);
  bottom: calc(11px + var(--level) * 16px);
  width: calc(158px - var(--level) * 21px);
  height: calc(80px - var(--level) * 8px);
  background: var(--plate-side);
  clip-path: var(--outline);
}
.rpp-demo__relief i::before {
  position: absolute;
  inset: -6px 0 6px;
  background: var(--plate);
  clip-path: var(--outline);
  content: "";
}
.rpp-demo__relief i:nth-child(odd)::before {
  background: color-mix(in srgb, var(--plate) 83%, var(--plate-shadow));
}
.rpp-demo__relief i:last-child::before {
  background: var(--plate-top);
}
.rpp-demo__relief i:last-child::after {
  position: absolute;
  top: 24%;
  left: 55%;
  width: 11px;
  height: 11px;
  background: #673019;
  clip-path: polygon(43% 0, 57% 0, 57% 43%, 100% 43%, 100% 57%, 57% 57%,
    57% 100%, 43% 100%, 43% 57%, 0 57%, 0 43%, 43% 43%);
  content: "";
}
.rpp-demo__rule {
  position: absolute;
  inset: 0 0 0 auto;
  width: 2px;
  background: var(--proof);
  opacity: 0;
  animation: rpp-hero-rule 6s linear infinite;
}
.rpp-demo__rule::after {
  position: absolute;
  top: 0;
  right: 0;
  width: 8px;
  height: 8px;
  background: inherit;
  content: "";
}

/* Start on the finished layout. Opposite translations keep the print still
   while its clipping window moves. When the print comes back, the relief map
   builds itself level by level, top level last. */
@keyframes rpp-hero-clip {
  0%, 18%, 78%, 100% { transform: translateX(0); }
  31%, 51% { transform: translateX(-100%); }
}
@keyframes rpp-hero-art {
  0%, 18%, 78%, 100% { transform: translateX(0); }
  31%, 51% { transform: translateX(100%); }
}
@keyframes rpp-hero-rule {
  0%, 17%, 32%, 50%, 79%, 100% { opacity: 0; }
  19%, 29%, 52%, 76% { opacity: 1; }
}
.rpp-demo__relief i { animation: rpp-relief 6s cubic-bezier(.3, 0, .2, 1) infinite; animation-delay: calc((var(--level) - 4) * .12s); }
@keyframes rpp-relief {
  0%, 50% { transform: none; opacity: 1; }
  52%, 64% { transform: translateY(calc(var(--level) * 16px + 18px)); opacity: 0; }
  73% { transform: translateY(-5px); opacity: 1; }
  78%, 100% { transform: none; opacity: 1; }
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

/* ---------- Example headers: four made-up projects, four different looks ---------- */
.exlabel { display: block; margin-bottom: 14px; color: var(--muted); font: 500 12.5px/1 var(--font-mono); letter-spacing: .06em; text-transform: uppercase; }
.exlabel b { color: var(--ink); font-weight: 600; }
.ex { position: relative; height: 250px; }

/* storm: a CLI tool. Monospace, a bolt and weather on the page itself. */
.storm { --volt: #f5c400; }
[data-theme="light"] .storm { --volt: #d4a100; }
.storm .rain { position: absolute; inset: 0 0 0 34%; background: repeating-linear-gradient(104deg, transparent 0 13px, var(--line) 13px 14px); -webkit-mask-image: linear-gradient(90deg, transparent, #000 45%, #000 80%, transparent); }
.storm .bolt { position: absolute; right: 84px; top: 6px; height: 238px; filter: drop-shadow(0 0 18px color-mix(in oklab, var(--volt) 55%, transparent)); }
.storm .copy { position: relative; z-index: 1; padding-top: 34px; }
.storm h1 { margin: 0; color: var(--ink); font: 800 120px/.82 var(--font-mono); font-stretch: 125%; letter-spacing: -.07em; }
.storm h1::after { content: ""; display: inline-block; width: .42em; height: .7em; margin-left: .06em; background: var(--volt); vertical-align: -.02em; }
.storm p { margin: 20px 0 0; color: var(--ink); font: 500 21px/1.3 var(--font-text); }
.storm .term { margin-top: 14px; color: var(--muted); font: 500 14px/1.6 var(--font-mono); }
.storm .term b { color: var(--volt); font-weight: 600; } .storm .term i { color: var(--live); font-style: normal; }

/* palette: a design-token library. The wordmark is a row of paint chips. */
.palette { height: auto; display: flex; flex-direction: column; gap: 22px; padding: 4px 0 2px; }
.chips7 { display: flex; gap: 9px; }
.chips7 span { display: flex; flex-direction: column; justify-content: space-between; width: 103px; height: 138px; padding: 9px 10px 8px; border-radius: 9px; background: var(--c); color: var(--t, #1b1033); rotate: var(--r, 0deg); box-shadow: 0 14px 26px -16px rgba(0,0,0,.55), inset 0 0 0 1px rgba(0,0,0,.06); }
.chips7 b { font: 900 96px/.78 var(--font-display); font-stretch: 75%; letter-spacing: -.03em; }
.chips7 small { font: 600 10.5px/1 var(--font-mono); letter-spacing: .02em; opacity: .8; }
.palette p { margin: 0; color: var(--ink); font: 500 21px/1.3 var(--font-text); }
.palette p span { color: var(--muted); }

/* orbit: a space sim. A night-sky banner with a ringed planet. */
.orbit { overflow: hidden; border-radius: 16px; background: radial-gradient(120% 140% at 78% 30%, #24307a 0, #0b1640 45%, #050a1f 100%); }
.orbit .sky { position: absolute; inset: 0; fill: #dfe6ff; }
.orbit .planet { position: absolute; right: 26px; top: -6px; width: 380px; height: 262px; }
.orbit .copy { position: absolute; left: 34px; bottom: 30px; }
.orbit h1 { margin: 0; color: #f3f5ff; font: 900 112px/.84 var(--font-display); font-stretch: 125%; letter-spacing: -.055em; }
.orbit h1 span { color: #ff8fc0; }
.orbit p { margin: 14px 0 0; color: #b9c4f5; font: 500 20px/1.3 var(--font-text); }

/* tinygrid: a 2D game engine. Pixel type, a sprite, a coin and a strip of ground. */
.tinygrid .copy { position: relative; z-index: 1; padding-top: 30px; }
.tinygrid h1 { margin: 0; color: #3fb950; font: 900 96px/.86 var(--font-display); font-stretch: 112%; letter-spacing: -.04em;
  text-shadow: 4px 4px 0 #1a7f37, 8px 8px 0 #0f5323; }
[data-theme="light"] .tinygrid h1 { color: #2da44e; }
.tinygrid p { margin: 26px 0 0; color: var(--ink); font: 500 21px/1.3 var(--font-text); }
.tinygrid .tag { display: inline-block; margin-top: 12px; padding: 3px 8px; border: 2px solid var(--ink); color: var(--ink); font: 700 12px/1 var(--font-mono); letter-spacing: .04em; box-shadow: 3px 3px 0 var(--ink); }
.tinygrid .scene { position: absolute; right: 0; bottom: 0; width: 300px; height: 210px; }
.tinygrid .ground { position: absolute; left: 0; right: 0; bottom: 0; height: 32px;
  background: linear-gradient(#3fb950 0 8px, #8a5a2b 8px), repeating-linear-gradient(90deg, transparent 0 15px, rgba(0,0,0,.18) 15px 16px); background-blend-mode: multiply; }
.tinygrid .block { position: absolute; bottom: 32px; width: 32px; height: 32px; background: #e3a008; box-shadow: inset -4px -4px 0 #9a6700, inset 4px 4px 0 #ffd33d; }
.tinygrid .sprite { position: absolute; left: 70px; bottom: 112px; width: 8px; height: 8px; }
.tinygrid .coin { position: absolute; width: 6px; height: 6px; }

@media (max-width: 500px) {
  .ex { height: auto; }
  .storm { padding-bottom: 6px; }
  .storm .rain { inset: 0 0 0 30%; }
  .storm .bolt { right: 4px; top: 2px; height: 96px; }
  .storm .copy { padding-top: 8px; }
  .storm h1 { font-size: 74px; }
  .storm p { margin-top: 16px; font-size: 20px; }
  .storm .term { font-size: 13.5px; }
  .chips7 { gap: 4px; }
  .chips7 span { width: 46px; height: 74px; padding: 5px 4px; border-radius: 6px; }
  .chips7 b { font-size: 50px; }
  .chips7 small { font-size: 7px; letter-spacing: 0; }
  .palette p { font-size: 20px; }
  .orbit { height: 300px; }
  .orbit .planet { right: -70px; top: -20px; width: 300px; height: 206px; }
  .orbit .copy { left: 20px; bottom: 22px; }
  .orbit h1 { font-size: 80px; }
  .orbit p { font-size: 18.5px; }
  .tinygrid { padding-bottom: 190px; }
  .tinygrid .copy { padding-top: 6px; }
  .tinygrid h1 { font-size: 64px; text-shadow: 3px 3px 0 #1a7f37, 6px 6px 0 #0f5323; }
  .tinygrid p { margin-top: 20px; font-size: 20px; }
  .tinygrid .scene { left: 0; width: auto; height: 180px; }
  .tinygrid .sprite { left: 40px; bottom: 82px; }
  .exlabel { font-size: 14px; }
  .tinygrid .tag { font-size: 14px; }
  .blocks .k code { font-size: 14px; }
  .rpp-hero { grid-template-columns: minmax(0, 1fr); gap: 22px; padding: 7px 0 2px; }
  .rpp-hero .rpp-hero__wordmark { font-size: 68px; }
  .rpp-hero .rpp-hero__sub { margin-top: 14px; font-size: 22px; }
  .rpp-demo__area { height: 136px; }
  .rpp-demo__title { font-size: 41px; }
  .rpp-demo__file { font-size: 14px; }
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
<div class="rpp-hero__intro">
<h1 class="rpp-hero__wordmark">readme<span><i>+</i><i>+</i></span></h1>
<p class="rpp-hero__sub">Custom GitHub README engine<br><mark>for your agent.</mark></p>
</div>
<figure class="rpp-demo" aria-hidden="true">
<div class="rpp-demo__file">Example README.md</div>
<div class="rpp-demo__page">
<div class="rpp-demo__area">
<div class="rpp-demo__raw">
<span><b>#</b> Contour</span>
<span>A toolkit for 3D maps.</span>
</div>
<div class="rpp-demo__reveal">
<div class="rpp-demo__print">
<strong class="rpp-demo__title">Contour</strong>
<span class="rpp-demo__detail">A toolkit for 3D maps.</span>
<div class="rpp-demo__relief"><i style="--level:0"></i><i style="--level:1"></i><i style="--level:2"></i><i style="--level:3"></i><i style="--level:4"></i></div>
</div>
<div class="rpp-demo__rule"></div>
</div>
</div>
</div>
</figure>
</div>

<!-- rpp:live -->
**[Install](#install-with-your-agent)** · [What it can do](#what-it-can-do) · [How it works](#how-it-works) · [Examples](#examples) · [Write your own](#write-your-own) · [Building blocks](#building-blocks) · [Limits](#limits) · [Credits](#credits)
<!-- /rpp:live -->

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

Under the hood, each designed part is drawn by headless Chromium at GitHub's exact column width, in every theme and screen size. GitHub then picks the right image for each visitor, with the full text kept as alt text.

<!-- rpp:slice id="examples" anchor="examples" -->
<h2 class="gh">Examples</h2>
<p>Headers for four made-up projects. Same engine, each with its own look.</p>

<!-- rpp:slice id="ex-storm" -->
<span class="exlabel"><b>storm</b> · a CLI tool · made up</span>
<div class="ex storm">
<div class="rain"></div>
<svg class="bolt" viewBox="0 0 110 238" aria-hidden="true"><path fill="var(--volt)" d="M62 0 10 132h40L24 238 104 96H64L96 0z"/></svg>
<div class="copy"><h1>storm</h1><p>Deploy to every region at once.</p><div class="term"><b>$</b> storm deploy --all &nbsp; <i>✓</i> 14 regions · 9.2s</div></div>
</div>

<!-- rpp:slice id="ex-palette" -->
<span class="exlabel"><b>palette</b> · a design-token library · made up</span>
<div class="ex palette">
<div class="chips7" aria-hidden="true">
<span style="--c:#ff5d8f;--r:-2deg"><b>p</b><small>#FF5D8F</small></span>
<span style="--c:#ffb547;--r:1.5deg"><b>a</b><small>#FFB547</small></span>
<span style="--c:#ffe066;--r:-1deg"><b>l</b><small>#FFE066</small></span>
<span style="--c:#5ad19a;--r:2deg"><b>e</b><small>#5AD19A</small></span>
<span style="--c:#4cc9f0;--r:-1.5deg"><b>t</b><small>#4CC9F0</small></span>
<span style="--c:#7b61ff;--t:#ffffff;--r:1deg"><b>t</b><small>#7B61FF</small></span>
<span style="--c:#1b1033;--t:#ffffff;--r:-2deg"><b>e</b><small>#1B1033</small></span>
</div>
<p>Colour tokens for every theme. <span>Light, dark and everything between.</span></p>
</div>

<!-- rpp:slice id="ex-orbit" -->
<span class="exlabel"><b>orbit</b> · a space sim · made up</span>
<div class="ex orbit">
<svg class="sky" viewBox="0 0 838 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="331" cy="77" r="1.3" opacity="0.35"/><circle cx="74" cy="48" r="1" opacity="0.35"/><circle cx="519" cy="109" r="0.8" opacity="0.35"/><circle cx="444" cy="214" r="0.8" opacity="0.5"/><circle cx="92" cy="217" r="0.8" opacity="0.35"/><circle cx="228" cy="31" r="1.8" opacity="0.9"/><circle cx="50" cy="113" r="0.8" opacity="0.5"/><circle cx="296" cy="214" r="1" opacity="0.35"/><circle cx="584" cy="157" r="1.8" opacity="0.5"/><circle cx="105" cy="96" r="1" opacity="0.35"/><circle cx="560" cy="32" r="1.8" opacity="0.35"/><circle cx="633" cy="105" r="1.3" opacity="0.9"/><circle cx="795" cy="160" r="1.3" opacity="0.9"/><circle cx="370" cy="153" r="1" opacity="0.5"/><circle cx="715" cy="124" r="0.8" opacity="0.7"/><circle cx="537" cy="253" r="1" opacity="0.9"/><circle cx="294" cy="37" r="0.8" opacity="0.9"/><circle cx="168" cy="175" r="1" opacity="0.9"/><circle cx="431" cy="20" r="0.8" opacity="0.7"/><circle cx="348" cy="179" r="1.8" opacity="0.9"/><circle cx="593" cy="233" r="0.8" opacity="0.35"/><circle cx="276" cy="242" r="0.8" opacity="0.35"/><circle cx="748" cy="158" r="1.8" opacity="0.9"/><circle cx="291" cy="197" r="1" opacity="0.35"/><circle cx="472" cy="181" r="1" opacity="0.35"/><circle cx="505" cy="30" r="1" opacity="0.7"/><circle cx="132" cy="126" r="1.3" opacity="0.9"/><circle cx="508" cy="41" r="1" opacity="0.9"/><circle cx="411" cy="142" r="1" opacity="0.9"/><circle cx="563" cy="142" r="1.3" opacity="0.7"/><circle cx="699" cy="194" r="1" opacity="0.5"/><circle cx="84" cy="90" r="1" opacity="0.5"/><circle cx="674" cy="119" r="0.8" opacity="0.9"/><circle cx="603" cy="93" r="1" opacity="0.7"/><circle cx="4" cy="74" r="1.3" opacity="0.7"/><circle cx="624" cy="163" r="1" opacity="0.35"/><circle cx="467" cy="200" r="1.3" opacity="0.9"/><circle cx="403" cy="53" r="1.3" opacity="0.9"/><circle cx="63" cy="97" r="0.8" opacity="0.5"/><circle cx="451" cy="83" r="0.8" opacity="0.7"/><circle cx="615" cy="26" r="0.8" opacity="0.35"/><circle cx="580" cy="77" r="1.8" opacity="0.35"/><circle cx="372" cy="13" r="0.8" opacity="0.5"/><circle cx="628" cy="192" r="1" opacity="0.7"/><circle cx="355" cy="186" r="1.3" opacity="0.35"/><circle cx="118" cy="249" r="1.3" opacity="0.9"/><circle cx="495" cy="159" r="0.8" opacity="0.5"/><circle cx="104" cy="175" r="1" opacity="0.9"/><circle cx="708" cy="82" r="1.8" opacity="0.35"/><circle cx="210" cy="185" r="1" opacity="0.35"/><circle cx="776" cy="152" r="0.8" opacity="0.7"/><circle cx="530" cy="187" r="1" opacity="0.7"/><circle cx="790" cy="114" r="1.8" opacity="0.7"/><circle cx="651" cy="114" r="1.8" opacity="0.5"/><circle cx="825" cy="122" r="1.3" opacity="0.5"/><circle cx="204" cy="252" r="1" opacity="0.35"/><circle cx="28" cy="143" r="1.3" opacity="0.7"/><circle cx="198" cy="176" r="1.3" opacity="0.7"/><circle cx="373" cy="41" r="1" opacity="0.35"/><circle cx="232" cy="240" r="1" opacity="0.7"/><circle cx="209" cy="247" r="1.8" opacity="0.35"/><circle cx="490" cy="176" r="0.8" opacity="0.35"/><circle cx="397" cy="102" r="1.3" opacity="0.5"/><circle cx="444" cy="170" r="0.8" opacity="0.9"/><circle cx="474" cy="205" r="0.8" opacity="0.5"/><circle cx="174" cy="65" r="0.8" opacity="0.5"/><circle cx="604" cy="238" r="1" opacity="0.9"/><circle cx="673" cy="179" r="1" opacity="0.5"/><circle cx="21" cy="7" r="0.8" opacity="0.5"/><circle cx="444" cy="99" r="1" opacity="0.35"/></svg>
<svg class="planet" viewBox="0 0 380 262" aria-hidden="true">
<defs>
<radialGradient id="pl" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffc2dc"/><stop offset=".45" stop-color="#ff6fae"/><stop offset="1" stop-color="#7a1f63"/></radialGradient>
<clipPath id="back"><rect x="0" y="0" width="380" height="131"/></clipPath>
<clipPath id="front"><rect x="0" y="131" width="380" height="131"/></clipPath>
</defs>
<g transform="rotate(-16 190 131)"><ellipse cx="190" cy="131" rx="168" ry="38" fill="none" stroke="#ffd1e8" stroke-opacity=".55" stroke-width="3" clip-path="url(#back)"/><ellipse cx="190" cy="131" rx="140" ry="30" fill="none" stroke="#8fa2ff" stroke-opacity=".45" stroke-width="2" clip-path="url(#back)"/></g>
<circle cx="190" cy="131" r="78" fill="url(#pl)"/>
<g transform="rotate(-16 190 131)"><ellipse cx="190" cy="131" rx="168" ry="38" fill="none" stroke="#ffd1e8" stroke-width="3" clip-path="url(#front)"/><ellipse cx="190" cy="131" rx="140" ry="30" fill="none" stroke="#8fa2ff" stroke-width="2" clip-path="url(#front)"/></g>
<circle cx="338" cy="58" r="11" fill="#e6ebff"/><circle cx="334" cy="54" r="11" fill="#9fb0ff" opacity=".35"/>
<circle cx="42" cy="214" r="6" fill="#7aa2ff"/>
</svg>
<div class="copy"><h1>orb<span>it</span></h1><p>A pocket solar system.</p></div>
</div>

<!-- rpp:slice id="ex-tinygrid" -->
<span class="exlabel"><b>tinygrid</b> · a 2D game engine · made up</span>
<div class="ex tinygrid">
<div class="copy"><h1>tinygrid</h1><p>A tiny engine for pixel games.</p><span class="tag">PRESS START</span></div>
<div class="scene" aria-hidden="true">
<div class="block" style="right:72px"></div><div class="block" style="right:40px"></div><div class="block" style="right:40px;bottom:64px"></div>
<div class="sprite" style="box-shadow:32px 0px 0 #0b2e13, 40px 0px 0 #0b2e13, 48px 0px 0 #0b2e13, 56px 0px 0 #0b2e13, 16px 8px 0 #0b2e13, 24px 8px 0 #0b2e13, 32px 8px 0 #3fb950, 40px 8px 0 #3fb950, 48px 8px 0 #3fb950, 56px 8px 0 #3fb950, 64px 8px 0 #0b2e13, 72px 8px 0 #0b2e13, 8px 16px 0 #0b2e13, 16px 16px 0 #3fb950, 24px 16px 0 #3fb950, 32px 16px 0 #aff5b4, 40px 16px 0 #aff5b4, 48px 16px 0 #3fb950, 56px 16px 0 #3fb950, 64px 16px 0 #3fb950, 72px 16px 0 #3fb950, 80px 16px 0 #0b2e13, 8px 24px 0 #0b2e13, 16px 24px 0 #3fb950, 24px 24px 0 #aff5b4, 32px 24px 0 #3fb950, 40px 24px 0 #3fb950, 48px 24px 0 #3fb950, 56px 24px 0 #3fb950, 64px 24px 0 #3fb950, 72px 24px 0 #3fb950, 80px 24px 0 #0b2e13, 0px 32px 0 #0b2e13, 8px 32px 0 #3fb950, 16px 32px 0 #3fb950, 24px 32px 0 #ffffff, 32px 32px 0 #0b2e13, 40px 32px 0 #3fb950, 48px 32px 0 #3fb950, 56px 32px 0 #ffffff, 64px 32px 0 #0b2e13, 72px 32px 0 #3fb950, 80px 32px 0 #3fb950, 88px 32px 0 #0b2e13, 0px 40px 0 #0b2e13, 8px 40px 0 #3fb950, 16px 40px 0 #3fb950, 24px 40px 0 #ffffff, 32px 40px 0 #0b2e13, 40px 40px 0 #3fb950, 48px 40px 0 #3fb950, 56px 40px 0 #ffffff, 64px 40px 0 #0b2e13, 72px 40px 0 #3fb950, 80px 40px 0 #3fb950, 88px 40px 0 #0b2e13, 0px 48px 0 #0b2e13, 8px 48px 0 #3fb950, 16px 48px 0 #ff8fb6, 24px 48px 0 #3fb950, 32px 48px 0 #3fb950, 40px 48px 0 #3fb950, 48px 48px 0 #3fb950, 56px 48px 0 #3fb950, 64px 48px 0 #3fb950, 72px 48px 0 #ff8fb6, 80px 48px 0 #3fb950, 88px 48px 0 #0b2e13, 0px 56px 0 #0b2e13, 8px 56px 0 #3fb950, 16px 56px 0 #3fb950, 24px 56px 0 #3fb950, 32px 56px 0 #3fb950, 40px 56px 0 #0b2e13, 48px 56px 0 #0b2e13, 56px 56px 0 #3fb950, 64px 56px 0 #3fb950, 72px 56px 0 #3fb950, 80px 56px 0 #3fb950, 88px 56px 0 #0b2e13, 8px 64px 0 #0b2e13, 16px 64px 0 #3fb950, 24px 64px 0 #3fb950, 32px 64px 0 #3fb950, 40px 64px 0 #3fb950, 48px 64px 0 #3fb950, 56px 64px 0 #3fb950, 64px 64px 0 #3fb950, 72px 64px 0 #3fb950, 80px 64px 0 #0b2e13, 16px 72px 0 #0b2e13, 24px 72px 0 #0b2e13, 32px 72px 0 #0b2e13, 40px 72px 0 #0b2e13, 48px 72px 0 #0b2e13, 56px 72px 0 #0b2e13, 64px 72px 0 #0b2e13, 72px 72px 0 #0b2e13"></div>
<div class="coin" style="left:176px;bottom:150px;box-shadow:6px 0px 0 #ffd33d, 12px 0px 0 #ffd33d, 0px 6px 0 #ffd33d, 6px 6px 0 #e3a008, 12px 6px 0 #e3a008, 18px 6px 0 #ffd33d, 0px 12px 0 #ffd33d, 6px 12px 0 #e3a008, 12px 12px 0 #e3a008, 18px 12px 0 #ffd33d, 6px 18px 0 #ffd33d, 12px 18px 0 #ffd33d"></div>
<div class="coin" style="left:212px;bottom:166px;box-shadow:6px 0px 0 #ffd33d, 12px 0px 0 #ffd33d, 0px 6px 0 #ffd33d, 6px 6px 0 #e3a008, 12px 6px 0 #e3a008, 18px 6px 0 #ffd33d, 0px 12px 0 #ffd33d, 6px 12px 0 #e3a008, 12px 12px 0 #e3a008, 18px 12px 0 #ffd33d, 6px 18px 0 #ffd33d, 12px 18px 0 #ffd33d"></div>
<div class="coin" style="left:248px;bottom:150px;box-shadow:6px 0px 0 #ffd33d, 12px 0px 0 #ffd33d, 0px 6px 0 #ffd33d, 6px 6px 0 #e3a008, 12px 6px 0 #e3a008, 18px 6px 0 #ffd33d, 0px 12px 0 #ffd33d, 6px 12px 0 #e3a008, 12px 12px 0 #e3a008, 18px 12px 0 #ffd33d, 6px 18px 0 #ffd33d, 12px 18px 0 #ffd33d"></div>
<div class="ground"></div>
</div>
</div>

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
bun run export <source> <out>  # render slices, write <out>/README.md and <out>/assets/readme/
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
<div class="k"><code>animate</code></div><div class="v">CSS animation, shipped as a looping GIF, like the header up top</div><div class="p"><code style="font-size:13px">animate="4s"</code></div>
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
