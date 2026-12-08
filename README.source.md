<!-- rpp:slice id="hero" -->
<div class="hero">
<h1 class="display">readme<span class="pp">++</span></h1>
<div class="tag"><p>Your README, <b>designed</b>.<br>The parts people copy stay <i>real Markdown</i>.</p><span class="label">light + dark<br>desktop + phone</span></div>
</div>

<!-- rpp:live -->
## Install with your agent

Paste this into Claude Code, Codex, Cursor or any coding agent:

```text
Read https://raw.githubusercontent.com/stackwill/readmeplusplus/main/INSTALL.md and follow it.
Give this repository a readme++ README.
```

<sub>It installs readme++, redesigns your README, keeps commands and links as real Markdown, and shows you the result before anything is committed. Prefer to do it yourself? See [INSTALL.md](INSTALL.md#by-hand).</sub>
<!-- /rpp:live -->

<!-- rpp:slice id="showcase" -->
{{rpp.stack}}
<div class="band">
<div><span class="num">{{rpp.wide}}<small>px</small></span><span class="label">fits GitHub's column</span></div>
<div><span class="num">{{rpp.narrow}}<small>px</small></span><span class="label">redrawn for phones</span></div>
<div><span class="num">2<small>themes</small></span><span class="label">light and dark, automatic</span></div>
<div><span class="num">0<small>seams</small></span><span class="label">blends into the page</span></div>
</div>
<div class="tiles">
<div class="tile"><span class="label">Any typeface, any axis</span>
<div class="ramp">
<div><span style="font-stretch:75%">readme</span><span>wdth 75</span></div>
<div><span style="font-stretch:100%">readme</span><span>wdth 100</span></div>
<div><span style="font-stretch:125%">readme</span><span>wdth 125</span></div>
</div>
</div>
<div class="tile"><span class="label">Every slice, four ways</span>
<div class="quad">
<div class="frame frame--dark"><b>Aa<span>+</span></b><em>dark · {{rpp.wide}}</em></div>
<div class="frame frame--dark frame--narrow"><b>Aa<br><span>+</span></b><em>{{rpp.narrow}}</em></div>
<div class="frame frame--light"><b>Aa<span>+</span></b><em>light · {{rpp.wide}}</em></div>
<div class="frame frame--light frame--narrow"><b>Aa<br><span>+</span></b><em>{{rpp.narrow}}</em></div>
</div>
</div>
<div class="law"><span class="px">pixels</span><span class="plus">+</span><span class="md">markdown</span></div>
</div>

<!-- rpp:live -->
<details>
<summary><b>How it works</b></summary>

1. You write `README.source.md`: plain Markdown, plus HTML wherever you want design.
2. Anything wrapped in `<!-- rpp:live -->` … `<!-- /rpp:live -->` stays real Markdown. Everything else is cut into slices.
3. Chromium renders each slice at 838 px and 380 px, in light and dark.
4. `README.md` gets one `<picture>` per slice. GitHub picks the right image for the reader's theme and screen.

</details>

<details>
<summary><b>Write your own</b></summary>

````md
<!-- rpp:slice id="hero" -->
<h1 class="display">my<span class="pp">tool</span></h1>

<!-- rpp:live -->
```bash
bun add mytool
```
<!-- /rpp:live -->
````

Then render it:

```bash
bun run export README.source.md .
```

Open the editor with a live preview using `bun run dev`. The built-in parts live in [`src/lib/render-document.ts`](src/lib/render-document.ts).

</details>

<details>
<summary><b>Limits</b></summary>

- Text inside a slice is an image. Search skips it, so each slice carries its full text as `alt`.
- Signed-in users who force a GitHub theme different from their system theme see the system theme on phones.
- Every edit means a new export and new PNGs in the commit.

</details>
<!-- /rpp:live -->

<!-- rpp:slice id="end" -->
<div class="end">
<p class="end__logo">readme<span>++</span></p>
<div class="end__meta">
<svg class="reg" width="64" height="64" viewBox="0 0 96 96" aria-hidden="true"><g fill="none" style="stroke:var(--proof)" stroke-width="2"><circle cx="48" cy="48" r="30"/><circle cx="48" cy="48" r="16"/><path d="M48 4v88M4 48h88"/></g><circle cx="48" cy="48" r="6" style="fill:var(--proof)"/></svg>
<span class="label">{{rpp.slices}} slices · {{rpp.lives}} live blocks</span>
<span class="label">set in GitHub's own typefaces</span>
</div>
</div>
