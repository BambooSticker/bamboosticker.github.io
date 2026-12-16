# Editing this site — cheat-sheet

Built on [al-folio](https://github.com/alshedivat/al-folio) v1.x (Jekyll). Everything you normally touch is plain Markdown/YAML; layouts and styles live in the `al_folio_*` gems, so you rarely need to touch them. Before changing anything structural, read `AGENTS.md` (the template's rules).

## Preview locally

```bash
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"   # Homebrew Ruby (system Ruby 2.6 is too old)
bundle install                                    # first time only
bundle exec jekyll serve --livereload             # → http://localhost:4000
```

Edits to `_config.yml` need a server restart; everything else reloads automatically.

## Write a blog post

Create `_posts/YYYY-MM-DD-short-slug.md`:

```yaml
---
layout: post
title: My idea about X
date: 2026-11-02
description: one-line teaser shown in the blog list
tags: decomposition optimization # space-separated
categories: research-notes # or: explainers
related_publications: true # needed if you use {% cite key %}
toc:
  sidebar: left # optional table of contents
mermaid:
  enabled: true # optional diagrams
---
```

- **Math:** `$$ x^\top Q x $$` (inline or display), `\begin{equation}…\end{equation}` with `\label`/`\eqref`.
- **Cite your papers:** `{% cite li2025learning %}`; keys are in `_bibliography/papers.bib`.
- **Images:** put files in `assets/img/` and use `{% include figure.liquid path="assets/img/foo.png" class="img-fluid rounded" %}`.
- **Jupyter notebooks:** put the `.ipynb` in `assets/jupyter/` and use `{::nomarkdown}{% jupyter_notebook "/assets/jupyter/foo.ipynb" %}{:/nomarkdown}`.
- **Drafts:** add `published: false` to the front matter to keep a post off the live site.
- **Link two posts:** `[text]({% post_url 2026-10-13-why-learn-to-control-benders %})`.

Worked examples of every feature (math, Distill-style articles, notebooks, charts, pseudocode, tabs, citations, TikZ, …) are in `docs/post-examples/`. They are not built; copy one into `_posts/` to try it out.

## Research page

`_pages/research.md` is a single long-form page for your research story. It supports the same Markdown, math, figures and `{% cite key %}` citations as blog posts, and once you cite something, set `related_publications: true` in its front matter to get a reference list at the bottom. To cite other people's work (e.g. Bertsekas, Powell, LeCun), add their BibTeX entries to `_bibliography/papers.bib` too, but note those will then also show up on your publications page. If you'd rather keep them separate, ask Claude to set up a second `.bib` file.

## Model gallery

The model gallery is at `/gallery/`. Each model has a page in `_models/`, its notebook copy in `assets/jupyter/gallery/`, and a 4:3 thumbnail in `assets/img/gallery/`. The site renders the notebooks as they are and never runs them. Six models are written as their own HTML pages instead: `planning-horizon.html` (next section), `benders-mpc.html`, `two-stage-robust-opt.html`, `qr-inventory.html`, `adsorption-grand-canonical.html` and `equipartition-heat-capacity.html`.

To add a model written as its own HTML page, copy `_models/_template.html` to `_models/<slug>.html` and follow the notes at its top. The template follows the style of the newest pages (`adsorption-grand-canonical.html`, `equipartition-heat-capacity.html`): page layout, colours, side notes, figures, plots and an optional interactive lab. Jekyll skips files in `_models/` whose names start with `_`, so the template is never published.

To add a model shown as a notebook:

1. Copy the `.ipynb` into `assets/jupyter/gallery/`.
2. Copy one of the `_models/*.md` files and edit its `title`, `description`, `img`, `github` and notebook path. `importance` sets the card order.

The notebook copies are separate from the [Model-Gallery repo](https://github.com/BambooSticker/Model-Gallery). If you update a notebook there, copy it here again. Two site copies differ slightly from the originals so their math renders:

- `benders_mpc.ipynb`: `\R` was replaced with `\mathbb{R}`. No page shows this copy anymore.
- `dual_partition_2slp.ipynb`: `bmatrix*` was replaced with `bmatrix`.

## Interactive optimal-control explainer

The planning-horizon tutorial is at `/gallery/planning-horizon/`, with a card in the model gallery. It is one self-contained page, `_models/planning-horizon.html` (`layout: null`), with its styles, script and plots inline; the card image is `assets/img/gallery/planning-horizon.svg`. The page body sits inside a Liquid raw block, so Jekyll leaves its MathJax and JavaScript untouched; the only Liquid in it is the canonical URL, the favicon, the gallery back link and the footer home link. MathJax loads from jsDelivr, and the page follows the site's light/dark setting.

Model pages are black and white by default: white or near-black background, neutral greys, black underlined links, no accent color on headings, boxes, numbers or controls. Plot curves are black too, told apart by line style (solid, dashed). Use color only when line style is not enough. New model pages should follow this; `_models/planning-horizon.html` is the reference.

`_models/benders-mpc.html` is built the same way, from `benders_mpc.ipynb`. It shows no code and links to the notebook on GitHub. Its script runs the eight Benders iterations in the browser, with the master problem solved exactly instead of by ipopt. The formulation includes the setpoint of 0.2 that the notebook's code uses but its text leaves out.

`_models/two-stage-robust-opt.html` is built the same way, from `two_stage_robust_opt.ipynb`, and cites Zeng and Zhao (2013). Its numbers are fixed in the page: they were re-solved outside the notebook and match its printed bounds (31,832 and 33,680). The capacities are one of several optimal choices. If you change the data, solve it again and update the table and the `IT` array in the script.

`_models/qr-inventory.html` is built the same way, from `QR_inventory.ipynb`. The iterations in its second figure are orange, so they stand out from the two black curves. Its script computes the curves and the iterations in the browser; the numbers in the text (optimal solution, EOQ, safety stock) are typed in, so update them if you change the data.

`_models/adsorption-grand-canonical.html` ("Langmuir adsorption in the grand canonical ensemble") is built the same way, but has no notebook, so its front matter has no `github` field. It walks through a CBE 503 practice-final problem (Langmuir adsorption with harmonic wells, grand canonical ensemble) as a story, with notation from Shell's textbook. Math tricks are margin notes (`<aside class="side">`), placed just before the paragraph or equation they explain: they float into the right margin above 1140px and become inline boxes below that. The five diagrams are hand-written inline SVG that draw with `currentColor` and the page's CSS variables, so they follow dark mode. The plots and the lab are computed in the browser from the closed-form results, with ħω₀ = 0.02 ε. It covers parts (a)–(e) of the problem. Parts (f) and (g), on which derivative gives the energy and on R_μ against C_μ, were left out on purpose to keep the page focused on the particle number. Zhe wants the main text to stay analytical: no worked numbers in the prose. Numbers appear only as plot parameters in figure headings and captions, and in the lab. The card image is `assets/img/gallery/adsorption-grand-canonical.svg`.

`_models/equipartition-heat-capacity.html` ("Equipartition and molecular heat capacities") is built the same way, also without a notebook. It covers section 1.7 of the CBE 503 note `09-classical-stat-ensembles.pdf` and nothing beyond it. Zhe asked for little text and for figures of each degree of freedom. Figures 1–3 (translation, rotation and the vibrational modes) are animated inline SVG: the spins and drifts use CSS keyframes, and the vibrations and out-of-plane rotations use SMIL. A small script at the end pauses the SMIL when the reader prefers reduced motion. On screens narrower than 620px, Figures 2 and 3 scroll sideways rather than shrinking. Zhe had the interactive lab removed, so Figure 4 is the only plot. The card image is `assets/img/gallery/equipartition-heat-capacity.svg`.

To update the planning-horizon page, replace everything between the raw tags with the new HTML and keep the front matter and those four Liquid links.

## Add a paper

Add a BibTeX entry to `_bibliography/papers.bib`. The extra fields shown on the site are:

- `abbr` sets the venue badge; colors and links come from `_data/venues.yml`.
- `selected = {true}` marks a paper as selected (shown on About only if `selected_papers: true` in `_pages/about.md`; currently off).
- `html`, `pdf`, `code`, `arxiv`, `slides`, `poster` add buttons. A `pdf` file name is looked up in `assets/pdf/`.
- `abstract` adds an "Abs" button, and `bibtex_show = {true}` adds a "Bib" button.

Only post a PDF if you're allowed to: for most journals that means the preprint or accepted manuscript, not the publisher's typeset version. Coauthor homepages are linked via `_data/coauthors.yml`.

## Add a favorite paper

Add a BibTeX entry to `_bibliography/favorites.bib`. These show on `/favorite-papers/`, not on the publications page. Set `keywords` to `optimization`, `learning` or `control` to pick the section; an entry without one of these won't show. Optionally add `note = {…}` for a line under the entry (e.g. why you like it). Add a `doi`, or an `html` link if there's no DOI.

## Add a news item

Create `_news/YYYY-MM-DD-slug.md` with `layout: post`, `date:`, and `inline: true`, followed by a single line of text.

## Other things you might change

| What | Where |
| --- | --- |
| Bio, research questions | `_pages/about.md` |
| Photo | replace `assets/img/prof_pic.jpg` |
| Tab icon (favicon) | `icon:` and `apple_touch_icon:` in `_config.yml`; images in `assets/img/` (Squirtle: Emerald sprite, scaled 4× with nearest-neighbor) |
| Email/GitHub/Scholar/LinkedIn icons | `_data/socials.yml` |
| Nav order | `nav_order:` in each `_pages/*.md` |
| Blog comments | fill `giscus:` in `_config.yml` (see giscus.app) |

## Deploy

Pushing to `main` on `BambooSticker/bamboosticker.github.io` triggers the "Deploy site" GitHub Action, which builds into the `gh-pages` branch. To set this up the first time:

1. Under **Settings → Actions → General → Workflow permissions**, select **Read and write**.
2. Under **Settings → Pages**, choose **Deploy from a branch** and select `gh-pages`.
