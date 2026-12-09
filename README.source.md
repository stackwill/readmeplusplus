<!-- rpp:slice id="hero" -->
<style>
.slice:has(.mast) { padding: 12px 0 18px; }
.mast { display: grid; grid-template-columns: 1fr 44%; align-items: center; position: relative; isolation: isolate; }
.mast h1 { margin: 0; color: var(--ink); font: 850 90px/.94 "Hubot Sans",sans-serif; font-stretch: 92%; letter-spacing: -.06em; }
.mast h1 span { color: var(--proof); letter-spacing: -.07em; }
.mast p { margin: 13px 0 0 2px; color: var(--muted); font: 540 20px/1.3 "Mona Sans",sans-serif; }
.mast svg { display: block; width: 100%; }
@media (max-width:500px) {
.mast { grid-template-columns: 1fr 36%; }
.mast h1 { font-size: 44px; }
.mast p { font-size: 17px; margin-top: 8px; }
}
</style>
<div class="mast">
<div><h1>readme<span>++</span></h1><p>Designed slices.<br>Copyable Markdown.</p></div>
<svg viewBox="0 0 366 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<path id="cross" d="M-18 -58H18V-18H58V18H18V58H-18V18H-58V-18H-18Z"/>
<pattern id="engrave" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0V7" stroke="var(--ground)" stroke-width="1.7"/></pattern>
<g id="plate"><use href="#cross" stroke="var(--ground)" stroke-width="2.2" stroke-linejoin="round"/></g>
<g id="pile"><use href="#plate" y="40"/><use href="#plate" y="34"/><use href="#plate" y="28"/><use href="#plate" y="22"/><use href="#plate" y="16"/><use href="#plate" y="10"/><use href="#plate" y="4"/><use href="#plate" y="-2"/></g>
</defs>
<g transform="translate(245 147)"><g transform="matrix(1 -.24 .64 .76 0 0)" fill="var(--live)"><use href="#pile"/><use href="#cross" y="-2" fill="url(#engrave)"/></g></g>
<g transform="translate(118 79)"><g transform="matrix(1 -.24 .64 .76 0 0)" fill="var(--proof)"><use href="#pile"/><use href="#cross" y="-2" fill="url(#engrave)"/></g></g>
</svg>
</div>

<!-- rpp:live -->
readme++ turns artwork into images and keeps links and commands as GitHub Markdown.

