# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun install          # Install dependencies
bun run dev          # Dev mode with HMR (CRXJS)
bun run build        # Production build → dist/
```

No test runner or linter is configured.

## Loading the Extension

After `bun run build`, load `dist/` as an unpacked extension at `chrome://extensions` (Developer mode).

## Architecture

SnipSnapp is a Chrome Extension (Manifest V3) that converts web pages to clean Markdown for pasting into LLMs.

**Three execution contexts communicate via `chrome.runtime` messaging:**

- **Service Worker** (`src/background/`) — Handles keyboard shortcuts (`Alt+Shift+M`), context menu registration, and side panel lifecycle. Orchestrates extraction by sending messages to content scripts.
- **Content Scripts** (`src/content/`) — Injected into every page. `extractor.ts` handles full-page and Readability-based extraction. `picker.ts` implements the visual DOM element picker (hover highlight, click capture).
- **Side Panel** (`src/sidepanel/`) — React UI that triggers extractions and displays results. `useExtraction` hook manages the extraction→markdown→token-count pipeline. Components are small and single-purpose.

**Shared libraries** (`src/lib/`) — `markdown.ts` wraps Turndown with link/image stripping options. `readability.ts` wraps Mozilla Readability. `tokens.ts` uses gpt-tokenizer for client-side token counting. `metadata.ts` generates YAML front-matter.

**Build tooling** — Vite + `@crxjs/vite-plugin` processes `manifest.json` directly, handling content script injection and HMR during development.

## Key Types

`src/types/index.ts` defines the message protocol between contexts and extraction mode types (`full-page`, `smart`, `pick-element`).
