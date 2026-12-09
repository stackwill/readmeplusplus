<!-- rpp:slice id="hero" -->
<style>
.slice:has(.mast) { padding: 12px 0 18px; }
.mast { display: grid; grid-template-columns: 1fr 44%; align-items: center; position: relative; isolation: isolate; }
.mast h1 { margin: 0; color: var(--ink); font: 850 90px/.94 "Hubot Sans",sans-serif; font-stretch: 92%; letter-spacing: -.072em; }
.mast h1 span { color: var(--proof); letter-spacing: -.11em; }
.mast p { margin: 13px 0 0 2px; color: var(--muted); font: 540 20px/1.3 "Mona Sans",sans-serif; }
.mast svg { display: block; width: 100%; }
@media (max-width:500px) {
.mast { grid-template-columns: 1fr 39%; }
.mast h1 { font-size: 44px; }
.mast p { font-size: 14px; margin-top: 8px; }
}
</style>
<div class="mast">
<div><h1>readme<span>++</span></h1><p>A README compiler for GitHub</p></div>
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
[Install](#install-with-your-agent) · [How it works](#how-it-works) · [Write your own](#write-your-own) · [Commands](#commands)

## Install with your agent

Paste this into your coding agent from the repository you want to redesign.

```text
Give this repo a readme++
README. Follow INSTALL.md in
stackwill/readmeplusplus
on GitHub.
```

The [agent instructions](INSTALL.md) cover setup, design and a visual check. You review the result before committing. For manual setup, see [Write your own](#write-your-own).

## How it works

Edit `README.source.md`. The compiler turns it into a GitHub README with two kinds of content.

- **Slices become images.** Write HTML, CSS or Markdown for a visual you want to design. Chromium renders each slice in light and dark at desktop and phone widths. The compiler writes a `<picture>` into `README.md` so the browser can select a PNG.
- **Live blocks stay Markdown.** Wrap commands, links and reference material in live markers. GitHub renders those blocks itself, including heading anchors and copy buttons.

The masthead above is a slice. The installation prompt is live. [See them side by side in the source](README.source.md).

## Write your own

Install [Bun](https://bun.sh) 1.1 or newer and Git. Clone the compiler once and install its renderer.

```bash
git clone https://github.com/stackwill/readmeplusplus ~/.readmeplusplus
(cd ~/.readmeplusplus && bun install && bunx playwright install chromium)
```

In your repository, start `README.source.md` with a copy of your existing README. Give each designed section a slice marker on its own line. Open and close each live block on separate lines, as in this minimal source.

````md
<!-- rpp:slice id="hero" -->
<h1 class="display">readme<span class="pp">++</span></h1>

<!-- rpp:live -->
## Preview

```bash
bun run dev
```
<!-- /rpp:live -->
````

Export from your repository root. Open the light and dark PNGs in `assets/readme/`, including the `.narrow` versions. Commit that directory, `README.source.md` and the generated `README.md` together.

```bash
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
```

## Building blocks

Slices support local images, inline SVG and their own `<style>` blocks. The masthead uses the theme colours `var(--proof)` for pink and `var(--live)` for green. These built-in classes work without custom CSS.

| Class | Use |
| --- | --- |
| `display`, `pp` | Set a large title and colour a span pink. |
| `tag` | Set a caption with pink bold text and green italics styling. |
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
