<!-- rpp:slice id="hero" -->
<div class="hero">
<h1 class="display">readme<span class="pp">++</span></h1>
<div class="tag"><p>Your README, <b>designed</b>.<br>The parts people copy stay <i>real Markdown</i>.</p><span class="label">a README compiler <br>for GitHub</span></div>
<div class="stickers" aria-hidden="true">
<span class="sticker sticker--fill" style="--c:var(--proof);--s:58px;--r:-6deg;left:0;top:18px">#</span>
<span class="sticker" style="--c:var(--live);--s:28px;--r:4deg;left:13%;top:76px">**bold**</span>
<span class="sticker sticker--fill" style="--c:#d4a72c;--s:40px;--r:-3deg;left:31%;top:8px">```</span>
<span class="sticker wide-only" style="--c:#388bfd;--s:26px;--r:-5deg;left:45%;top:84px">[link](…)</span>
<span class="sticker wide-only" style="--c:#a371f7;--s:28px;--r:6deg;left:62%;top:14px">&gt; quote</span>
<span class="sticker sticker--fill" style="--c:var(--live);--s:30px;--r:-4deg;left:76%;top:80px">- [x]</span>
<span class="sticker sticker--ghost sticker--end" style="--c:var(--proof);--s:46px;--r:8deg;left:86%;top:2px">++</span>
</div>
</div>

<!-- rpp:live -->
**readme++** is a README compiler for GitHub: designed images where they help, real Markdown everywhere people copy, click or search.

**[Install](#install-with-your-agent)** · [Examples](#examples) · [How it works](#how-it-works) · [Write your own](#write-your-own) · [Building blocks](#building-blocks) · [Commands](#commands) · [Limits](#limits) · [Credits](#credits)

## Install with your agent

Paste this into Claude Code, Codex, Cursor or any coding agent:

```text
Give this repo a readme++ README.
Follow INSTALL.md from
github.com/stackwill/readmeplusplus
```

Your agent installs readme++, turns your README into a designed one, checks every rendered image itself, and shows you the result before anything is committed. Prefer doing it by hand? See [Write your own](#write-your-own) and [INSTALL.md](INSTALL.md#by-hand).

## Examples

Four example heroes, each one a single slice of HTML and CSS. The projects are made up; the rendering is real.
<!-- /rpp:live -->

<!-- rpp:slice id="examples" -->
<div class="demos">
<figure class="demo demo--storm"><div><div class="t">storm</div><pre><b>$</b> storm deploy --region all
<b>✓</b> 14 regions in 9.2s</pre></div><figcaption><span>example · CLI tool</span><span>Monaspace Neon</span></figcaption></figure>
<figure class="demo demo--palette"><div class="stripes"><i style="background:#ff5d8f"></i><i style="background:#ffb547"></i><i style="background:#ffe066"></i><i style="background:#5ad19a"></i><i style="background:#4cc9f0"></i><i style="background:#7b61ff"></i></div><div class="t">palette<small>Colour tokens<br>for every theme.</small></div><figcaption><span>example · design system</span></figcaption></figure>
<figure class="demo demo--orbit"><svg width="300" height="300" viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke-width="1.5"><circle cx="150" cy="150" r="60" stroke="#ff7ab6"/><circle cx="150" cy="150" r="100" stroke="#3b5bdb" stroke-dasharray="4 6"/><circle cx="150" cy="150" r="140" stroke="#25306b"/></g><circle cx="150" cy="150" r="22" fill="#ff7ab6"/><circle cx="80" cy="80" r="9" fill="#e6edff"/><circle cx="52" cy="190" r="6" fill="#7aa2ff"/></svg><div class="t">orb<span>it</span></div><figcaption><span>example · space sim</span><span>Hubot Sans 125</span></figcaption></figure>
<figure class="demo demo--grid"><div class="px"><i></i><i class="on"></i><i class="on"></i><i></i><i></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i class="hot"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="hot"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i></i><i class="on"></i><i></i><i></i><i></i><i class="on"></i><i></i><i></i><i class="on"></i><i></i><i></i></div><div class="t">tinygrid</div><figcaption><span>example · game</span><span>Monaspace Radon</span></figcaption></figure>
</div>
<div class="demos__note"><span class="label">every hero here: light + dark, desktop + phone</span><span class="label">no JavaScript on GitHub</span></div>

<!-- rpp:live -->
## How it works

A readme++ README is ordinary GitHub Markdown. Most of it is `<picture>` elements pointing at PNGs, with real Markdown in between. You never write that by hand: you write one source file, `README.source.md`, and the compiler builds the rest.

1. **Cut.** The compiler splits `README.source.md` at every `<!-- rpp:live -->` block. Everything inside a live block is copied into `README.md` untouched. Everything outside becomes a *slice*.
2. **Render.** Each slice is drawn by headless Chromium at 838 px, the exact width of GitHub's README column, and again at 380 px for phones. Both widths come in light and dark, painted on GitHub's own page colours, so there is no box around them.
3. **Stitch.** `README.md` gets one `<picture>` per slice. Its media queries let GitHub pick the right image for the reader's theme and screen width. Each image's `alt` text is the slice's full text.
4. **Check.** File names carry a content hash, so GitHub never serves a stale image after you change something.

This is the source of the README you are reading, block by block:
<!-- /rpp:live -->

<!-- rpp:slice id="anatomy" -->
{{rpp.figure}}

<!-- rpp:live -->
## Write your own

Start from your existing README. Wrap whatever people need to copy, click or search in a live block, and design everything else in HTML:

````md
<!-- rpp:slice id="hero" -->
<h1 class="display">my<span class="pp">tool</span></h1>
<div class="tag"><p>Does one thing, <b>very well</b>.</p></div>

<!-- rpp:live -->
## Install

```bash
bun add mytool
```
<!-- /rpp:live -->
````

You need [Bun](https://bun.sh) 1.1 or newer and git. The install step below also downloads Playwright's Chromium, which draws the slices. Then render from your repository root:

```bash
git clone https://github.com/stackwill/readmeplusplus ~/.readmeplusplus
cd ~/.readmeplusplus && bun install && bunx playwright install chromium && cd -
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
```

Commit `README.source.md`, `README.md` and `assets/readme/` together. To design with a live preview, run `bun run dev` in `~/.readmeplusplus` and paste your source into the editor.

## Building blocks

Slices can hold any HTML and CSS, including their own `<style>` blocks, inline SVG and images next to the source file. These classes come built in:

| Class | What it gives you |
| --- | --- |
| `display` + `pp` | A huge display title in Hubot Sans; `<span class="pp">` puts part of it in pink |
| `tag` | The tagline row under a title. `<b>` is pink, `<i>` is green |
| `stickers` + `sticker` | Loose, rotated glyph stickers; set `--c`, `--s` and `--r` per sticker |
| `demos` + `demo` | A two-column gallery of cards |
| `label`, `note` | Small mono labels, and handwritten-style notes in Monaspace Radon |
| `end` + `end__logo` | A closing logo |

Tokens such as `{{rpp.figure}}` are filled in at export time with facts about the README itself. The figure above is one.

## Commands

Run these inside `~/.readmeplusplus`:

```bash
bun run export <source> <out>  # render slices, write <out>/README.md and <out>/assets/readme/
bun run dev                    # editor with a live preview of slices and live blocks
bun run check                  # type-check
bun run verify:export          # export a fixture; a missing image must fail
```

## Limits

- Text inside a slice is an image. GitHub search and in-page find skip it, so keep anything people will look for in live blocks. Screen readers get each slice's full text from its `alt` attribute.
- Phones and tablets get the 380 px slices. Signed-in users who force a GitHub theme different from their system theme see the system theme on those screens.
- Between 1012 and 1280 px wide, GitHub's column narrows and the 838 px slices scale down a little.
- Every change means a new export and new PNGs in the commit.

## Credits

Set in [Hubot Sans, Mona Sans](https://github.com/github/mona-sans) and [Monaspace](https://github.com/githubnext/monaspace), GitHub's own typefaces, under the SIL Open Font License. Built with [Bun](https://bun.sh), [Playwright](https://playwright.dev) and [markdown-it](https://github.com/markdown-it/markdown-it).
<!-- /rpp:live -->

<!-- rpp:slice id="end" -->
<div class="end">
<p class="end__logo">readme<span>++</span></p>
<div class="end__meta">
<span class="label">{{rpp.slices}} slices · {{rpp.lives}} live blocks</span>
<span class="label">made with readme++</span>
</div>
</div>
