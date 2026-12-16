# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

`AGENTS.md` (imported above) is the **authoritative** agent entry point: change routing, the stop sign for gem-owned paths, the three silent failure modes, and the validated command set. Keep it short and ecosystem-neutral. Cross-repo architecture — the wrapper/tag/gem delegation table, feature gating, the v1 config contract, local overrides — lives in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md); area-to-gem ownership lives in [`docs/BOUNDARIES.md`](docs/BOUNDARIES.md).

**Read those three before editing anything.** Everything below is Claude-specific or longer-form operational detail that does not belong in the short entry point. Do not restate facts from those files here — link to them.

## Daily dev loop

```bash
bundle install                                # ruby gems
bundle exec jekyll serve                      # dev server → http://localhost:4000/al-folio/  (NOTE baseurl)
bundle exec jekyll build --baseurl /al-folio  # production-style build to _site/
bash test/integration_distill.sh              # run ONE integration test (any of the seven in test/)
npm run test:visual:update                    # refresh playwright snapshots after intentional UI change
bundle exec al-folio upgrade apply --safe     # deterministic codemods (font-weight-* → font-*, remote→local URLs)
bundle exec al-folio upgrade overrides diff <path>    # then `overrides accept <path>` to acknowledge an override
```

## Optional toolchains

- **Jupyter posts.** `bin/setup-python-deps` installs _only_ `jupyter` and `nbconvert` (via `pip --user --break-system-packages`) for `jekyll-jupyter-notebook`. It does **not** read `requirements.txt`. Missing `jupyter-nbconvert` is warn-and-continue; notebook rendering is skipped.
- **Everything else Python.** [`requirements.txt`](requirements.txt) is the fuller list and must be installed separately (`python3 -m pip install -r requirements.txt`): `rendercv[full]` for CV rendering, `scholarly` for `bin/update_scholar_citations.py`, plus `nbconvert` and `pyyaml`.
- **Responsive images.** `imagemagick.enabled: true` needs ImageMagick `convert` on `PATH`.
- **Manual deploy.** `bin/deploy` is the manual `gh-pages` build + purgecss + force-push path; CI normally deploys. `purgecss` is not a devDependency — install it with `npm install -g purgecss`.

## Docker serving model (v1-specific)

