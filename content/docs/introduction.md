---
title: Introduction
description: What Bits Docs is, why it exists, and what comes built in with zero Node.js toolchain.
section: Getting started
order: 1
layout: doc
edit_path: docs/introduction.md
---

# Introduction

**Bits Docs** (`bits-docs`) is a dark, minimal documentation theme and starter template for [Plombir](https://github.com/subhangadirli/plombir), styled with the Bits UI neutral monochrome palette. It brings a calm, high-contrast reading experience — sticky sidebar accordions, right-hand table of contents with scroll-spy, instant `Ctrl K` / `⌘ K` full-text search, and crisp dark/light switching — compiled to pure static HTML in a few milliseconds.

## Highlights

- **Zero JavaScript runtime or bundler:** plain HTML, CSS custom properties, and a tiny progressive script (`bits-docs.js`).
- **Dark-first monochrome palette:** deep `#0d0d0d` dark surface and crisp `#ffffff` light mode with no flash of unstyled theme on load.
- **Dual-purpose package:** install it as an upgradeable Plombir theme (`theme:` or `remote_theme:`) or scaffold a complete site with `plombir new --template`.
- **Single source of navigation:** `_data/sidebar.yml` powers the desktop sidebar, mobile drawer, homepage chapter cards, all-pages index, and sequential previous/next pager.

## Requirements

- [Plombir](https://github.com/subhangadirli/plombir) `>= 1.2.0`
- Git (only when using `plombir theme add`, `remote_theme:`, or Git `--template` scaffolding)

> [!TIP]
> Ready to try it? Continue to the [Quick start](/docs/quick-start/) guide to install `bits-docs` in under a minute.
