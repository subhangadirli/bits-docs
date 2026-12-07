---
title: Configuration
description: Reference for theme_config keys, _data/sidebar.yml, and page frontmatter.
section: Reference
badge: Reference
order: 4
layout: doc
edit_path: docs/configuration.md
---

# Configuration

All theme defaults live in `theme.yml` and are overridden under `theme_config:` in `plombir.yml`.

## `theme_config` reference

| Key | Default | Description |
|---|---|---|
| `lang` | `"en"` | `<html lang="...">` attribute |
| `branding.title` | `"Bits Docs"` | Wordmark text in header and footer |
| `branding.subtitle` | `"docs"` | Muted suffix beside the wordmark |
| `branding.logo` | `"/assets/bits-docs-logo.svg"` | Logo asset URL (passed through `asset_url`) |
| `branding.description` | `"..."` | Short summary in the footer brand column |
| `appearance.default_mode` | `"dark"` | Initial mode before user toggle: `dark`, `light`, or `system` |
| `typography.font_url` | `""` | Optional stylesheet URL loaded before `bits-docs.css` |
| `typography.sans` | Inter / system-ui | Body font family stack |
| `typography.mono` | system monospace | Code font family stack |
| `links.github` | repo URL | GitHub icon link in header (omit or blank to hide) |
| `hero.eyebrow` | `"Documentation"` | Uppercase label above the homepage `<h1>` |
| `hero.headline` | `"Own your docs."` | Homepage hero headline |
| `hero.tagline` | `"..."` | Homepage hero subtitle |
| `hero.primary_label` / `primary_url` | Get started | Primary CTA button on the homepage |
| `hero.secondary_label` / `secondary_url` | Introduction | Secondary CTA button on the homepage |
| `edit.base_url` | `""` | Base edit URL (combined with frontmatter `edit_path:`) |
| `footer.copyright` | `"© 2026 Bits Docs"` | Centered footer copyright string |
| `footer.groups` | 3 link columns | List of `{label, links: [{label, url, external}]}` groups |

## Navigation (`_data/sidebar.yml`)

One YAML file drives the collapsible sidebar, mobile drawer, homepage chapter cards, all-pages index, and prev/next pager:

```yaml title="_data/sidebar.yml"
- title: Getting started
  description: Install and ship your first docs site.
  url: /docs/introduction/
  count: 2 pages
  items:
    - title: Introduction
      url: /docs/introduction/
    - title: Quick start
      url: /docs/quick-start/
```

## Doc page frontmatter

```yaml
---
title: Page title
description: One-line summary shown under the title and in SEO tags.
section: Getting started   # optional uppercase eyebrow
badge: beta                # optional pill beside the title
order: 1                   # collection sort order
layout: doc
edit_path: docs/page.md    # optional suffix appended to theme.edit.base_url
---
```
