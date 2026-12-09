# readme++ recipes

Patterns that render cleanly at both widths and in both themes. Change the colours, the art
and the words to fit the project: these are starting points, not finished designs. CSS goes
in your `<!-- rpp:style -->` block; HTML goes in a slice. `--a`, `--b`, `--c` are your
project colours (see PLAYBOOK step 2).

Two rules that save most bugs:

- Lists inside slices pick up GitHub's list padding. Write list selectors as `.slice .name`
  so yours win.
- Anything with `position: absolute` needs a phone position in `@media (max-width: 500px)`.

## Heroes

### Wordmark and art (the starter's hero)

See `agent/starter.source.md`. The text sits left, the art right; on phones the art moves
under the text. Replace the placeholder blobs in `.hero__art` with art from the project's
world.

### Wordmark over a scene

The art fills the slice and the text sits on it, like a game or a space banner. Give the
panel its own colours; they don't change with the theme.

```html
<div class="scene">
<svg class="scene__art" viewBox="0 0 838 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><!-- stars, hills, a planet --></svg>
<div class="scene__text"><h1>[[name]]</h1><p>[[pitch]]</p></div>
</div>
```

```css
.scene { position: relative; height: 260px; overflow: hidden; border-radius: 16px; background: linear-gradient(160deg, #1b2a6b, #070c24); }
.scene__art { position: absolute; inset: 0; width: 100%; height: 100%; }
.scene__text { position: absolute; left: 32px; bottom: 28px; }
.scene h1 { margin: 0; color: #f3f5ff; font: 900 100px/.86 var(--font-display); letter-spacing: -.05em; }
.scene p { margin: 12px 0 0; color: #c3cbf5; font: 500 20px/1.3 var(--font-text); }
@media (max-width: 500px) { .scene { height: 300px; } .scene__text { left: 20px; bottom: 20px; } .scene h1 { font-size: 72px; } .scene p { font-size: 19px; } }
```

### Mono wordmark (CLIs)

A mono wordmark with a block cursor, and one real command under it. Just type: no window,
no title bar, no fake prompt history.

```html
<div class="term-hero"><h1>[[name]]</h1><p>[[pitch]]</p><div class="cmd"><b>$</b> [[a real command]]</div></div>
```

```css
.term-hero h1 { margin: 0; color: var(--ink); font: 800 112px/.85 var(--font-mono); letter-spacing: -.07em; }
.term-hero h1::after { content: ""; display: inline-block; width: .42em; height: .7em; margin-left: .06em; background: var(--a); vertical-align: -.02em; }
.term-hero p { margin: 20px 0 0; color: var(--ink); font: 500 21px/1.3 var(--font-text); }
.term-hero .cmd { margin-top: 12px; color: var(--muted); font: 500 14px/1.6 var(--font-mono); }
.term-hero .cmd b { color: var(--a); }
@media (max-width: 500px) { .term-hero h1 { font-size: 19vw; } .term-hero .cmd { font-size: 15px; } }
```

The command in the hero is decoration; repeat it in a live block so it can be copied.

### The project's own screenshot, framed

If the project has a UI, its real screenshot is the best art there is. Put the PNG in the
repository (for example `docs/screenshot.png`; paths resolve next to `README.source.md`).

```html
<div class="shot"><div class="shot__bar"><i></i><i></i><i></i></div><img src="docs/screenshot.png" alt=""></div>
```

```css
/* The margin leaves room for the tilt and the shadow: a slice clips whatever sticks out. */
.shot { margin: 14px 20px 26px; overflow: hidden; border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 24px 48px -24px rgba(0,0,0,.5); rotate: -1deg; }
.shot__bar { display: flex; gap: 6px; padding: 10px 12px; background: var(--subtle); border-bottom: 1px solid var(--line); }
.shot__bar i { width: 10px; height: 10px; border-radius: 50%; background: var(--line-strong); }
.shot img { display: block; width: 100%; }
```

Never build a fake screenshot, terminal or window out of boxes. No screenshot? Use type and a drawing instead.

## Colour behind text

Built in: `mark` (a highlighter swash, `--c` sets its colour) and `blob` (soft shapes that
merge). Use them sparingly: one or two places, not every section.

```html
<div class="glow">
<p>Ships <mark style="--c:var(--b)">without a build step</mark>.</p>
<div class="blob" aria-hidden="true"><i class="w1" style="--x:30%;--y:50%;--r:110px"></i><i style="--c:var(--a);--x:52%;--y:42%;--r:80px"></i></div>
</div>
```

```css
/* A blob fills its nearest positioned parent. Give that parent a size, and keep text above it. */
.glow { position: relative; min-height: 140px; display: grid; align-items: center; }
.glow p { position: relative; z-index: 1; margin: 0; color: var(--ink); font: 600 28px/1.3 var(--font-text); }
.glow .blob { left: auto; width: 46%; }
@media (max-width: 500px) { .glow { min-height: 0; padding-bottom: 130px; } .glow .blob { top: auto; height: 120px; width: auto; left: 0; } }
```

Keep text off the blob, or make sure it reads on every colour in it, in both themes.

## Features

### Rows with drawn icons

See the starter. Use simple line icons in inline SVG (24 by 24, `stroke="currentColor"`), one
per feature, drawn to mean that feature. Two columns on desktop, one on phones.

### One big example per feature

When a feature can be shown, show it: the input on the left, the result on the right.

```html
<div class="pair"><div class="pair__in"><code>[[input]]</code></div><div class="pair__arrow">→</div><div class="pair__out">[[a drawing or the output]]</div></div>
```

```css
.pair { display: grid; grid-template-columns: 1fr 40px 1fr; align-items: center; gap: 8px; }
.pair__in, .pair__out { min-height: 140px; display: grid; place-items: center; padding: 16px; border: 1px solid var(--line); border-radius: 12px; }
.pair__arrow { color: var(--muted); font: 600 24px/1 var(--font-text); text-align: center; }
@media (max-width: 500px) { .pair { grid-template-columns: 1fr; } .pair__arrow { justify-self: center; width: 24px; rotate: 90deg; } }
```

## Diagrams

Keep them to three to five boxes. Label every box with a real name (a file, a command, a
service) and one short line of what it does. See the starter's `.flow`. Mark the project's
own box with the accent so it stands out.

## Footer

A small wordmark and a sign-off line, above nothing. See the starter's `.end`.

## Section headings

Use `<h2 class="gh">Title</h2>` at the top of a slice: it is GitHub's own heading with a
coloured rule, so slices and live sections line up. To make a nav link jump to a slice, give
the slice an anchor: `<!-- rpp:slice id="features" anchor="features" -->` and link
`[Features](#features)` from a live block.
