# readme++ design playbook

How to design a README that looks made for its project. INSTALL.md tells you when to read
this (step 4). Work through it in order and write each decision down: later passes and other
agents read your notes, not your memory.

## What good looks like

A readme++ README reads like a normal GitHub README that someone took care over:

- **It's unmistakable.** The first screen must look obviously different from a plain
  Markdown README at a glance, even shrunk to a thumbnail. If someone scrolling past
  wouldn't notice anything special, it has failed, however tidy it is. Being GitHub-native
  is about the seams (text sizes and colours where slices meet Markdown), not about holding
  back the design.
- **It looks like GitHub.** Slices sit on GitHub's own page colour, with no frame or
  background box. Headings use `h2.gh` and text uses GitHub's sizes, so where a slice meets
  live Markdown there's no visible seam. The design shows in what GitHub can't do: colour,
  display type, art behind or beside the text, diagrams.
- **It belongs to its project.** The look comes from the project's own world. A weather CLI
  gets lightning, a database gets rows and columns, a music library gets a waveform. Swap the
  name and the README should stop making sense.
- **It works.** Every command can be copied and every link clicked. On a
  phone it's readable without zooming, in light and in dark.
- **It's designed all the way down.** Nearly all text is in slices, so every section can
  carry a touch of colour; only code and links stay live. Still calm: one big moment (the hero),
  then sections that take turns: a slice, then live
  code or links, then a slice. Space between things. Not every section needs art.

Bad signs: a slice that looks like a web page or a slide pasted in; the same card grid three
times; decoration with no meaning (random gradients, emoji, sparkles); text in images that
people will want to copy; anything invented (users, stars, benchmarks, quotes); and above
all, **fake UI**: mock terminals, editor windows, browser frames, app screens or code panes
built out of boxes. They always look cheap next to the real thing. If the project has a UI,
use its real screenshot (RECIPES: "The project's own screenshot, framed"); otherwise use
type, drawn shapes and diagrams.

## Step 1. Read the project

Before designing, read the README, the package manifest, the main source folder names and any
docs or screenshots. Answer in `.readmeplusplus/design.md`:

```md
## Project
What it is (one sentence, plain words):
Who uses it:
The one thing they should get from the first screen:
What they do next (usually: install, then one usage example):
Real assets: logo? screenshots? a demo GIF? brand colours? (paths)
```

If the project has a logo or brand colours, use them. They beat anything you invent.

## Step 2. Find its world

List three things from the project's own world that could become the visual idea. Look at:

- **What it makes or handles**: files, requests, pixels, rows, sounds, packets, maps.
- **What it's named after**: "storm", "orbit", "grid", "forge" all suggest a picture.
- **The metaphor it uses**: pipes, layers, gardens, engines, queues.
- **What using it looks like**: a terminal, an editor pane, a dashboard, a diff.

Pick one and write it down, with why:

```md
## Idea
Motif: lightning across a terminal (it's called "storm" and deploys in bursts)
Why it fits: name + what it does
Colours (from the motif): accent #f5c400 (bolt), support #3d8bfd (sky), #8b949e (rain)
Type: wordmark in var(--font-mono): it's a CLI
Hero art: a bolt and diagonal rain behind the wordmark; a real command line under it
```

**Worked examples** (the method, not designs to copy):

| Project | Weak (fails the swap test) | Strong (from its world) |
| --- | --- | --- |
| A nano-style terminal editor | Big wordmark, a `$ name` label, three feature columns; or a fake terminal window beside the name | Its shortcut keys as the motif, typographically: a row of keycaps (`^X` `^O` `^W`) set under the wordmark like nano's bottom bar, in the accent colour. Features labelled by the key that triggers them |
| A Markdown-to-PDF converter | A gradient blob behind the name | A page of Markdown turning into a typeset page, side by side, with the name set in the output's own font |
| A rate limiter | Three cards: Fast, Simple, Reliable | A row of requests as dots, the over-limit ones turned away in the accent colour; the diagram explains the project at a glance |
| A plant-watering bot | A generic robot icon | Soil moisture as a gauge, the name on a seed packet |

