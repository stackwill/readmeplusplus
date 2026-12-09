<!-- rpp:slice id="hero" -->
<div class="hero">
<div class="wax"><i class="w2" style="--x:30%;--y:44%;--r:180px"></i><i class="w1" style="--x:60%;--y:28%;--r:136px"></i><i class="w3" style="--x:80%;--y:70%;--r:128px"></i><i class="w4" style="--x:42%;--y:78%;--r:100px"></i><i class="w1" style="--x:86%;--y:26%;--r:60px"></i></div>
<div class="hero__text">
<h1 class="display">readme<span class="pp">++</span></h1>
<p class="hero__sub">Custom GitHub README engine,<br><mark>for your agent.</mark></p>
</div>
<div class="card" aria-hidden="true"><div class="card__title">your-repo<span>.</span></div><div class="card__bar card__bar--a"></div><div class="card__bar card__bar--b"></div><div class="card__bar card__bar--c"></div><div class="card__code"><b>$</b> bun add your-repo</div></div>
</div>

<!-- rpp:live -->
**[Install](#install-with-your-agent)** · [What it can do](#what-it-can-do) · [Examples](#examples) · [How it works](#how-it-works) · [Write your own](#write-your-own) · [Building blocks](#building-blocks) · [Limits](#limits) · [Credits](#credits)
<!-- /rpp:live -->

<!-- rpp:slice id="install" anchor="install-with-your-agent" -->
<h2 class="gh">Install with your agent</h2>
<p class="lede">Paste this into <span class="chip" style="--c:var(--w1)">Claude Code</span> <span class="chip" style="--c:var(--w2)">Codex</span> <span class="chip" style="--c:var(--w3)">Cursor</span> or any coding agent:</p>

<!-- rpp:live -->
```text
Give this repo a readme++
README. Follow INSTALL.md in
stackwill/readmeplusplus
on GitHub.
```
<!-- /rpp:live -->

<!-- rpp:slice id="agent-steps" -->
<ol class="steps4">
<li>Installs readme++</li>
<li>Redesigns your README</li>
<li>Checks every image it draws</li>
<li>Shows you before committing</li>
</ol>

<!-- rpp:live -->
Rather do it by hand? See [Write your own](#write-your-own) and [INSTALL.md](INSTALL.md#by-hand).
<!-- /rpp:live -->

<!-- rpp:slice id="can" anchor="what-it-can-do" -->
<h2 class="gh">What your README can do</h2>
<div class="can">
<figure class="sp-colour"><div class="stage"><p>Small, fast<br>and <span class="ink">yours</span>.</p></div><figcaption>Colour any word</figcaption></figure>
<figure class="sp-behind"><div class="wax"><i class="w2" style="--x:36%;--y:34%;--r:112px"></i><i class="w1" style="--x:64%;--y:30%;--r:96px"></i><i class="w4" style="--x:54%;--y:56%;--r:72px"></i></div><div class="stage"><h3>Art behind<br>your text</h3></div><figcaption>Images behind text</figcaption></figure>
<figure class="sp-type"><div class="stage"><span class="big">Aa<span>+</span></span></div><span class="note">any font</span><figcaption>Real typography</figcaption></figure>
<figure class="sp-side"><div class="stage"><div class="pic"><div class="wax"><i class="w3" style="--x:40%;--y:50%;--r:60px"></i><i class="w1" style="--x:70%;--y:40%;--r:44px"></i></div></div><div class="lines"><i></i><i></i><i></i><i></i></div></div><figcaption>Side-by-side layout</figcaption></figure>
<figure class="sp-theme"><div class="half half--l"><b>Aa<em>+</em></b></div><div class="half half--d"><b>Aa<em>+</em></b></div><figcaption>Light and dark</figcaption></figure>
<figure class="sp-phone"><div class="stage"><div class="dev dev--desk"><i class="hot"></i><i></i><i></i></div><div class="dev dev--phone"><i class="hot"></i><i></i><i></i></div></div><figcaption>Redrawn for phones</figcaption></figure>
</div>

<!-- rpp:slice id="examples" anchor="examples" -->
<h2 class="gh">Examples</h2>
<p>Four headers for made-up projects, each one a single slice of HTML and CSS.</p>
<div class="demos">
<figure class="demo demo--storm"><div><div class="t">storm</div><pre><b>$</b> storm deploy --region all
<b>✓</b> 14 regions in 9.2s</pre></div><figcaption><span>example · CLI tool</span><span>Monaspace Neon</span></figcaption></figure>
<figure class="demo demo--palette"><div class="stripes"><i style="background:#ff5d8f"></i><i style="background:#ffb547"></i><i style="background:#ffe066"></i><i style="background:#5ad19a"></i><i style="background:#4cc9f0"></i><i style="background:#7b61ff"></i></div><div class="t">palette<small>Colour tokens<br>for every theme.</small></div><figcaption><span>example · design system</span></figcaption></figure>
<figure class="demo demo--orbit"><svg width="300" height="300" viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke-width="1.5"><circle cx="150" cy="150" r="60" stroke="#ff7ab6"/><circle cx="150" cy="150" r="100" stroke="#3b5bdb" stroke-dasharray="4 6"/><circle cx="150" cy="150" r="140" stroke="#25306b"/></g><circle cx="150" cy="150" r="22" fill="#ff7ab6"/><circle cx="80" cy="80" r="9" fill="#e6edff"/><circle cx="52" cy="190" r="6" fill="#7aa2ff"/></svg><div class="t">orb<span>it</span></div><figcaption><span>example · space sim</span><span>Hubot Sans 125</span></figcaption></figure>
<figure class="demo demo--grid"><div class="px"><i></i><i class="on"></i><i class="on"></i><i></i><i></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i class="hot"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="hot"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i></i><i></i><i></i><i class="on"></i><i></i><i></i><i class="on"></i><i></i><i></i></div><div class="t">tinygrid</div><figcaption><span>example · game</span><span>Monaspace Radon</span></figcaption></figure>
</div>

<!-- rpp:slice id="how" anchor="how-it-works" -->
<h2 class="gh">How it works</h2>
<div class="flow">
<div class="node"><div class="node__art"><div class="doc"><span class="doc__tab">source</span><b class="s">&lt;!-- slice --&gt;</b><b>&lt;h1&gt;my tool…</b><b class="l">&lt;!-- live --&gt;</b><b>```bash</b><b>bun add…</b><b class="s">&lt;!-- slice --&gt;</b><b>&lt;div class…</b></div></div><div class="node__name">README.source.md</div><p>You, or your agent, write one source file.</p></div>
<div class="arrow">→</div>
<div class="node"><div class="node__art"><div class="engine"><div class="wax"><i class="w2" style="--x:42%;--y:46%;--r:100px"></i><i class="w1" style="--x:62%;--y:40%;--r:84px"></i><i class="w3" style="--x:54%;--y:68%;--r:70px"></i></div><b>++</b></div></div><div class="node__name node__name--brand">readme<span>++</span></div><p>Draws the designed parts as images, in light, dark, desktop and phone.</p></div>
<div class="arrow">→</div>
<div class="node"><div class="node__art"><div class="doc"><span class="doc__tab">GitHub</span><i class="img"></i><i class="md"></i><i class="md short"></i><i class="img"></i><i></i></div></div><div class="node__name">README.md</div><p>GitHub shows the images, and real Markdown wherever people copy or click.</p></div>
</div>
<div class="legend"><span class="l-img">designed: an image</span><span class="l-md">copy or click: real Markdown</span></div>

In detail: the compiler cuts `README.source.md` at every live block and copies those blocks into `README.md` untouched. Everything else becomes a **slice**, drawn by headless Chromium at 838 px (GitHub's README column) and again at 380 px for phones, in light and dark, on GitHub's own page colours so there is no visible edge. Each slice becomes one `<picture>` whose media queries pick the right image, with the slice's full text as its `alt`. File names carry a content hash, so GitHub never shows a stale image.

<!-- rpp:slice id="write" anchor="write-your-own" -->
<h2 class="gh">Write your own</h2>

You need Bun 1.1 or newer and git. Mark the parts people copy or click as **live**; everything else is designed in HTML and CSS:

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

```bash
# install once
git clone https://github.com/stackwill/readmeplusplus ~/.readmeplusplus
cd ~/.readmeplusplus && bun install && bunx playwright install chromium && cd -

# render from your repository root
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"

# design with a live preview
bun run --cwd ~/.readmeplusplus dev
```

Commit `README.source.md`, `README.md` and `assets/readme/` together.
<!-- /rpp:live -->

<!-- rpp:slice id="blocks" anchor="building-blocks" -->
<h2 class="gh">Building blocks</h2>

Slices take any HTML and CSS, including `<style>` blocks and inline SVG. These come built in:

<div class="blocks">
<div class="k"><code>display</code></div><div class="v">A big title in Hubot Sans; <code>pp</code> colours part of it</div><div class="p"><span class="display">ab<span class="pp">++</span></span></div>
<div class="k"><code>wax</code></div><div class="v">Soft blobs that merge, for colour behind anything</div><div class="p"><div class="wax"><i class="w2" style="--x:38%;--y:52%;--r:64px"></i><i class="w1" style="--x:58%;--y:44%;--r:52px"></i><i class="w4" style="--x:72%;--y:62%;--r:40px"></i></div></div>
<div class="k"><code>mark</code></div><div class="v">A highlighter swash behind words</div><div class="p"><span style="font-size:20px;font-weight:600">a <mark>swash</mark></span></div>
<div class="k"><code>chip</code></div><div class="v">An inline tag; set <code>--c</code> for its colour</div><div class="p"><span class="chip" style="--c:var(--w3)">chip</span></div>
<div class="k"><code>gh</code></div><div class="v">GitHub's own <code>h2</code>, with a wax rule</div><div class="p"><h2 class="gh" style="margin:0;font-size:20px;width:150px">Heading</h2></div>
<div class="k"><code>demos</code></div><div class="v">A two-column gallery of cards</div><div class="p"><span class="mini-demos"><i style="--c:#0b0d10;border:1px solid var(--line)"></i><i style="--c:#f6f1ff"></i><i style="--c:#071330"></i><i style="--c:#0f5323"></i></span></div>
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
<div class="wax"><i class="w1" style="--x:30%;--y:50%;--r:120px"></i><i class="w2" style="--x:56%;--y:40%;--r:100px"></i><i class="w3" style="--x:76%;--y:62%;--r:90px"></i><i class="w4" style="--x:82%;--y:40%;--r:56px"></i></div>
<div class="end__meta"><span>{{rpp.slices}} slices · {{rpp.lives}} live blocks</span><span>made with readme++</span></div>
</div>
