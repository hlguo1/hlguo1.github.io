# Haolin Guo — Personal Website

Live site: **https://hlguo1.github.io**

Personal site of Haolin Guo, Software Engineer at Meta AI (post-training) and
Columbia University B.A. Computer Science. The through-line: *reliable AI/ML
systems* — verifiable post-training, measurement-grounded ML for science, and
auditable AI for business.

Built with [Jekyll](https://jekyllrb.com) (GitHub Pages) on a heavily customized
[Academic Pages](https://academicpages.github.io) foundation.

## Run locally

With Docker (no local Ruby needed):

```bash
docker compose up          # serves http://localhost:4000
```

Or with a local Ruby ≥ 3.2 + Bundler:

```bash
bundle install
bundle exec jekyll serve -l -H localhost   # http://localhost:4000
```

Production build check:

```bash
bundle exec jekyll build   # outputs to _site/
```

## Structure

| Path | What it is |
|---|---|
| `_pages/about.md` | Homepage (hero, agenda, timeline, selected publications, Omni-One spotlight) — rendered with `_layouts/home.html` |
| `_publications/` | Publication records (front matter drives the publications page + homepage grid) |
| `_portfolio/` | Portfolio entries (Omni-One) |
| `_data/cv.json` | Single source for the CV page (`/cv/`) |
| `_data/navigation.yml` | Header navigation |
| `_sass/layout/_custom.scss` | The custom design system (tokens live in `_sass/theme/_default_*.scss`) |
| `assets/js/site-enhancements.js` | Progressive enhancements: reading progress, scroll reveal, publication search/filter |
| `assets/js/main.min.js` | Template JS bundle (jQuery stack). Rebuild with `npm run build:js` after editing `assets/js/_main.js` |

## Editing

- **Publications:** add a Markdown file to `_publications/` with `title`,
  `date`, `venue`, `citation`, `category` (`manuscripts`/`conferences`/`books`)
  front matter. It appears on `/publications/` and in counts automatically.
- **CV:** edit `_data/cv.json`.
- **Design:** colors/type in `_sass/theme/_default_light.scss` /
  `_default_dark.scss` + `_sass/_themes.scss`; component styles in
  `_sass/layout/_custom.scss` (loaded last, so it wins over the template).
- **Files (PDFs etc.):** drop into `files/`, link as `/files/<name>`.

## Notes

- Dark mode follows the OS by default and remembers an explicit toggle
  (`localStorage['theme']`); an inline script in `_includes/head.html` applies
  it before first paint to avoid flashing.
- No analytics, no tracking cookies.
