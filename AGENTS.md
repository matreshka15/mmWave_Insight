# mmWave Insight — Agent Instructions

**mmWave Insight** is a bilingual (Chinese/English) MkDocs-Material documentation site covering mmWave radar theory, FMCW signal processing, and TI IWR1443 hardware development. Deployed to GitHub Pages at <https://matreshka15.github.io/mmWave_Insight/>.

## Quick Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Local preview (live-reload)
mkdocs serve

# Strict build + automated quality & China-network verification
mkdocs build --strict
python3 scripts/verify_site.py

# Deploy to GitHub Pages
mkdocs gh-deploy
```

## Repo Structure

| Path | Purpose |
|---|---|
| `mkdocs.yml` | Site config, nav tree, extensions, plugins |
| `docs/` | All Markdown content pages |
| `docs/stylesheets/extra.css` | Custom CSS overrides |
| `docs/javascripts/` | MathJax + Mermaid lazy-loaders, page-loader, and bundled libs (`tex-svg.js`, `mermaid.min.js`) |
| `docs/images/` | Figures and diagrams |
| `overrides/main.html` | Custom font stack fallback & first-load splash overlay |
| `scripts/verify_site.py` | Automated CI/local check for links, assets, security, and Mainland China zero-CDN guarantee |

## Content Sections

Defined in the `nav` block of `mkdocs.yml`:

- `radar-basics/` — Overview (`overview.md`), radar equation (`radar-equation.md`), Doppler effect (`doppler-effect.md`)
- `mmwave/` — FMCW modulation (`fmcw.md`), signal processing (`signal-processing.md`), target detection (`target-detection.md`), MIMO & DOA (`mimo-doa.md`), advanced topics (`advanced-topics.md`)
- `iwr1443/` — IWR1443 hardware (`hardware.md`), development environment (`development.md`)
- Root-level pages — Home (`index.md`), interactive playground (`interactive-playground.md`), exercises (`exercises.md`), image gallery (`image-gallery.md`), references (`references.md`), glossary (`glossary.md`), contributing (`contributing.md`), changelog (`changelog.md`)

## Writing Conventions

- **Language**: Chinese is primary; technical terms may include English in parentheses.
- **Math**: Use `pymdownx.arithmatex` (`$...$` inline, `$$...$$` block). MathJax renders via local `docs/javascripts/libs/tex-svg.js` lazy-loaded by `docs/javascripts/mathjax.js`.
- **Diagrams**: Use fenced ` ```mermaid ``` ` blocks. Mermaid is bundled locally at `docs/javascripts/libs/mermaid.min.js` with `securityLevel: "antiscript"`.
- **Admonitions**: Use `!!! tip`, `!!! info`, `!!! abstract`, `!!! warning`, `??? question` in `docs/`; in root `README.md`, use GitHub Alerts (`> [!TIP]`, `> [!NOTE]`).
- **Markdown inside HTML**: Always add `markdown` attribute (e.g., `<div align="center" markdown>`) whenever placing Markdown links/buttons inside raw HTML tags.
- **Cross-links**: Use relative Markdown links (`../radar-basics/overview.md`), not site-root paths.

## Adding a New Page

1. Create `docs/<section>/<page>.md`.
2. Add an entry to the `nav` block in `mkdocs.yml` and sync `README.md` / `AGENTS.md`.
3. Run `mkdocs build --strict && python3 scripts/verify_site.py` before committing.

## Key Configuration & China-Network Rules

- **Zero external CDNs**: Keep `font: false` in `mkdocs.yml` and bundle all JS/CSS/images locally. Do not introduce external CDN URLs (`googleapis`, `jsdelivr`, `unpkg`, `cdnjs`, `polyfill.io`).
- **Mermaid fence**: Keep `minify_html: false` in `mkdocs.yml` and `name: mermaid` in `pymdownx.superfences`; do not add `mermaid.min.js` to `extra_javascript`.
- **Git hygiene**: Never commit `.cache/` or `site/` build artifacts; keep only `.github/workflows/deploy.yml` as the single Pages deploy workflow.

## Relevant Docs

- [README.md](README.md) — Project overview and content map
- [mkdocs.yml](mkdocs.yml) — Full site configuration
- [MkDocs Material docs](https://squidfunk.github.io/mkdocs-material/) — Theme reference
