# jk-docs

Dark, minimal, fast documentation theme and starter template for [Plombir](https://github.com/subhangadirli/plombir) (`>= 1.2.0`), ported from the clean monochrome design system of [docs.omicron.blog](https://docs.omicron.blog/).

Zero Node.js, zero Tailwind build step, zero framework runtime — pure static HTML, CSS custom properties, and a tiny progressive script.

## Features

- **Dark-first monochrome design** (`#0d0d0d` dark / `#ffffff` light) with no-FOUC theme toggle and `dark | light | system` default mode
- **3-column documentation shell:** sticky collapsible accordion sidebar, centered reading column with prev/next pager and edit link, sticky right-hand "On this page" TOC with `IntersectionObserver` scroll-spy
- **Landing page:** centered hero with logo & CTAs, chapter card grid, and multi-column All Pages index driven from `_data/sidebar.yml`
- **Instant full-text search:** `Ctrl K` / `⌘ K` / `/` modal dialog + dedicated `/search/` page over Plombir's `/search.json`
- **Rich technical Markdown:** callouts (`NOTE`/`TIP`/`WARNING`/`CAUTION`), cross-page synced WAI-ARIA `:::tabs`, build-time syntax highlighting with one-click copy buttons, responsive tables, heading anchors, footnotes, and custom `404.html`
- **Customizable via `theme_config:`** and layout hooks (`layouts/head_custom.html`, `layouts/body_end.html`)

## Quick start

### Option 1: Remote theme (recommended)

In your site's `plombir.yml`:

```yaml
site:
  title: My Docs
  description: Documentation for my project.
  url: https://docs.example.com

remote_theme: subhangadirli/jk-docs

theme_config:
  branding:
    title: My Project
    subtitle: docs
  hero:
    headline: Build fast.
```

### Option 2: Local theme

```bash
plombir theme add subhangadirli/jk-docs
```

Enable it in `plombir.yml`:

```yaml
theme: jk-docs
```

### Option 3: Starter template

Scaffold a complete docs site from this repo:

```bash
plombir new my-docs --template subhangadirli/jk-docs
cd my-docs
plombir dev
```

## Customization

- **Settings:** override any key from `theme.yml` under `theme_config:` in `plombir.yml` (deep-merged recursively).
- **Navigation:** define chapters and links once in `_data/sidebar.yml`.
- **Hooks:** add `layouts/head_custom.html` or `layouts/body_end.html` in your site to inject custom CSS tokens, fonts, or scripts without forking layouts.
- **File overrides:** drop your own `assets/jk-docs-logo.svg`, `layouts/header.html`, `layouts/footer.html`, or `components/ChapterCard.html` to override the theme layer.

## License

Released into the public domain under [The Unlicense](LICENSE).
