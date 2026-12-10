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

### Layered hero (readme++'s own pattern)

A heavy wordmark with one highlighted phrase under it, and on the right a cluster: soft
colour shapes with one tilted, stylised object on top. Swap the object for something from the
project's world (a page, a key, a parcel, a ticket) and the colours for its palette.

```html
<div class="lay">
<div class="lay__text"><h1>[[name]]<span>.</span></h1><p>[[what it does]]<br><mark>[[for whom, or the twist]]</mark></p></div>
<div class="lay__art" aria-hidden="true">
<div class="blob"><i class="w2" style="--x:34%;--y:46%;--r:170px"></i><i class="w1" style="--x:64%;--y:28%;--r:130px"></i><i class="w3" style="--x:80%;--y:72%;--r:120px"></i><i class="w4" style="--x:44%;--y:80%;--r:96px"></i></div>
<div class="lay__card"><b>[[name]]</b><i></i><i></i><i></i></div>
</div>
</div>
```

```css
.lay { position: relative; height: 300px; }
.lay__text { position: relative; z-index: 2; padding-top: 56px; }
.lay h1 { margin: 0 0 0 -.05em; color: var(--ink); font: 850 100px/.9 var(--font-display); letter-spacing: -.055em; white-space: nowrap; }
.lay h1 span { color: var(--a); }
.lay p { margin: 22px 0 0; color: var(--ink); font: 500 23px/1.3 var(--font-text); }
.lay p mark { --c: var(--b); }
.lay__art { position: absolute; z-index: 1; left: 52%; right: 16px; top: 12px; bottom: 14px; }
.lay__card { position: absolute; right: 26px; top: 52px; width: 210px; padding: 16px; border: 1px solid var(--line); border-radius: 12px; background: color-mix(in oklab, var(--ground) 86%, transparent); backdrop-filter: blur(6px); rotate: 3deg; box-shadow: 0 18px 40px -18px rgba(0,0,0,.45); }
.lay__card b { display: block; color: var(--ink); font: 850 26px/1 var(--font-display); letter-spacing: -.04em; }
.lay__card i { display: block; height: 7px; margin-top: 10px; border-radius: 4px; background: var(--line); }
.lay__card i:nth-of-type(2) { width: 70%; } .lay__card i:nth-of-type(3) { width: 84%; }
@media (max-width: 500px) {
  .lay { height: auto; padding-bottom: 230px; }
  .lay__text { padding-top: 20px; }
  .lay h1 { font-size: 17vw; }
  .lay p { font-size: 22px; }
  .lay__art { left: 0; right: 0; top: auto; bottom: 0; height: 220px; }
  .lay__card { right: 50%; translate: 50% 0; top: 40px; }
}
```

### Carry the colours through

Set these once in your style block and every section picks up the project's colours: the
heading rules, numbered steps and bullets.

```css
.slice h2.gh::before { background: linear-gradient(90deg, var(--a), var(--b)); }
.slice h2.gh::after { background: linear-gradient(90deg, var(--a), var(--b) 20%, var(--rule) 50%); }
.slice ol.num { padding: 0; list-style: none; counter-reset: n; }
.slice ol.num li { position: relative; padding-left: 40px; counter-increment: n; }
.slice ol.num li + li { margin-top: 10px; }
.slice ol.num li::before { content: counter(n); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--k, var(--a)); color: #1f2328; font: 700 14px/1 var(--font-text); }
.slice ol.num li:nth-child(2) { --k: var(--b); } .slice ol.num li:nth-child(3) { --k: var(--c); }
.slice ul.dots { padding-left: 0; list-style: none; }
.slice ul.dots li { position: relative; padding-left: 26px; }
.slice ul.dots li::before { content: ""; position: absolute; left: 4px; top: .42em; width: 11px; height: 11px; border-radius: 50%; background: var(--k, var(--a)); }
.slice ul.dots li:nth-child(2) { --k: var(--b); } .slice ul.dots li:nth-child(3) { --k: var(--c); }
```

```html
<ol class="num"><li>[[first step]]</li><li>[[second step]]</li><li>[[third step]]</li></ol>
<ul class="dots"><li>[[point]]</li><li>[[point]]</li><li>[[point]]</li></ul>
```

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

## Motion

A slice marked `animate="4s"` is exported as a looping animated WebP of its CSS animations
(`--animation gif` for a GIF), plus a still image of the first frame for reduced motion.
readme++'s own hero uses this: an orange rule sweeps an example README between plain
Markdown and its designed version, and the `++` turns in time.

Rules that keep it classy:

- **One animated slice per README**, usually the hero. Motion everywhere is clutter.
- **Seamless:** every animation's duration must divide the loop (an 8 s loop takes 8 s, 4 s
  or 2 s animations), and each must end where it starts. Use negative `animation-delay` to
  put things out of step, never positive delays.
- **Slow and small:** drifting, breathing, floating, a few pixels to a few dozen. Nothing
  flashes, blinks or spins fast. Text stays still.
- **Frame 0 is the poster:** it's what reduced-motion visitors and the alt text get, so it
  must be a complete, good composition.
- **Move little of the slice:** the animation stores only what changes, so keep motion to
  one area. The exporter warns over 4 MB an animation.
- **Flat colours encode best:** WebP keeps full colour, but with `--animation gif` there are
  only 256 colours and big soft gradients band.

```css
/* Drift: breathe in place, each element out of step with the others. */
.lava i { animation: drift 8s ease-in-out infinite; }
.lava i:nth-child(2) { --mx: -9px; --my: 7px; --ms: .96; animation-delay: -2s; }
@keyframes drift { 0%, 100% { transform: none; } 50% { transform: translate(var(--mx, 7px), var(--my, -9px)) scale(var(--ms, 1.05)); } }

/* Float: one object bobbing on the current. */
.float { animation: float 8s ease-in-out infinite; }
@keyframes float { 0%, 100% { transform: none; } 50% { transform: translateY(-6px) rotate(-.9deg); } }
```

**Handwriting** (readme++'s own hero): [Tegaki](https://github.com/KurtGokhan/tegaki) (MIT) writes
any text in a script font as a self-drawing SVG with CSS animations, which the exporter can
step through. Generate it, save it next to the source, include it, and set the slice's
`animate` to the loop length Tegaki prints in the SVG (`animation: tk-a0 7.6769s`):

```bash
bunx tegaki@1.1.0 "name" --font parisienne --mode loop --size 190 --speed 1.6 --loop-hold 2.2 \
  --plugins '["taper", ["globalGradient", {"colors": ["#f3c56c", "#ff7a3d"]}]]' -o art/name.svg
```

Give every `[class^="tk-"]` a negative `animation-delay` that lands on the finished word, so
frame 0 (the still image) shows it complete.

Animate `transform` and `opacity` only. Elements that already use `translate` or `rotate`
(like blob `<i>`s) keep them: `transform` adds on top.

## Footer

A small wordmark and a sign-off line, above nothing. See the starter's `.end`.

## Section headings

Use `<h2 class="gh">Title</h2>` at the top of a slice: it is GitHub's own heading with a
coloured rule, so slices and live sections line up. To make a nav link jump to a slice, give
the slice an anchor: `<!-- rpp:slice id="features" anchor="features" -->` and link
`[Features](#features)` from a live block.