`docker compose up -d` bind-mounts the repo to `/srv/jekyll` and runs `bin/entry_point.sh`, which serves with `--force_polling --destination /tmp/_site`. The build output deliberately goes to **container-local `/tmp/_site`, not the bind-mounted `_site`** — writing `_site` back across the host bind mount caused write deadlocks. The container also `inotifywait`s `_config.yml` and restarts Jekyll on change (config edits aren't hot-reloaded by `--watch`). Verify with the `/al-folio` baseurl: `curl -fsS http://127.0.0.1:8080/al-folio/`. `docker-compose-slim.yml` pulls a prebuilt `:slim` image instead of building locally.

## CI gates and the style contract

`npm run lint:style-contract` (`test/style_contract.js`) is the automated enforcement of the thin-starter boundary and will fail CI if you cross it. Beyond the forbidden paths listed in `AGENTS.md`, it also asserts that `_config.yml` keeps `theme: al_folio_core` and the required plugins, that the `third_party_libraries` SRI pins are present, and that the `al_math` Gemfile pin stays on a released version rather than a git branch.

Other gates:

- `unit-tests.yml` — style contract plus all seven `test/integration_*.sh` scripts (`comments`, `plugin_toggles`, `distill`, `bootstrap_compat`, `upgrade_cli`, `css_minify`, `new_plugins`).
- `visual-regression.yml` — Playwright on chromium + webkit, diffing the candidate build against a `v0.16.3` baseline worktree served on `:4100` via `BASELINE_URL`.
- `upgrade-check.yml` — `bundle exec al-folio upgrade audit`.
- `prettier.yml` — Prettier with `@shopify/prettier-plugin-liquid` and `printWidth: 150`. Run `npm run lint:prettier` before pushing; `npx prettier . --write` fixes.
- `update-tocs.yml` — regenerates `<!--ts-->…<!--te-->` blocks in changed root and `docs/` Markdown files. If you add or rename a heading, expect a follow-up auto-commit on `main`.

## Gem version pins

`Gemfile` pins every `al-*` gem to an exact released version in `group :al_folio_plugins`, and `_config.yml` lists the same gems under `plugins:`. Read the current pins from the `Gemfile` rather than trusting any version quoted in prose — including here. To test a gem fix against this site, repoint the `Gemfile` at a sibling checkout (`path:`, `git:`, or `branch:`) and `bundle install`; see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#working-on-a-gem-alongside-the-starter). Revert the pin before committing.

## This site: gallery pages and the writing setup

This repo is Zhe's own site (https://github.com/BambooSticker/bamboosticker.github.io), built from the al-folio starter. Its effective baseurl is empty (pages live at `http://localhost:4000/...`), unlike the starter notes above. When Zhe says "blog" they mean a **model gallery page**; the site has no other blog section.

### How gallery pages work

- Each page is one folder, `_models/<slug>/`, holding `<slug>.md` (Markdown + LaTeX-style blocks, `layout: gallery-page`) and one `<id>.html` per figure. `_style.html` and `_script.html` in that folder are optional page-wide CSS and JS. The page is served at `/gallery/<slug>/`.
- `_plugins/gallery_markup.rb` turns the blocks (`\begin{side}`, `\begin{figure}`, `\begin{table}`, `\begin{result}`, `\begin{problem}`, `\begin{lab}`, `\next`, `\ref`) into HTML, inserts the figure files, and keeps them from being published on their own. `_layouts/gallery-page.liquid`, `assets/css/gallery-page.css` and `assets/js/gallery-page.js` (plot helpers as `window.GP`) are the rest. The full command list is the comment at the top of `_models/_page-template.md`.
- **Every new page starts from the template:** `bin/new-page <slug> "Title"` (or `write-blog <slug> "Title"`) copies `_models/_page-template.md`. Never hand-build a page as raw HTML. Every page follows the page style below.
- **When Zhe writes the text, never edit their prose** in `<slug>.md`. Build figures only, as `_models/<slug>/<id>.html`, with the `gallery-figure` skill (`.agents/skills/gallery-figure/SKILL.md`). Point out math errors in chat instead of fixing them.
- A running preview server never reloads `_plugins/` or `_config*.yml`. After changing either, restart it (`bin/preview` replaces a running one). Stale servers show figures as "pending" boxes or pages without styles.

### Page style (all gallery pages look the same)

The style lives in `assets/css/gallery-page.css` and `_layouts/gallery-page.liquid`. Change it there, for every page at once, never per page. Check a change on several pages, in light and dark mode and at about 500 px wide (headless Chrome will not lay out narrower than 500 px).

- **Head of the page:** "← Model gallery", the title in sentence case (`title`), a one- or two-sentence `dek`, then the outline, built automatically from the `##` and `###` headings. Front matter also has a lowercase one-line `description` for the gallery card, `head_title` in Title Case for the browser tab, and `source` for the footer ("By Zhe Li. <source>").
- **Headings:** `##` sections are numbered "1.", "2." and `###` subsections "2.1", "2.2" by the stylesheet. Never type numbers or other markers into a heading. Sentence case.
- **Text:** one 760 px reading column in IBM Plex Sans, centred on the page. Side notes (`\begin{side}{Label}`, labels like "Math trick · …", "Recall · …", "Check · …") hang in the right margin beside the paragraph they follow. When the window is too narrow for a centred column plus a 320 px margin, the column moves left just enough; below 1140 px the notes become boxes in the text. The problem statement is `\begin{problem}` (between two rules), the key results `\begin{result}` (grey box with a black left rule), and `\next{…}` is an italic lead-in at the end of a section. A symbol table `{: .sym}` comes early. Ordinary paragraphs carry no extra classes.
- **Colour:** black, white and neutral greys only, through the CSS variables (`--ink`, `--mute`, `--rule`, `--panel`, `--bg`), so light and dark mode both work. Curves are told apart by line style (`.val` solid, `.dash` dashed, `.opt` dotted reference line, `.ring` open circle, `.dot` filled point). At most one accent colour, only for the one thing a figure is about (qr-inventory's orange `--path` for the algorithm's iterations), defined in that page's `_style.html`.
- **Figures:** `\begin{figure}{id}` with a `\caption`, numbered "Figure N." automatically. A plot is a `.card` with an `h4` title and a `.fig` holding the `svg`, with a `.legend` above it; two plots side by side go in `.two`. A diagram is an inline SVG in a `.dia-card`. Every `svg` has `role="img"` and an `aria-label`.
- **Lab:** the interactive part is one `\begin{lab}{…}` band (grey) near the end, with its own `##` heading. Controls: `.ctl` with `.sl` sliders (label, value, range), `.tog` checkbox, `button`, `.seg` segmented switch. Readouts: `.stats` tiles. Hints: `{: .note}` lines. Number tables: `class="res"` (right-aligned numbers, `tr.off` greyed). Use `\begin{lab}[wide]{…}` only when more than two plots sit in a row.
- **End of the page:** a short section of takeaways or a summary (after the lab, if there is one), then the footer.
- **A page's `_style.html`** holds only the layout of its own lab (a row of four plots, a plot height, a 3-D drag cursor). It never redefines the palette, fonts, headings, boxes, side notes, tables or legend swatches; if a page needs a new general component, add it to `gallery-page.css` for every page.

### Setting up the writing environment on a new Mac

Zhe writes pages with `write-blog <slug>`: VS Code opens `_models/` with the text on the left and the live page in VS Code's integrated browser on the right, reloading on every save. To set this up on another Mac, do these steps in order and check each one. Only macOS is supported (the scripts use `lsof`, BSD `stat` and `date`).

1. **Repo.** If it isn't cloned yet: `git clone https://github.com/BambooSticker/bamboosticker.github.io ~/Documents/website`. Any location works; the scripts find the repo from their own path.
2. **Ruby.** `brew install ruby` (Homebrew Ruby, not the system one). Then, in the repo: `PATH="$(brew --prefix ruby)/bin:$PATH" bundle install`. `bin/preview` puts Homebrew Ruby on the PATH by itself (`/opt/homebrew` on Apple silicon, `/usr/local` on Intel).
3. **Command-line tools the scripts use:** `python3`, `zip`, `lsof` and `realpath` (all present on macOS 13+ with the Xcode command line tools: `xcode-select --install` if `python3` is missing). Jupyter and ImageMagick are not needed for the preview: `_config_dev.yml` skips the notebook pages and turns ImageMagick off.
4. **VS Code** 1.137 or newer, for its integrated browser (older versions fall back to Simple Browser). Its `code` command must be on the PATH: in VS Code, run *Shell Command: Install 'code' command in PATH* from the command palette. Check with `code --version`.
5. **The `write-blog` command.** `mkdir -p ~/.local/bin && ln -sf "<repo>/bin/write-blog" ~/.local/bin/write-blog`. Make sure `~/.local/bin` is on the PATH of a new terminal (`zsh -lic 'command -v write-blog'`); if not, add `export PATH="$HOME/.local/bin:$PATH"` to `~/.zshrc`.
6. **Preview check.** `bin/preview` in the repo, wait for "Server running", then `curl -s -o /dev/null -w '%{http_code}' http://localhost:4000/gallery/equipartition-heat-capacity/` must print 200, and the page must contain `<svg` and no `class="pending"`. Stop it with `bin/preview --stop`.
7. **First `write-blog` run.** `write-blog` alone must list the pages. `write-blog equipartition-heat-capacity` builds and installs the helper extension `local.gallery-preview` from `.vscode/gallery-preview/` (check: `code --list-extensions --show-versions | grep gallery-preview`), opens VS Code on `_models/`, starts the preview in a terminal called *Gallery preview*, and opens the page on the right. Ask Zhe to confirm the layout; you can't see the screen.

How `write-blog` works, for debugging: `bin/write-blog` creates the page if asked, installs or updates the helper when its `version` in `.vscode/gallery-preview/package.json` changes, stops a preview server that is older than the last change to `_plugins/` or `_config*.yml`, runs `code <repo>/_models`, and then `code --open-url "vscode://local.gallery-preview/open?page=…&root=…&url=…"`. The helper (`extension.js`) opens the `.md` in the left group, starts `bin/preview` if nothing answers on port 4000, and calls `workbench.action.browser.open` with `{url, openToSide: true, reuseUrlFilter: url}`. Editor settings for that window are in `_models/.vscode/settings.json`.

Common problems:

- *Port is in use* when starting the preview: an old server is still running; `bin/preview --stop`, or just `bin/preview`, which stops it first.
- *VS Code asks whether to open a link for an extension that isn't installed*: the helper was installed while VS Code was busy. Run `write-blog <slug>` again, or reload the VS Code window.
- *The browser opens but stays blank*: the first build after starting the server takes a few seconds longer than the page needs to answer; reload the browser tab.
