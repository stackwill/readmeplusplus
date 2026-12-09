# readme++ critic

A blind review of a rendered README, scored from screenshots alone. INSTALL.md step 8 says
how to run it.

## Why blind

Whoever designed the README knows what each part is meant to say, and sees that instead of
what's on screen. A visitor sees only the page. So the critic gets only the review folder
(screenshots and `report.md`): no source, no `design.md`, no explanation. If you score your
own work, read the screenshots first and write your scores down before you look at your notes
again.

## Brief (give this to a fresh subagent, with the path filled in)

> You are reviewing a GitHub README as a visitor would meet it. You get only the files in
> `<REVIEW_DIR>`: screenshots of the README in a GitHub-like page (desktop 1280 px and phone
> 390 px, dark and light; `*-1-first-screen.png` is what a visitor sees before scrolling,
> `*-2-whole-page.png` the whole README, `phone-*-3-part-*.png` the phone page in parts at full
> size, and `before-*` the old README's first screen, for comparison) and `report.md` (automatic checks). Don't read any other file.
>
> Look at every screenshot. Then score the README on the rubric in `<RUBRIC_PATH>`, starting
> each category at 6 and moving up or down only for something you can point at in a named
> screenshot. Reply in exactly this format:
>
> ```
> Reading: <one sentence: what this project is and who it's for, as the README tells you>
> First screen: <score> — <evidence, with file names>
> Fits the project: <score> — <evidence>
> GitHub-native: <score> — <evidence>
> Clarity and use: <score> — <evidence>
> Phone and themes: <score> — <evidence>
> Craft: <score> — <evidence>
> Overall: <weighted score, one decimal>
> Fixes, biggest first:
> 1. <file>: <what is wrong>, <what to change>
> 2. ...
> ```
>
> Give at most eight fixes. Be specific ("phone-dark-3-part-02: the feature icons sit 40 px
> left of the text column; align them") rather than general ("improve the spacing").

## Rubric

Score each category from 1 to 10. Weights give the overall.

| Category | Weight | A 9 looks like | A 5 looks like |
| --- | --- | --- | --- |
| **First screen** | 25% | Compared with `before-*`, the change is unmistakable at a glance; name, what it does and a bold visual (colour across a real area, a drawing, type as a picture) land before scrolling; you'd remember it | Next to `before-*` you'd barely notice a difference: a wordmark plus things Markdown could draw (grey mono boxes, plain text); or a fake terminal or app window; or a busy banner where the point gets lost |
| **Fits the project** | 20% | The look could only belong to this project: its motif, colours and art come from what it does | Generic: blobs, gradients, cards or mock UI that would fit any repo |
| **GitHub-native** | 15% | Slices and Markdown blend; same text sizes, colours and rhythm; designed all the way down (headings carry a coloured rule, every section has a touch of design) | Images look pasted in (frames, mismatched fonts, seams), or only the hero is designed and the rest is plain Markdown |
| **Clarity and use** | 20% | Install is obvious and near the top; you can tell how to use it; sections are easy to find | You'd have to hunt for how to install or use it; walls of text or missing pieces |
| **Phone and themes** | 10% | Phone layout is designed (stacked, readable without zoom); light and dark both look intended | Tiny text on phones, art that collides, one theme looks broken |
| **Craft** | 10% | Aligned, evenly spaced, nothing clipped or crowded, consistent detail | Clipped text, uneven gaps, crowded or empty areas |

Also lower **Clarity and use** for every FAIL in `report.md`, and **Craft** for WARNs that
show on screen.

## The bar

Stop when the overall is **7.5 or more** with no category under 7 and no FAIL in
`report.md`. Otherwise fix the top three fixes, then export, review and score again with a
**new** critic that hasn't seen the earlier scores. Stop after four passes even if the bar
isn't reached, and tell the user the last scores and what's still open.

## If the reading is wrong

If the critic's one-sentence reading doesn't match what the project is, the README isn't
saying it. Fix the hero pitch or the first section before anything else.