**The flourish.** Add exactly one controlled flourish that plain Markdown could never draw, so a
visitor can tell at a glance this README is more than Markdown. Examples: one word of the
pitch in a hand-drawn highlighter `mark`; the heading rule bending into the motif (a lightning
tick, a keycap, a wave); the wordmark's last letter in the accent with a small drawn detail;
a single motif drawing that crosses from one section into the next. Controlled means: one
place, small, from the motif, not repeated everywhere, and never covering text.

**The hero must be bold.** At least one of these, done big:
- colour that fills a real area: a coloured field, a band or a large shape behind or beside
  the wordmark (around a third of the hero, not a thin line);
- a drawing from the motif, large enough to read across the room;
- type composed as a picture: the wordmark huge and cropped, overlapped by art, set on a
  colour, or built from the motif.

**The Markdown look-alike test.** Anything in a slice that Markdown could have drawn doesn't
count as design: a grey box of monospaced text (it reads as a code block), plain text in a
panel, a list, a table, a horizontal rule, coloured text alone. Use it as content if you need
it, but it can't be the hero's visual.

A big wordmark alone is not a design. Every hero needs one picture that could only belong to
this project. Existing media (a demo GIF, a video, a screenshot) is great content, but it
stays as it is and doesn't count as the design.

**The swap test:** could this motif go on a different project's README unchanged? If yes,
pick again. "Blobs" or "a gradient" fail; "a bolt striking a terminal prompt" passes for a
deploy tool called storm.

