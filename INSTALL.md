# Installing readme++ (for coding agents)

**First, before anything else, say exactly this to the user: `Beginning, sir!`** It tells them
you loaded these instructions (the current version, from `main`).

You are an AI coding agent. The user wants this repository's README redesigned with readme++:
nearly all of it drawn as designed image slices in GitHub's own text style, with real Markdown
only for code people copy and links people click. The result should look like the project's own custom GitHub README.

If there is a `README.md` and no `README.backup.md` yet, copy it to `README.backup.md` before
anything else.

Follow the steps in order. Don't skip the checks in steps 6 to 8: they are how you see what a
visitor will see. Ask the user nothing unless a step says to.

**Files you will use** (all in `~/.readmeplusplus/` after step 2):

| File | Read it |
| --- | --- |
| `agent/PLAYBOOK.md` | before you design (step 4) |
| `agent/RECIPES.md` | while you build: tested patterns |
| `agent/starter.source.md` | a working source file to start from |
| `agent/CRITIC.md` | when you judge your work (step 8) |
| `README.source.md` | a full example (readme++'s own README). Learn from it; don't copy its look |

## 1. Check the tools

`git` and [Bun](https://bun.sh) 1.1 or newer must be on the PATH. If Bun is missing, ask the
user before installing it (`curl -fsSL https://bun.sh/install | bash`).

## 2. Install readme++

Keep one copy in the user's home folder, and reuse it if it's already there:

```bash
if [ -d ~/.readmeplusplus/.git ]; then git -C ~/.readmeplusplus pull --ff-only; else git clone --depth 1 https://github.com/stackwill/readmeplusplus ~/.readmeplusplus; fi
cd ~/.readmeplusplus && bun install && bunx playwright install chromium
```

## 3. Set up the work folder

In the root of the user's repository:

```bash
mkdir -p .readmeplusplus
grep -qx '.readmeplusplus/' .git/info/exclude 2>/dev/null || echo '.readmeplusplus/' >> .git/info/exclude
[ -f README.md ] && [ ! -f .readmeplusplus/README.before.md ] && cp README.md .readmeplusplus/README.before.md
```

`.readmeplusplus/` holds your notes and reviews; it's kept out of git. `README.before.md` is
the original README, used in step 7 to check that nothing was lost.

- If `README.source.md` already exists, it's the source of truth: edit it.
- Otherwise you'll create it in step 5. Never delete the user's content: every link, command,
  badge and fact in the old README must still be in the new one.
- If there's no README at all, write one from the code, and invent nothing.

## 4. Design

Read `agent/PLAYBOOK.md` and work through its steps 1 to 3. Write the answers to
`.readmeplusplus/design.md`: what the project is, the motif from its world, the colours and
type, and the section plan (which parts are slices and which are live).

## 5. Build `README.source.md`

The source is Markdown plus HTML in two kinds of block, plus one shared style block:

```md
<!-- rpp:style -->
<style>
/* CSS shared by every slice: this README's own layouts */
</style>
<!-- /rpp:style -->

<!-- rpp:slice id="hero" -->
...HTML and Markdown, rendered to an image...

<!-- rpp:live -->
...Markdown that GitHub renders itself...
<!-- /rpp:live -->
```

- Slice ids are lowercase words (`hero`, `features`); they become file names. Add
  `anchor="name"` to make a slice a link target: `<!-- rpp:slice id="features" anchor="features" -->`.
- Each slice is drawn at GitHub's README width (838 px) and at 380 px for phones, on GitHub's
  page colour, in light and dark. Never paint a background or frame around a whole slice.
- In the style block, `[data-theme="dark"]` and `[data-theme="light"]` target one theme, and
  `@media (max-width: 500px)` targets the phone images.
- Image paths in slices resolve next to `README.source.md`.
- `animate="4s"` on a slice marker (`<!-- rpp:slice id="hero" animate="4s" -->`) turns its
  CSS animations into a looping animated WebP; people who turn motion off get the still first frame. It
  needs `ffmpeg`. Use it on one slice at most: see RECIPES.md, "Motion".
- `<!-- rpp:include "art/logo.svg" -->` inside a slice pastes that file in at render time,
  so big inline SVG artwork can live in its own file.

**Built in** (everything else is yours to design, so each README gets its own look):

| Class | What it is |
| --- | --- |
| `display` + `pp` | Big display title in Hubot Sans; `<span class="pp">` colours part of it |
| `blob` | Soft shapes that merge, for colour behind anything: `<div class="blob"><i class="w1" style="--x:40%;--y:50%;--r:120px"></i>…</div>` (`w1` to `w4` are blob colours, `w5` the accent; or set `--c` on an `<i>`) |
| `mark` | A highlighter swash behind words (`--c` sets its colour) |
| `chip`, `chip--brand` | Inline tag (set `--c`); a brand chip takes an inline SVG logo, `--c` and text colour `--f` |
| `h2.gh` | GitHub's own `h2`, with a colour rule. Plain Markdown in a slice matches GitHub's README text |
| `label`, `note` | Small mono label; handwritten-style margin note |

Theme colours are CSS variables (`--ink`, `--text`, `--muted`, `--line`, `--line-strong`,
`--ground`, `--subtle`, `--proof`, `--live`, `--w1` to `--w4`), and so are the fonts
(`--font-text`, `--font-display`, `--font-mono`, `--font-note`).

**If you're unsure, start from the starter:** copy `~/.readmeplusplus/agent/starter.source.md`
to `README.source.md`, replace every `[[...]]` with the project's real content, move the rest
of the old README into live blocks, then make each `TAILOR:` decision from your design notes.
Patterns for other heroes, screenshots, features and diagrams are in `agent/RECIPES.md`.

## 6. Render

From the user's repository root:

```bash
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
```

This writes `README.md` and `assets/readme/` (lossless WebP; it needs `cwebp` or `ffmpeg`, else
it falls back to PNG), then prints **Checks**: text that runs off
a slice, is clipped, or is too small to read on GitHub; links or code inside slices; slices
that are too tall. Fix every check and render again until it says `Checks: none to fix`.

Options, as flags after the paths or as `RPP_*` environment variables:

| Flag | Default | What it does |
|---|---|---|
| `--format webp\|png` | `webp` | still images |
| `--quality lossless\|1-100` | `lossless` | lossy WebP is smaller but softens text |
| `--effort 0-9` | `6` | WebP compression effort; `9` is about 10% smaller and much slower |
| `--narrow-scale <n>` | `2.5` | phone image density; `2` makes phone pages lighter still |
| `--wide-scale <n>` | `2` | desktop image density |
| `--animation webp\|gif` | `webp` | animated slices |

## 7. Review

```bash
bun run --cwd ~/.readmeplusplus review "$PWD"
```

This draws `README.md` in a GitHub-like page at desktop and phone sizes, in light and dark,
and writes screenshots and `report.md` to `.readmeplusplus/review/`. The report checks that
every link and command from the old README is still there and clickable or copyable. Fix
every **FAIL**, and every **WARN** that's real.

Then open the screenshots and look at them: the first screens, then the whole pages, then the
phone parts. If you can't view images, rely on the checks, stay close to the starter and
recipes, and tell the user in step 9 that you couldn't look.

## 8. Judge, then fix

Score the review with `agent/CRITIC.md`:

- **If you can start a subagent**, start a fresh one for each pass. Give it only the brief from
  CRITIC.md with the paths filled in (`<REVIEW_DIR>` is `.readmeplusplus/review`,
  `<RUBRIC_PATH>` is `~/.readmeplusplus/agent/CRITIC.md`). Don't give it the source, your
  notes or your opinion.
- **If you can't**, score it yourself from the screenshots under the same rubric, and write
  the scores down before rereading `design.md`.

Append the scores and fixes to `.readmeplusplus/design.md`. Fix the top three, then repeat
steps 6 to 8. Stop at the bar in CRITIC.md (overall 7.5 or more, no category under 7, no FAIL),
or after four passes.

## 9. Hand over

Do not commit. Tell the user:

- what the design idea is, in one line, and the critic's last scores;
- which parts are slices and which stay live Markdown;
- if you added the readme++ credit line (PLAYBOOK, "Credit"), say so: they can remove it;
- that `README.source.md` is now the file to edit, with the render command from step 6;
- the screenshots to look at: `.readmeplusplus/review/desktop-dark-1-first-screen.png` and
  `phone-light-1-first-screen.png`;
- that they should commit `README.source.md`, `README.md` and `assets/readme/` together once
  they're happy, and that `README.backup.md` (if you made one) is the old README, safe to
  delete then.

---

## By hand

```bash
git clone https://github.com/stackwill/readmeplusplus ~/.readmeplusplus
cd ~/.readmeplusplus && bun install && bunx playwright install chromium

# in your repository
cp ~/.readmeplusplus/agent/starter.source.md README.source.md   # then fill it in
bun run --cwd ~/.readmeplusplus export "$PWD/README.source.md" "$PWD"
bun run --cwd ~/.readmeplusplus review "$PWD"                   # screenshots and checks
```

To get a live preview while you design, run `bun run dev` in `~/.readmeplusplus` and paste your
source into the editor.
