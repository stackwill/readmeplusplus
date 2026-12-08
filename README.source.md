<!-- rpp:slice id="hero" -->
<div class="hero">
<h1 class="display">readme<span class="pp">++</span></h1>
<div class="trace"><span class="trace__src"><span>source</span># readme++</span><span class="note">one line of Markdown, compiled into the type above</span></div>
<p class="lede">Write your README as Markdown. The parts that need design are <em>rendered into images</em>. The parts people copy, click and search <strong>stay real Markdown</strong>. GitHub picks the right picture for its theme and the reader's screen.</p>
<div class="legend">
<div class="legend__item"><span class="swatch swatch--proof"></span><div><strong>Rendered</strong><p>A PNG slice, in light and dark and at desktop and phone widths. Crop marks show where each one is trimmed.</p></div></div>
<div class="legend__item"><span class="swatch swatch--live"></span><div><strong>Live</strong><p>Real Markdown that GitHub draws. Select it, copy it, link to it, find it with search.</p></div></div>
</div>
<div class="handoff"><svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true"><path d="M6 1v15M1.5 11.5 6 16l4.5-4.5" fill="none" stroke-width="1.4" style="stroke:var(--live)"/></svg><span class="note note--live">live from here: the links below are real</span></div>
</div>

<!-- rpp:live -->
**[Install](#install)** · [How it works](#how-it-works) · [Write a source file](#write-a-source-file) · [What a slice can do](#what-a-slice-can-do) · [Commands](#commands) · [Limits](#limits)

## Install

You need [Bun](https://bun.sh). Playwright downloads its own Chromium.

```bash
git clone https://github.com/stackwill/readmeplusplus
cd readmeplusplus
bun install
bunx playwright install chromium
```

Then compile the README you are reading:

```bash
bun run export README.source.md .
```

## How it works
<!-- /rpp:live -->

<!-- rpp:slice id="how" -->
<div class="how">
{{rpp.map}}
<ol class="steps">
<li><strong>Cut</strong><p>The compiler reads <code>README.source.md</code> and cuts it at every live block. Each run of content between them becomes a slice.</p></li>
<li><strong>Render</strong><p>Chromium draws each slice at {{rpp.wide}} px, the exact width of GitHub's README column, and again at {{rpp.narrow}} px for phones. Both widths come in light and dark.</p><div class="out"><span class="chip chip--proof">dark · {{rpp.wide}}</span><span class="chip chip--proof">light · {{rpp.wide}}</span><span class="chip chip--proof">dark · {{rpp.narrow}}</span><span class="chip chip--proof">light · {{rpp.narrow}}</span></div></li>
<li><strong>Stitch</strong><p>It writes <code>README.md</code>: one <code>&lt;picture&gt;</code> per slice, and the live Markdown copied across untouched.</p><div class="out"><span class="chip chip--proof">&lt;picture&gt;</span><span class="chip chip--live">## Install</span><span class="chip chip--proof">&lt;picture&gt;</span><span class="chip chip--live">| table |</span></div></li>
<li><strong>Let GitHub choose</strong><p>Media queries in each <code>&lt;picture&gt;</code> pick dark or light and wide or narrow. Every slice is painted on GitHub's own page colour, so the seams only show where the crop marks say they are.</p></li>
</ol>
</div>

<!-- rpp:live -->
## Write a source file

A source file is ordinary Markdown, with raw HTML wherever you want design. Wrap anything that has to stay real in a live block:

````md
<!-- rpp:slice id="hero" -->
<h1 class="display">my<span class="pp">tool</span></h1>
<p class="lede">Everything outside a live block becomes an image.</p>

<!-- rpp:live -->
## Install

```bash
bun add mytool
```
<!-- /rpp:live -->
````

Each run between live blocks becomes one slice, named by the `rpp:slice` marker in front of it. Slices can use the parts built into [`src/lib/render-document.ts`](src/lib/render-document.ts) (`display`, `lede`, `legend`, `steps`, `spec`) or any HTML and CSS you write. Tokens such as `{{rpp.map}}` are filled in at export time with facts about the README itself. That is how the figure above knows the height of every slice.

## What a slice can do
<!-- /rpp:live -->

<!-- rpp:slice id="spec" -->
<div class="spec">
<div class="spec__type">
<span class="label">One family, five widths · Hubot Sans</span>
<div class="ramp">
<div><span style="font-stretch:75%">readme</span><span>wdth 75</span></div>
<div><span style="font-stretch:87.5%">readme</span><span>wdth 87.5</span></div>
<div><span style="font-stretch:100%">readme</span><span>wdth 100</span></div>
<div><span style="font-stretch:112.5%">readme</span><span>wdth 112.5</span></div>
<div><span style="font-stretch:125%">readme</span><span>wdth 125</span></div>
</div>
</div>
<ul class="spec__list">
<li><strong>Your own type</strong><p>Any font file, any axis. GitHub Markdown gives you one face at one width.</p></li>
<li><strong>Columns and grids</strong><p>Real layout, not tables pressed into service.</p><div class="demo"><i style="--f:5"></i><i style="--f:3"></i><i style="--f:4"></i></div></li>
<li><strong>Exact spacing</strong><p>Every measure is set in pixels and stays put. This rule is exactly 240 px.</p><div class="ruler"><span>240 px</span></div></li>
<li><strong>Colour that means something</strong><p>Here, <span class="k-proof">pink</span> is always rendered and <span class="k-live">green</span> is always live.</p></li>
</ul>
</div>
<div class="compare">
<div><span class="label">Plain README</span><p>GitHub's styles, GitHub's rhythm. Every repository looks the same.</p></div>
<div><span class="label k-proof">Slice</span><p>Your styles, cropped to the column and painted on the page colour.</p></div>
</div>

<!-- rpp:live -->
## Commands

| Command | What it does |
| --- | --- |
| `bun run dev` | Opens the editor with a live preview of every slice and live block |
| `bun run export <source> <out>` | Renders all slices and writes `<out>/README.md` and `<out>/assets/readme/` |
| `bun run check` | Type-checks the project |
| `bun run build` | Builds the editor for production |
| `bun run verify:export` | Runs the export against a fixture and checks that a missing image fails it |

## Limits

- Text inside a slice is an image, so GitHub search and in-page find skip it. Each slice's full text goes into its `alt` attribute, so screen readers still get every word.
- Phones and tablets get the narrow slices, chosen by viewport width. If you are signed in and have forced a GitHub theme that differs from your system theme, the narrow slices follow the system theme.
- Slices come in two widths. Between 1012 and 1280 px wide, GitHub's column narrows and the wide slices scale down slightly.
- Every edit means exporting again and committing new PNGs.
<!-- /rpp:live -->

<!-- rpp:slice id="end" -->
<div class="end">
<div>
<p class="end__title">end of<br>proof<span>.</span></p>
<dl>
<dt>This file</dt><dd>{{rpp.slices}} slices, {{rpp.lives}} live blocks, {{rpp.pngs}} PNGs</dd>
<dt>Type</dt><dd>Hubot Sans, Mona Sans, Monaspace Neon and Radon: GitHub's own families, under the SIL Open Font License</dd>
<dt>Source</dt><dd><code>README.source.md</code>, compiled by readmeplusplus</dd>
</dl>
</div>
<svg class="reg" width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><g fill="none" style="stroke:var(--proof)" stroke-width="1.4"><circle cx="48" cy="48" r="30"/><circle cx="48" cy="48" r="16"/><path d="M48 4v88M4 48h88"/></g><circle cx="48" cy="48" r="6" style="fill:var(--proof)"/></svg>
</div>