**Colours.** One accent and at most two supporting colours, taken from the motif. Each must
read on white (#ffffff) and on GitHub dark (#0d1117): avoid near-white and near-black. Set
them as `--a`, `--b`, `--c` in your `rpp:style` block. The built-in theme variables (`--ink`,
`--text`, `--muted`, `--line`, `--ground`, `--subtle`) switch with the theme on their own.
Use them for everything that isn't an accent.

**Type.** Four families are built in: `--font-display` (Hubot Sans, wide and bold),
`--font-text` (GitHub-like sans), `--font-mono` (Monaspace Neon), `--font-note` (Monaspace
Radon, handwritten feel). The wordmark is where type has character; body text stays
`--font-text` at GitHub sizes.

## The craft moves

These are what make readme++'s own README look the way it does. They work for any project;
the motif and colours change, the moves don't. Use all of them.

1. **One idea, from one place.** Pick the motif and let it decide everything else: the
   colours come from it, the art draws it, the flourish echoes it. readme++'s own came from a
   lava lamp: soft merging shapes in four warm colours, and one loud orange for the "++".
2. **A small colour system with roles.** Three or four soft supporting colours and one loud
   accent. The accent goes on one or two things only (part of the wordmark, the key word).
   The supporting colours do the quiet work everywhere else.
3. **Carry the colours through every section.** The same colours come back in the heading
   rules, step numbers, bullets, highlights, icons and diagram boxes. This is what makes a
   README feel designed all the way down without any section being loud.
4. **Contrast in type.** The wordmark is huge, heavy and tightly spaced (weight 800 to 900,
   letter-spacing around -0.05em); everything else is GitHub's own calm body text. Big against
   small is what gives the hero its punch; two medium sizes give it none.
5. **Layer things.** Text sits over colour; art sits behind and beside text; shapes overlap.
   Flat side-by-side boxes look like a form. Give exactly one object a slight tilt (2 to 4
   degrees) and a soft shadow, and the hero comes alive.
6. **Stylised, not fake.** An object in the art (a card, a page, a phone) is drawn as a
   shape with bars for text, like an illustration, never as a realistic fake app with made-up
   text. Real content (commands, logos, screenshots) is always real.
7. **Real details.** Real logos in brand colours (Simple Icons has SVGs), real commands, real
   file names. One true detail beats any amount of decoration.
8. **Rhythm and space.** A slice, then the code or links for it, then the next slice.
   Generous space above each heading. One big moment (the hero), then steady sections, then a
   small sign-off at the end that echoes the hero.
9. **Design the phone too.** Stack text over art, enlarge the small text, and give every
   positioned element its own phone position. A squished desktop layout always shows.
10. **Judge it like a stranger, several times.** The first version is never the good one.
    readme++'s README took four critic passes; most of the quality came from fixing the top
    three problems each time.

## Step 3. Plan the sections

Map every part of the old README to a section, and decide slice or live for each. Write it
down:

```md
## Plan
| Section | Slice or live | Why |
| hero | slice | wordmark, pitch, motif art |
| nav | live | links |
| install heading + note | slice | h2.gh with its rule, one line of prose |
| install command | live | code to copy |
| features | slice | heading + 4 short points with drawn icons |
| usage heading + prose | slice | h2.gh, GitHub-style text |
| usage code | live | code to copy |
| options | slice | the table, drawn in GitHub's style with accents |
| license heading | slice | h2.gh |
| license link | live | a link to click |
| footer | slice | small wordmark |
```

Rules:

- **By default, almost everything is a slice.** Headings, prose, lists, feature overviews,
  option tables, diagrams, notes and the footer are all drawn in slices, set in GitHub's own
  text style so they read as one page. That's what lets every section have a touch of design.
- **Live is only for what must work as text:** code blocks people copy, links people click
  (the nav, the license link, docs links, badges), and anything very long that people search
  with Ctrl+F (a full API reference, a changelog).
- **Every section starts with `<h2 class="gh">`** in a slice: GitHub's own heading with a
  coloured rule under it, in your project colours. Set the rule colours in your style block:
  `.slice h2.gh::before { background: linear-gradient(90deg, var(--a), var(--b)); }` and
  `.slice h2.gh::after { background: linear-gradient(90deg, var(--a), var(--b) 20%, var(--rule) 50%); }`.
- A section usually goes: slice (heading, prose, design), then live (the code or links for
  it), then the next section's slice.
- Commands mentioned in a slice for show (in the hero, say) must also be in a live block.
- Add a live nav line after the hero when the README has four or more sections, and give
  each slice it points to an `anchor` (`<!-- rpp:slice id="usage" anchor="usage" -->`).
- Keep every fact, link and command from the old README. If something doesn't fit the new
  shape, it goes in a live block near the end; it never disappears.
- Never invent facts, numbers, users, logos, quotes or awards.

## Step 4. Build

Start from `agent/starter.source.md` (copy it to the user's `README.source.md`, then move
their content in) or from your own structure. RECIPES.md has tested patterns for heroes,
features, diagrams, screenshots and footers.

Work in this order:

1. The `rpp:style` block with your colours.
2. The hero, until it's right. It's most of the first impression.
3. The live blocks with all the real content.
4. The other slices.
5. The phone rules (`@media (max-width: 500px)`) for every slice.

Measurements that hold:

| Thing | Desktop slice (838 px) | Phone slice (380 px) |
| --- | --- | --- |
| Body text | 16 px | 18.75 px (shows as 16) |
| Small text, captions | 14 px, never under 12 | 15 to 16 px |
| `h2` | built in (`h2.gh`) | built in |
| Hero wordmark | 72 to 110 px | 15vw to 19vw |
| Hero height | 240 to 320 px | auto, art stacked below the text |
| Any slice | under about 600 px tall | under about 1200 px |

On a phone, stack things: text on top, art under it, grids down to one or two columns.
Everything you position with `position: absolute` needs its own phone position.

## Step 5. Look, judge, fix

See INSTALL.md steps 6 to 8: export, read the checks, run the review, get a critic's score,
fix the top problems, repeat. Each pass, write what changed and why in `design.md`.

## Credit

If the old README already has a credits, acknowledgements or thanks section, add one line to
its live block: `README designed with [readme++](https://github.com/stackwill/readmeplusplus).`
Don't add a section, badge or banner for it if there isn't one, and tell the user you added
the line so they can remove it.

## Writing

- Plain words. Say what the project does, for whom. "Deploys to every region at once" beats
  "a seamless, powerful deployment experience".
- Short: a hero pitch under ten words, feature lines under fifteen.
- No filler words (seamless, powerful, blazing, elevate, unleash, cutting-edge) and no emoji
  as decoration.
- Sentence case for headings.
- Text in slices also becomes the image's alt text, so write it to make sense read aloud.
