---
title: Customization
description: Override theme tokens, fonts, layout hooks, and components without forking Bits Docs.
section: Customization
order: 3
layout: doc
edit_path: docs/customization.md
---

# Customization

When using `bits-docs` via `theme:` or `remote_theme:`, Plombir layers your site's files directly on top of the theme. You only add the files or keys you want to change.

## Branding and appearance

Override any subset of `theme.yml` defaults under `theme_config:` in `plombir.yml` — nested mappings deep-merge automatically:

```yaml title="plombir.yml"
theme: bits-docs
theme_config:
  branding:
    title: Acme
    subtitle: docs
    logo: /assets/logo.svg
  appearance:
    default_mode: system # dark | light | system
  links:
    github: https://github.com/acme/project
```

## Custom CSS tokens and fonts

Create `layouts/head_custom.html` in your site to inject self-hosted fonts, override HSL color variables, or add analytics without touching `layouts/base.html`:

```html title="layouts/head_custom.html"
<style>
  :root {
    --font-sans: "Inter Variable", system-ui, sans-serif;
  }
  .dark {
    --background: 220 15% 6%;
    --background-alt: 220 15% 9%;
  }
</style>
```

You can also point `theme_config.typography.font_url` at a stylesheet URL (or self-hosted CSS file under `/assets/`), and override `theme_config.typography.sans` / `mono`.

## Extension hooks and overrides

| Site path | Effect |
|---|---|
| `layouts/head_custom.html` | Appended inside `<head>` right after `bits-docs.css` |
| `layouts/body_end.html` | Appended right before `</body>` |
| `layouts/header.html` | Replaces the sticky top navigation bar |
| `layouts/footer.html` | Replaces the site footer |
| `components/ChapterCard.html` | Replaces the homepage chapter card markup |
| `assets/bits-docs-logo.svg` | Replaces the default brand mark automatically |

> [!TIP]
> During `plombir dev`, editing `plombir.yml` or any file inside `themes/` triggers an automatic rebuild and live reload.
