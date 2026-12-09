<!--
  readme++ starter. A working README.source.md to adapt, not to ship as it is.
  Every [[...]] is yours to replace. Every "TAILOR:" comment is a design decision to make
  for this project (see agent/PLAYBOOK.md). Delete these comments when you're done.
-->

<!-- rpp:style -->
<style>
/* TAILOR: the project's own colours. Pick them from its world (PLAYBOOK step 2).
   --a is the accent (one strong colour), --b and --c support it. All three must read on
   GitHub's white and on its near-black, so stay away from very pale or very dark values. */
:root { --a: #e5534b; --b: #f0b72f; --c: #3fb950; }

/* GitHub's heading rule, in the project's colours. */
.slice h2.gh::before { background: linear-gradient(90deg, var(--a), var(--b)); }
.slice h2.gh::after { background: linear-gradient(90deg, var(--a), var(--b) 20%, var(--rule) 50%); }
.lead { color: var(--text); }
.lead mark { --c: var(--b); }

/* ---------- Hero: wordmark left, the project's art right ---------- */
.hero { position: relative; height: 290px; }
.hero__text { position: relative; z-index: 2; max-width: 470px; padding-top: 48px; }
/* TAILOR: the wordmark's font. Display (Hubot Sans) is wide and loud; try var(--font-mono)
   for a CLI, var(--font-text) at weight 700 for something quieter. */
.hero h1 { margin: 0 0 0 -.04em; color: var(--ink); font: 850 92px/.9 var(--font-display); letter-spacing: -.05em; white-space: nowrap; }
.hero h1 span { color: var(--a); }
.hero p { margin: 20px 0 0; color: var(--ink); font: 500 23px/1.3 var(--font-text); letter-spacing: -.01em; }
.hero p mark { --c: var(--b); }
.hero__art { position: absolute; z-index: 1; right: 0; top: 18px; width: 330px; height: 254px; }

/* ---------- Feature rows: a drawn mark, a title, one sentence ---------- */
.slice .rows { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 32px; margin: 0; padding: 0; list-style: none; }
.slice .rows li { display: grid; grid-template-columns: 56px 1fr; gap: 16px; margin: 0; align-items: start; }
.rows .ic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 14px; background: color-mix(in oklab, var(--k) 18%, var(--ground)); color: var(--k); }
.rows .ic svg { width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.rows b { display: block; margin-top: 3px; color: var(--ink); font: 600 17px/1.3 var(--font-text); }
.rows span { display: block; margin-top: 4px; color: var(--text); font: 400 15px/1.45 var(--font-text); }

/* ---------- How it works: three boxes and arrows ---------- */
.flow { display: grid; grid-template-columns: 1fr 40px 1fr 40px 1fr; align-items: center; }
.flow .box { padding: 18px; border: 1.5px solid var(--line-strong); border-radius: 12px; text-align: center; }
.flow .box.hot { border-color: var(--a); background: color-mix(in oklab, var(--a) 10%, var(--ground)); }
.flow .box b { display: block; color: var(--ink); font: 600 15px/1.3 var(--font-mono); }
.flow .box span { display: block; margin-top: 6px; color: var(--muted); font: 400 14px/1.4 var(--font-text); }
.flow .arr { color: var(--muted); font: 600 24px/1 var(--font-text); text-align: center; }

/* ---------- Footer ---------- */
.end { display: flex; align-items: center; justify-content: space-between; min-height: 90px; border-top: 1px solid var(--rule); }
.end p { margin: 0; color: var(--ink); font: 850 34px/1 var(--font-display); letter-spacing: -.04em; }
.end p span { color: var(--a); }
.end small { color: var(--muted); font: 500 14px/1.3 var(--font-text); }

/* ---------- Phones: 380 px slices, shown at about 324 px. Body text 18.75 px shows as 16. ---------- */
@media (max-width: 500px) {
  .hero { height: auto; padding-bottom: 210px; }
  .hero__text { padding-top: 16px; }
  .hero h1 { font-size: 17vw; }
  .hero p { font-size: 22px; }
  .hero__art { top: auto; bottom: 0; left: 0; right: 0; width: auto; height: 200px; }
  .slice .rows { grid-template-columns: 1fr; gap: 22px; }
  .rows b { font-size: 19px; }
  .rows span { font-size: 17px; }
  .flow { grid-template-columns: 1fr; gap: 6px; }
  .flow .arr { justify-self: center; width: 24px; rotate: 90deg; }
  .flow .box b { font-size: 17px; }
  .flow .box span { font-size: 16px; }
  .end small { display: none; }
}
</style>
<!-- /rpp:style -->

<!-- rpp:slice id="hero" -->
<div class="hero">
<div class="hero__text">
<h1>[[name]]<span>.</span></h1>
<p>[[What it does, in under ten words]]<br><mark>[[the part that makes it different]]</mark></p>
</div>
<!-- TAILOR: draw something from the project's world here: its output, its object, its
     metaphor. Inline SVG, positioned shapes, or a framed screenshot (see RECIPES.md).
     These blobs are only a placeholder. -->
<div class="hero__art" aria-hidden="true">
<div class="blob"><i class="w2" style="--x:40%;--y:46%;--r:150px"></i><i class="w1" style="--x:66%;--y:36%;--r:120px"></i><i class="w3" style="--x:62%;--y:72%;--r:104px"></i></div>
</div>
</div>

<!-- rpp:live -->
**[Install](#install)** · [Features](#features) · [Usage](#usage) · [How it works](#how-it-works) · [License](#license)
<!-- /rpp:live -->

<!-- rpp:slice id="install" anchor="install" -->
<h2 class="gh">Install</h2>
<p class="lead">[[Where it runs and what it needs, in one sentence.]]</p>

<!-- rpp:live -->
```bash
[[the install command]]
```
<!-- /rpp:live -->

<!-- rpp:slice id="features" anchor="features" -->
<h2 class="gh">What it does</h2>
<ul class="rows">
<li style="--k:var(--a)"><i class="ic"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></i><div><b>[[Feature]]</b><span>[[One sentence: what the user gets.]]</span></div></li>
<li style="--k:var(--b)"><i class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></i><div><b>[[Feature]]</b><span>[[One sentence: what the user gets.]]</span></div></li>
<li style="--k:var(--c)"><i class="ic"><svg viewBox="0 0 24 24"><path d="m4 12 5 5L20 6"/></svg></i><div><b>[[Feature]]</b><span>[[One sentence: what the user gets.]]</span></div></li>
<li style="--k:var(--a)"><i class="ic"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg></i><div><b>[[Feature]]</b><span>[[One sentence: what the user gets.]]</span></div></li>
</ul>

<!-- rpp:slice id="usage" anchor="usage" -->
<h2 class="gh">Usage</h2>
<p class="lead">[[How to use it, in GitHub-style prose. <mark>Highlight</mark> the one thing people miss.]]</p>

<!-- rpp:live -->
```bash
[[example command]]
```
<!-- /rpp:live -->

<!-- rpp:slice id="how" anchor="how-it-works" -->
<h2 class="gh">How it works</h2>
<div class="flow">
<div class="box"><b>[[input]]</b><span>[[what goes in]]</span></div><div class="arr">→</div>
<div class="box hot"><b>[[name]]</b><span>[[what it does to it]]</span></div><div class="arr">→</div>
<div class="box"><b>[[output]]</b><span>[[what comes out]]</span></div>
</div>

<!-- rpp:slice id="license" anchor="license" -->
<h2 class="gh">License</h2>

<!-- rpp:live -->
[[License name]]. See [LICENSE](LICENSE).
<!-- /rpp:live -->

<!-- rpp:slice id="end" -->
<div class="end"><p>[[name]]<span>.</span></p><small>[[a short sign-off]]</small></div>