[Install](#install-with-your-agent) · [Example](#how-it-works) · [Authoring](#write-your-own) · [Commands](#commands)

## Install with your agent

Open your repository in a coding agent and paste this prompt.

```text
Give this repo a readme++
README. Follow INSTALL.md in
stackwill/readmeplusplus
on GitHub.
```

The [agent instructions](INSTALL.md) cover setup, design and a visual check. You review the result before committing. For manual setup, see [Write your own](#write-your-own).

## How it works

Edit `README.source.md`. A slice marker names the artwork that Chromium will render. A live marker tells the compiler to pass the next block through to GitHub. Here’s a working example from this file.

<!-- /rpp:live -->

<!-- rpp:slice id="rosette" -->
<style>
.slice:has(.bench) { padding: 2px 0 0; }
.bench { display:grid; grid-template-columns: .9fr 1.25fr; gap:24px; }
.bench header { color:var(--muted); font:550 14px/1.4 "Monaspace Neon",monospace; margin-bottom:10px; }
.bench .input { display:flex; flex-direction:column; justify-content:center; gap:10px; padding:15px 0 15px 15px; border-left:2px solid var(--line); font:500 14px/1.5 "Monaspace Neon",monospace; }
.input strong,.input b { font-weight:600; }
.input strong { color:var(--proof); }
.input b { color:var(--live); }
.bench .print { background:#f6d9e9; color:#702451; display:flex; position:relative; isolation:isolate; align-items:end; overflow:hidden; min-height:177px; padding:18px; }
.print .name { z-index:1; font:italic 48px/.92 Georgia,serif; letter-spacing:-.07em; }
.print svg { position:absolute; height:96%; right:2%; top:2%; width:auto; }
@media(max-width:500px) {
.bench { grid-template-columns:1fr; gap:15px; }
.bench header { margin-bottom:6px; font-size:14px; }
.bench .input { padding:4px 0 4px 12px; gap:4px; }
.bench .print { min-height:148px; }
}
</style>
<div class="bench">
<div><header>README.source.md</header><div class="input"><div><strong>&lt;!-- rpp:slice id="rosette" --&gt;</strong><br>&lt;svg&gt;…&lt;/svg&gt;</div><div><b>&lt;!-- rpp:live --&gt;</b><br>&#96;&#96;&#96;bash<br>bun run check<br>&#96;&#96;&#96;<br><b>&lt;!-- /rpp:live --&gt;</b></div></div></div>
<div><header>README.md on GitHub</header><div class="print"><span class="name">Rosette</span>
<svg viewBox="-104 -104 208 208" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><g id="strand"><ellipse cx="0" cy="0" rx="33" ry="96" fill="none" stroke="#a22f71" stroke-width="1.25"/><ellipse cx="0" cy="0" rx="29" ry="84" fill="none" stroke="#8a325c" stroke-width=".65"/></g></defs>
<use href="#strand" transform="rotate(0)"/>
<use href="#strand" transform="rotate(6)"/>
<use href="#strand" transform="rotate(12)"/>
<use href="#strand" transform="rotate(18)"/>
<use href="#strand" transform="rotate(24)"/>
<use href="#strand" transform="rotate(30)"/>
<use href="#strand" transform="rotate(36)"/>
<use href="#strand" transform="rotate(42)"/>
<use href="#strand" transform="rotate(48)"/>
<use href="#strand" transform="rotate(54)"/>
<use href="#strand" transform="rotate(60)"/>
<use href="#strand" transform="rotate(66)"/>
<use href="#strand" transform="rotate(72)"/>
<use href="#strand" transform="rotate(78)"/>
<use href="#strand" transform="rotate(84)"/>
<use href="#strand" transform="rotate(90)"/>
<use href="#strand" transform="rotate(96)"/>
<use href="#strand" transform="rotate(102)"/>
<use href="#strand" transform="rotate(108)"/>
<use href="#strand" transform="rotate(114)"/>
<use href="#strand" transform="rotate(120)"/>
<use href="#strand" transform="rotate(126)"/>
<use href="#strand" transform="rotate(132)"/>
<use href="#strand" transform="rotate(138)"/>
<use href="#strand" transform="rotate(144)"/>
<use href="#strand" transform="rotate(150)"/>
<use href="#strand" transform="rotate(156)"/>
<use href="#strand" transform="rotate(162)"/>
<use href="#strand" transform="rotate(168)"/>
<use href="#strand" transform="rotate(174)"/>
<circle r="25" fill="#154c36"/><g fill="none" stroke="#cdeaba" stroke-width=".85"><circle r="21"/><circle r="16"/><circle r="11"/><circle r="6"/></g>
</svg>
</div></div>
</div>

<!-- rpp:live -->
```bash
bun run check
```

The rosette is a PNG. The command beneath it is live Markdown with GitHub’s copy button. Each slice exports in light and dark at desktop and phone widths. The generated `<picture>` lets the browser select the image. [Explore the source for this example](README.source.md).

## Write your own

Install [Bun](https://bun.sh) 1.1 or newer and Git. Clone the compiler once and install its renderer.

```bash
org=https://github.com/stackwill
git clone "$org/readmeplusplus" \
  ~/.readmeplusplus
(
  cd ~/.readmeplusplus || exit
  bun install &&
  bunx playwright install \
      chromium
)
```

In your repository, start `README.source.md` with a copy of your existing README. Give each designed section a slice marker on its own line. Open and close each live block on separate lines, as in this minimal source.

````md
<!-- rpp:slice id="hero" -->
<h1 class="display">
  Rosette
</h1>

<!-- rpp:live -->
## Preview

```bash
bun run dev
```
<!-- /rpp:live -->
````

Export from your repository root. Open the light and dark PNGs in `assets/readme/`, including the `.narrow` versions. Commit that directory, `README.source.md` and the generated `README.md` together.

```bash
bun run --cwd ~/.readmeplusplus \
  export "$PWD/README.source.md" \
  "$PWD"
```

## Building blocks

Slices support local images, inline SVG and their own `<style>` blocks. The masthead uses the theme colours `var(--proof)` for pink and `var(--live)` for green. These built-in classes work without custom CSS.

| Class | Use |
| --- | --- |
| `display`, `pp` | Set a large title and colour a span pink. |
| `tag` | Set a caption with pink and green emphasis. |
| `stickers`, `sticker` | Arrange glyphs with custom colour, size and rotation. |
| `demos`, `demo` | Lay out a gallery that stacks on phones. |
| `label`, `note` | Add a mono label or handwritten-style annotation. |
| `end`, `end__logo` | Set a closing wordmark. |

For a diagram of your source file’s slices and live blocks, put `{{rpp.figure}}` in a slice. See the [design guide](INSTALL.md#4-design-it) for marker and class examples.

## Commands

Run these from the compiler checkout. Replace `<source>` with your source file and `<out>` with the destination repository.

| Command | Result |
| --- | --- |
| `bun run export <source> <out>` | Write the README and its slice images. |
| `bun run dev` | Open the editor, then paste your source for a live preview. |
| `bun run check` | Type-check the project. |
| `bun run verify:export` | Export a fixture and check that a missing image fails. |

## Limits

- Slice text is baked into PNGs. The compiler includes the text in each image’s alt attribute. Keep searchable terms, links and copyable examples in live blocks.
- Desktop slices render at 838 px and scale with GitHub’s column. At viewport widths up to 1011 px the browser selects a 380 px slice. Its colour scheme follows the system preference, which can differ from a reader’s GitHub theme.
- Re-export after editing the source. Changed images get new content-hashed filenames.

## Credits

The renderer uses [Bun](https://bun.sh), [Playwright](https://playwright.dev) and [markdown-it](https://github.com/markdown-it/markdown-it). The built-in styles use GitHub’s [Mona Sans and Hubot Sans](https://github.com/github/mona-sans) and [Monaspace](https://github.com/githubnext/monaspace), licensed under the SIL Open Font License.
<!-- /rpp:live -->
