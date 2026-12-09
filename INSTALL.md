# Installing readme++ (for coding agents)

You are an AI coding agent. The user wants this repository's README turned into a readme++ README: designed image slices for the parts that need design, and real Markdown for everything people copy, click or link to. Follow these steps in order. Ask the user nothing unless a step says to.

## 1. Check the tools

- `git` and [Bun](https://bun.sh) 1.1 or newer must be on the PATH. If Bun is missing, ask the user before installing it (`curl -fsSL https://bun.sh/install | bash`).

## 2. Install readme++

Keep one copy in the user's home folder, and reuse it if it already exists:

```bash
if [ -d ~/.readmeplusplus/.git ]; then git -C ~/.readmeplusplus pull --ff-only; else git clone --depth 1 https://github.com/stackwill/readmeplusplus ~/.readmeplusplus; fi
cd ~/.readmeplusplus && bun install && bunx playwright install chromium
```

## 3. Create the source file

Work in the root of the user's repository.

- If `README.source.md` already exists, edit that file. It is the source of truth.
- Otherwise, copy `README.md` to `README.source.md`. Never delete the user's content. Every link, command, badge and fact in the old README must still be reachable in the new one, either in a slice or in a live block.

## 4. Design it

`README.source.md` is Markdown plus HTML. It is made of two kinds of block:

```md
<!-- rpp:slice id="hero" -->
...HTML and Markdown, rendered to an image...

<!-- rpp:live -->
...Markdown that GitHub renders itself...
<!-- /rpp:live -->
```

**Make these live:** install and usage commands (fenced code blocks get GitHub's copy button), links, tables of options, API reference, license, and anything someone would search for or copy.

**Make these slices:** the title and hero, the one-line pitch, feature overviews, diagrams, numbers and any visual moment.

Rules for a good result:

- Little text, strong design. One hero, then the install command as a live block straight after it.
- Each slice is drawn at GitHub's README width (838 px) and at 380 px for phones, on GitHub's exact page colours, in light and dark. Never paint a background or a frame around a slice.
- Slice ids are lowercase words (`hero`, `features`). They become file names.
- Long reference material can go in live `<details>` blocks.
- Do not invent facts, numbers, users or awards.

Built-in classes you can use inside slices (see `~/.readmeplusplus/src/lib/render-document.ts`, and this repository's own `README.source.md` for a full example):

| Built in | What it is |
| --- | --- |
| `display` + `pp` | Big display title in Hubot Sans; `<span class="pp">` colours part of it |
| `blob` | Soft shapes that merge, for colour behind anything: `<div class="blob"><i class="w1" style="--x:40%;--y:50%;--r:120px"></i>…</div>` (`w1` to `w4` are blob colours, `w5` the accent) |
| `mark` | A highlighter swash behind words |
| `chip`, `chip--brand` | Inline tag (set `--c`); a brand chip takes an inline SVG logo, `--c` and text colour `--f` |
| `h2.gh` | GitHub's own `h2`, with a colour rule. Plain Markdown in a slice matches GitHub's README text |
| `label`, `note` | Small mono label; handwritten-style margin note |

Everything else is yours to design, so each README gets its own look. Put CSS shared by every slice in one block, anywhere in the source:

```html
<!-- rpp:style -->
<style>
.hero { height: 280px; }
[data-theme="dark"] .hero { /* dark-only tweaks */ }
@media (max-width: 500px) { /* the 380 px phone slices */ }
</style>
<!-- /rpp:style -->
```

Theme colours are CSS variables (`--ink`, `--text`, `--muted`, `--line`, `--ground`, `--subtle`, `--proof`, `--live`, `--w1` to `--w4`), and so are the fonts (`--font-text`, `--font-display`, `--font-mono`, `--font-note`). Don't copy readme++'s own README layouts: design one that fits the project.

Below the visual top, write a normal, complete README in live blocks: install, usage, configuration, limits and credits. Keep the images for the hero and for moments that explain or show something.

A slice may also contain its own `<style>` block, inline SVG and images. Image paths are resolved next to `README.source.md`.

## 5. Render

From the user's repository root:

```bash
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
```

This writes `README.md` and `assets/readme/*.png`. Old slice images in `assets/readme/` are replaced.

## 6. Check your work

Open the rendered PNGs in `assets/readme/` and look at them: `<id>.dark.<hash>.png`, `<id>.light.<hash>.png` and the `.narrow` versions for phones. Fix anything clipped, crowded, overflowing or hard to read, then render again. Repeat until every slice looks deliberate in both themes and at both widths.

## 7. Hand over

Do not commit. Tell the user:

- which parts are slices and which stay live Markdown,
- that `README.source.md` is now the file to edit, and the render command from step 5,
- that they should commit `README.source.md`, `README.md` and `assets/readme/` together once they are happy.

---

## By hand

```bash
git clone https://github.com/stackwill/readmeplusplus ~/.readmeplusplus
cd ~/.readmeplusplus && bun install && bunx playwright install chromium

# in your repository
cp README.md README.source.md        # then add rpp:slice and rpp:live blocks
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
```

To get a live preview while you design, run `bun run dev` in `~/.readmeplusplus` and paste your source into the editor.
