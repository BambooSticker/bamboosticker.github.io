---
name: gallery-figure
description: Build a figure, plot or animation for a gallery page (_models/<slug>/<slug>.md, layout gallery-page), whether the user wrote the text or Claude did. Use when the user says "build figure <id>", "build the pending figures", "animate this passage", "make a plot for this section", or asks for a visual next to text they wrote. Writes only _models/<slug>/<id>.html; never edits the user's prose.
---

# Gallery figure

Every gallery page is a `_models/<slug>/<slug>.md`, often written by the user in their own words (layout `gallery-page`, markup handled by `_plugins/gallery_markup.rb`; reference in `_models/_page-template.md`). Each figure is a block in their text:

```
\begin{figure}{<id>}
\caption{...}
\request{what they want drawn}
\end{figure}
```

Your job is the drawing: `_models/<slug>/<id>.html`. The plugin pastes that file inside `<figure id="fig-<id>">`, above the caption it numbers itself. Until the file exists, the preview shows the request in a dashed box.

## Rules

- **Never edit the user's prose**, captions or requests in `_models/<slug>/<slug>.md`. Their words are the point of these pages. If the text has a math error or the request is unclear, say so in chat and let them fix it. Touch the `.md` only when they ask.
- Read the whole page first, not only the request. The figure must use the page's symbols, parameter values and units, and show what the surrounding paragraphs argue.
- One file per figure, HTML fragment only (no `<html>`, `<head>`, `<style>` for the whole page). Put page-wide CSS needs in a `<style>` scoped by a class prefixed with the figure id, and only if the classes below are not enough.
- Prefix every element id with the figure id (`<id>-g`, `<id>-sA`), so two figures never clash.
- Wrap the script in a block `{ ... }` so its names stay local.

## Style (same as the newest pages: see `_models/adsorption-grand-canonical/` and `_models/equipartition-heat-capacity/` for worked examples)

- Black, white and neutral greys only, in light and dark mode: `currentColor`, `var(--ink)`, `var(--mute)`, `var(--rule)`, `var(--panel)`, `var(--bg)`. Never a fixed colour.
- Curves are told apart by line style: `.val` solid, `.dash` dashed, `.bar` bars, `.ring` open circles, with a `.legend` (`<i class="sw">`, `sw d`, `sw b`, `sw r`) above the card.
- Plots: `<div class="card"><h4>What is plotted</h4><div class="fig"><svg id="<id>-g" role="img" aria-label="..."></svg></div></div>`. Two side by side: wrap two cards in `.two`.
- Diagrams: inline SVG in `<div class="dia-card">` with `class="dia" fill="currentColor" font-family="inherit"`; arrowhead markers prefixed with the figure id.
- Interactive controls: `.ctl` with `.sl` sliders (`label` + `output` + `input type=range`), `.stats` tiles, `.warn` line, `.note` hint underneath. Same markup as `_models/adsorption-grand-canonical/lab.html`.
- Every `svg` gets `role="img"` and an `aria-label` that says what it shows (shape of the curve, where it rises, what moves).
- Animations: CSS keyframes or SMIL. The page pauses SMIL for reduced motion; for CSS animations add `@media (prefers-reduced-motion:reduce){...animation:none}`.
- Math in labels outside the SVG (legend, card titles, slider labels): `\(...\)`. Inside SVG text, use plain text and `GP.sub(...)` for subscripts; MathJax does not typeset inside SVG.

## Helpers (`assets/js/gallery-page.js`, loaded in the page head)

`const {$, fmt, ticks, curve, frame, sub, redraw} = GP;`

- `frame(svgId, {x:[a,b], y:[c,d], xt:ticks(a,b,6), yt:[...], xl:'x label'}, (X,Y,box) => ({lines, top}))` draws axes and grid; `lines` is clipped to the plot area, `top` is drawn over it.
- `curve(f, [a,b], X, Y, 'val')` returns a path; `sub('c','vib',' / R')` a subscripted SVG label.
- `redraw(draw, ['<id>-g'])` draws now and again whenever the plot changes size.

```html
<div class="legend" aria-hidden="true"><span><i class="sw"></i>Exact</span><span><i class="sw d"></i>Limit</span></div>
<div class="card"><h4>Title</h4><div class="fig"><svg id="cv-g" role="img" aria-label="..."></svg></div></div>
<script>
{
const {frame, curve, ticks, redraw} = GP;
const f = (x) => 1 / (1 + Math.exp(-x));
redraw(() => frame('cv-g', {x:[-6,6], y:[0,1.1], xt:ticks(-6,6,6), yt:[0,0.5,1], xl:'x'}, (X, Y) => ({
  lines: curve(() => 1, [-6,6], X, Y, 'dash', 2) + curve(f, [-6,6], X, Y, 'val')
})), ['cv-g']);
}
</script>
```

For sliders, follow the `lab()` function in `_models/adsorption-grand-canonical/_script.html`: read inputs into a state object, update outputs, redraw, and register the plot ids with `redraw`.

## Check before handing back

1. The user usually has `bin/preview` running (http://localhost:4000/gallery/<slug>/, rebuilds on save). If not, build once: `PATH="/opt/homebrew/opt/ruby/bin:$PATH" bundle exec jekyll build --unpublished --config _config.yml,_config_dev.yml -d <scratch dir>`.
2. Screenshot the page with headless Chrome at 1300 px in light and dark (`--force-dark-mode`) and at about 500 px wide, and look at the figure: labels readable, nothing clipped, dark mode not black-on-black. Load it once with `--dump-dom` to catch script errors (an empty `<svg>` means the script failed).
3. In chat: one line on what the figure shows and which numbers come from the text. Don't paste the code.

## Pages with several figures driven by one script

A new figure keeps its markup and its `<script>` together in `<id>.html` (see `_models/equipartition-heat-capacity/one-mode.html`). Some converted pages keep their drawing code in `_models/<slug>/_script.html` (put at the end of the page) and extra CSS in `_models/<slug>/_style.html` (put in the head). A captionless `\begin{figure}{lab}\end{figure}` inside `\begin{lab}{...}` is the lab's markup. Edit those files the same way; never the `.md`.
