---
title: Quick start
description: Install Bits Docs as a local theme, remote_theme, or starter template and build your site.
section: Getting started
order: 2
layout: doc
edit_path: docs/quick-start.md
---

# Quick start

You can use **Bits Docs** (`bits-docs`) in three ways depending on whether you want upstream theme updates or a standalone copy you own outright.

## Choose an installation method

:::tabs group="install"
:::tab Remote theme (recommended)
Add `remote_theme` to `plombir.yml` — Plombir caches it under `.plombir/themes/` automatically so subsequent builds run completely offline:

```yaml title="plombir.yml"
site:
  title: My Docs
  description: Documentation for my project.
  url: https://docs.example.com

remote_theme: subhangadirli/bits-docs@v1.0.0

theme_config:
  branding:
    title: My Project
    subtitle: docs
  hero:
    headline: Build fast.
```

:::tab Local theme
Install into `themes/bits-docs/` so the theme lives alongside your repo and updates only when you run `plombir theme update`:

```bash
plombir theme add subhangadirli/bits-docs
```

Then enable it in `plombir.yml`:

```yaml title="plombir.yml"
theme: bits-docs
```

:::tab Starter template
Scaffold a complete, self-contained documentation site from this repository:

```bash
plombir new my-docs --template subhangadirli/bits-docs
cd my-docs
plombir dev
```
:::

## Build and validate

Run the development server with live reload, or emit a minified production build and validate links, assets, SEO, and search coverage:

```bash
plombir dev
plombir build --strict --minify
plombir check --strict
```

> [!NOTE]
> Every doc page should set `layout: doc`, `title`, and `description` in frontmatter. Add an optional `section:` key for the uppercase eyebrow above the title and `badge:` for status pills such as `beta` or `v2`.

## Next steps

- Tune branding, fonts, and layout hooks in [Customization](/docs/customization/).
- Browse every `theme_config` option in [Configuration](/docs/configuration/).
