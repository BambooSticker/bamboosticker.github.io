# Editing this site — cheat-sheet

Built on [al-folio](https://github.com/alshedivat/al-folio) v1.x (Jekyll). Everything you normally touch is plain Markdown/YAML; layouts and styles live in the `al_folio_*` gems, so you rarely need to touch them. Before changing anything structural, read `AGENTS.md` (the template's rules).

## Preview locally

```bash
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"   # Homebrew Ruby (system Ruby 2.6 is too old)
bundle install                                    # first time only
bundle exec jekyll serve --livereload             # → http://localhost:4000
```

Edits to `_config.yml` need a server restart; everything else reloads automatically.

## Model gallery

The model gallery is at `/gallery/`. Each model has its own folder in `_models/`, named after its slug, its notebook copy in `assets/jupyter/gallery/`, and a 4:3 thumbnail in `assets/img/gallery/`. The site renders the notebooks as they are and never runs them. Seven models are written as gallery pages instead (next section): `planning-horizon`, `benders-mpc`, `two-stage-robust-opt`, `qr-inventory`, `adsorption-grand-canonical`, `equipartition-heat-capacity` and `virial-pressure-well`, each a `_models/<slug>/<slug>.md` with its figures next to it in the same folder.

### Write a gallery page yourself

Every gallery page, whether you write it or Claude does, lives in `_models/<slug>/<slug>.md`, in Markdown with LaTeX bits, and starts from `_models/_page-template.md`.

1. **Open a page for writing:** `write-blog <slug>` (for example `write-blog my-topic`), or `write-blog <slug> "Title"` to start a new one. VS Code opens the `_models` folder, with the text on the left and the live page on the right, in VS Code's integrated browser; if the preview server isn't running, it starts in a terminal called *Gallery preview*. `write-blog` alone lists the pages. It works from any folder: `bin/write-blog` is linked as `~/.local/bin/write-blog`, which is on the PATH (on a new computer: `ln -s "$PWD/bin/write-blog" ~/.local/bin/`). A new page is a draft (`published: false`) with a quick-reference comment at the top. The first run installs a small helper extension from `.vscode/gallery-preview/` that does the layout.
2. **The preview:** VS Code's own Markdown preview can't show this page. To set it up by hand instead: run `bin/preview`, then *Open Integrated Browser* from the command palette with `http://localhost:4000/gallery/<slug>/`. Every save rebuilds the page in about half a second and reloads it at the same scroll position. The preview skips the two notebook pages to stay fast. Saves to `_models/`, the layout and the CSS/JS show up live, but a change to `_plugins/` or `_config.yml` needs the preview restarted (Ctrl+C, then `bin/preview` again); until then pages can come out unstyled.
3. **Write:** `$x$` and `$$…$$` for math, `\begin{side}{Label} … \end{side}` right after the paragraph it explains (it appears in the right margin, level with that paragraph), and `\begin{figure}{id} \caption{…} \request{…} \end{figure}` where a figure should go. The full list is in `_models/_page-template.md`.
4. **Get the figures:** ask Claude "build figure `<id>` in `<slug>`" (or "build the pending figures"). Claude reads the text around it, writes `_models/<slug>/<id>.html`, and leaves your prose alone. Until then the preview shows your request in a dashed box. A published page leaves out figures that have no file yet, and the build warns about each one.
5. **Publish:** delete `published: false`, commit, and push.

The pieces: `_layouts/gallery-page.liquid`, `_plugins/gallery_markup.rb` (the LaTeX-style blocks), `assets/css/gallery-page.css` and `assets/js/gallery-page.js` (styles and plot helpers), and `_config_dev.yml` (preview settings).

To add a model shown as a notebook:

1. Copy the `.ipynb` into `assets/jupyter/gallery/`.
2. Copy a notebook page such as `_models/axial-dispersion/` to a new folder `_models/<slug>/`, rename the `.md` inside to `<slug>.md`, and edit its `title`, `description`, `img`, `github` and notebook path. `importance` sets the card order.

The notebook copies are separate from the [Model-Gallery repo](https://github.com/BambooSticker/Model-Gallery). If you update a notebook there, copy it here again. Two site copies differ slightly from the originals so their math renders:

- `benders_mpc.ipynb`: `\R` was replaced with `\mathbb{R}`. No page shows this copy anymore.
- `dual_partition_2slp.ipynb`: `bmatrix*` was replaced with `bmatrix`.

## Interactive optimal-control explainer

The planning-horizon tutorial is at `/gallery/planning-horizon/`, with a card in the model gallery; the card image is `assets/img/gallery/planning-horizon.svg`. Like every gallery page it is now written in the editable format: the prose is `_models/planning-horizon/planning-horizon.md` (`layout: gallery-page`), and its figures, extra CSS (`_style.html`) and script (`_script.html`) sit next to it in the same folder. All gallery pages share one style (see "Page style" in `CLAUDE.md`); a page's `_style.html` holds only what its own lab needs. MathJax loads from jsDelivr, and the page follows the site's light/dark setting.

Model pages are black and white by default: white or near-black background, neutral greys, black underlined links, no accent color on headings, boxes, numbers or controls. Plot curves are black too, told apart by line style (solid, dashed). Use color only when line style is not enough. New model pages should follow this; `_models/planning-horizon/planning-horizon.md` is the reference.

`_models/benders-mpc/benders-mpc.md` is built the same way, from `benders_mpc.ipynb`. It shows no code and links to the notebook on GitHub. Its script runs the eight Benders iterations in the browser, with the master problem solved exactly instead of by ipopt. The formulation includes the setpoint of 0.2 that the notebook's code uses but its text leaves out.

`_models/two-stage-robust-opt/two-stage-robust-opt.md` is built the same way, from `two_stage_robust_opt.ipynb`, and cites Zeng and Zhao (2013). Its numbers are fixed in the page: they were re-solved outside the notebook and match its printed bounds (31,832 and 33,680). The capacities are one of several optimal choices. If you change the data, solve it again and update the table and the `IT` array in the script.

`_models/qr-inventory/qr-inventory.md` is built the same way, from `QR_inventory.ipynb`. The iterations in its second figure are orange, so they stand out from the two black curves. Its script computes the curves and the iterations in the browser; the numbers in the text (optimal solution, EOQ, safety stock) are typed in, so update them if you change the data.

`_models/adsorption-grand-canonical/adsorption-grand-canonical.md` ("Langmuir adsorption in the grand canonical ensemble") is built the same way, but has no notebook, so its front matter has no `github` field. It walks through a CBE 503 practice-final problem (Langmuir adsorption with harmonic wells, grand canonical ensemble) as a story, with notation from Shell's textbook. Math tricks are margin notes (`\begin{side}` blocks), placed right after the paragraph or equation they explain: they float into the right margin above 1140px and become inline boxes below that. The five diagrams are hand-written inline SVG that draw with `currentColor` and the page's CSS variables, so they follow dark mode. The plots and the lab are computed in the browser from the closed-form results, with ħω₀ = 0.02 ε. It covers parts (a)–(e) of the problem. Parts (f) and (g), on which derivative gives the energy and on R_μ against C_μ, were left out on purpose to keep the page focused on the particle number. Zhe wants the main text to stay analytical: no worked numbers in the prose. Numbers appear only as plot parameters in figure headings and captions, and in the lab. The card image is `assets/img/gallery/adsorption-grand-canonical.svg`.

`_models/equipartition-heat-capacity/equipartition-heat-capacity.md` ("Equipartition and molecular heat capacities") is built the same way, also without a notebook. It covers section 1.7 of the CBE 503 note `09-classical-stat-ensembles.pdf` and nothing beyond it. Zhe asked for little text and for figures of each degree of freedom. Figures 1–3 (translation, rotation and the vibrational modes) are animated inline SVG: the spins and drifts use CSS keyframes, and the vibrations and out-of-plane rotations use SMIL. A small script at the end pauses the SMIL when the reader prefers reduced motion. On screens narrower than 620px, Figures 2 and 3 scroll sideways rather than shrinking. Zhe had the interactive lab removed, so Figure 4 is the only plot. The card image is `assets/img/gallery/equipartition-heat-capacity.svg`.

`_models/virial-pressure-well/virial-pressure-well.md` ("A particle in a |x|ⁿ well, and the pressure on its walls") is built the same way, also without a notebook. It covers Problem 3 of the CBE 503 exam 1 review (`2026_cbe_503_exam1_review2.pdf`): the scaling result for U = a|x|ⁿ, then the virial pressure computed two ways. Its simulation lab (`lab.html` and `_script.html`) runs a Langevin particle (k_BT = m = a = 1, BAOAB, dt = 0.002, γ = 0.5) between hard walls, for n = 1, 2, 8 or ∞ and any wall position. Over long runs the measured pressure matches k_BTρ_w to within 0.3%. Each wall hit pops up a red number, the momentum 2m|v| delivered to the wall, like damage numbers in a game. Those numbers and the wall flash are red, which Zhe asked for; the colour is `--hit` in the page's `_style.html`. Figure 1 (`potential.html`) is also in color at Zhe's request: in black and white its four line styles looked messy. It uses blue, orange and green curves for n = 1, 2 and 8, with the hard box in black and the container walls in grey; those colours are scoped to that figure file. The card image is `assets/img/gallery/virial-pressure-well.svg`.

To change the text of any of these pages, edit its `.md` file. To change a plot or the lab, edit the files in `_models/<slug>/`: an interactive lab is usually `lab.html` (controls and plot boxes) plus the drawing code in `_script.html`.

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

## Deploy

Pushing to `main` on `BambooSticker/bamboosticker.github.io` triggers the "Deploy site" GitHub Action, which builds into the `gh-pages` branch. To set this up the first time:

1. Under **Settings → Actions → General → Workflow permissions**, select **Read and write**.
2. Under **Settings → Pages**, choose **Deploy from a branch** and select `gh-pages`.
