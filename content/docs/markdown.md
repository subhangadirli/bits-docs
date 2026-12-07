---
title: Markdown & components
description: Showcase of callouts, synced tabs, highlighted code blocks, tables, and footnotes.
section: Reference
order: 5
layout: doc
edit_path: docs/markdown.md
---

# Markdown & components

Every Plombir Markdown feature is styled to match the `bits-docs` monochrome surface palette in both dark and light modes.

## Callouts

> [!NOTE]
> Neutral note callouts sit softly on `--muted` with subtle 10% borders.

> [!TIP]
> Tips highlight helpful shortcuts without breaking visual calm.

> [!WARNING]
> Warning callouts use `--tertiary` borders and titles to draw attention to operational gotchas.

> [!CAUTION]
> Caution callouts use `--destructive` styling for irreversible actions.

## Synced tabs

Tabs sharing the same `group` attribute stay synchronized across the entire documentation site via `localStorage` and support `ArrowLeft`, `ArrowRight`, `Home`, and `End` keys:

:::tabs group="install"
:::tab Remote theme (recommended)
```yaml
remote_theme: subhangadirli/bits-docs@v1.0.0
```
:::tab Local theme
```bash
plombir theme add subhangadirli/bits-docs
```
:::tab Starter template
```bash
plombir new my-docs --template subhangadirli/bits-docs
```
:::

## Code blocks

Fenced code blocks get build-time syntax highlighting, optional file title headers, and one-click copy buttons:

```crystal title="example.cr"
module Example
  def self.greet(name : String) : String
    "Hello, #{name}!"
  end
end
```

## Keyboard shortcuts and footnotes

Press `Ctrl K` (or `/`) from any page to open the search dialog[^1]. Heading anchors appear on hover next to every `h2`, `h3`, and `h4`.

[^1]: Search runs completely client-side against Plombir's build-time `/search.json` index — no external search service required.
