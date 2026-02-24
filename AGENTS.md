# AGENTS.md

## What is SnipSnapp?

Chrome Extension (Manifest V3) that converts web pages to clean Markdown for pasting into LLMs. Zero backend, zero config, entirely client-side.

## Commands

```bash
bun install          # Install dependencies
bun run dev          # Dev mode with HMR (CRXJS)
bun run build        # Production build → dist/
```

No test runner or linter is configured.

After `bun run build`, load `dist/` as an unpacked extension at `chrome://extensions` (Developer mode).

## Architecture

Three execution contexts communicate via `chrome.runtime` messaging:

| Context | Location | Role |
|---------|----------|------|
| Service Worker | `src/background/index.ts` | Keyboard shortcuts (`Alt+Shift+M`), context menus, side panel lifecycle, message relay |
| Content Scripts | `src/content/` | Injected into every page. `extractor.ts` does full-page/Readability extraction. `picker.ts` implements visual DOM element picker |
| Side Panel | `src/sidepanel/` | React UI. Triggers extractions, displays markdown, counts tokens |

Shared libraries in `src/lib/`:

| Module | Purpose |
|--------|---------|
| `markdown.ts` | Turndown wrapper with link/image stripping |
| `readability.ts` | Mozilla Readability wrapper |
| `tokens.ts` | Client-side token counting via gpt-tokenizer |
| `metadata.ts` | YAML front-matter generation |

## Message Protocol

Defined in `src/types/index.ts` as the `Message` union type:

```
EXTRACT_FULL_PAGE    Side Panel → Content Script
EXTRACT_SMART        Side Panel → Content Script (or Service Worker → Content Script)
ACTIVATE_PICKER      Side Panel → Content Script
CANCEL_PICKER        Side Panel → Content Script
ELEMENT_SELECTED     Content Script → Service Worker (picker result)
EXTRACT_SELECTION    Service Worker → Content Script (from picker or context menu)
EXTRACTION_RESULT    Content Script → caller (response payload: markdown, title, url)
```

**Side Panel → Content Script**: `useExtraction` sends messages directly to the active tab. Content script responds synchronously.

**Picker flow**: Content Script sends `ELEMENT_SELECTED` → Service Worker forwards `EXTRACT_SELECTION` back → relays result to Side Panel via `chrome.runtime.sendMessage`.

**Keyboard shortcut / context menu**: Service Worker sends extraction messages directly, writes result to clipboard via `chrome.scripting.executeScript` (bypasses side panel).

## Key Types

```typescript
type CaptureMode = 'full-page' | 'smart' | 'pick'

interface ExtractionOptions {
  includeFrontMatter: boolean
  includeLinks: boolean
  includeImages: boolean
}

interface TokenInfo {
  count: number
  color: 'green' | 'yellow' | 'red'
  fits: string[]
}
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Chrome Extension Manifest V3 |
| UI | React 18 + Tailwind CSS 3 |
| Build | Vite 5 + @crxjs/vite-plugin |
| Markdown | Turndown 7 |
| Readability | @mozilla/readability |
| Tokens | gpt-tokenizer |
| Language | TypeScript 5 |
| Package Manager | Bun |

## Coding Conventions

- TypeScript strict mode
- Named exports over defaults (except `App.tsx`)
- Components are small, single-purpose, props-driven
- No state management library — React hooks only
- All cross-context communication via Chrome messaging API
- Tailwind for styling, CSS variables for theming
- Monospace font throughout

## Directory Structure

```
src/
├── background/index.ts       # Service worker
├── content/
│   ├── index.ts              # Message listener
│   ├── extractor.ts          # Extraction logic
│   └── picker.ts             # DOM element picker
├── sidepanel/
│   ├── index.html
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles.css
│   ├── hooks/
│   │   ├── useExtraction.ts
│   │   └── useTokenCount.ts
│   └── components/
│       ├── ModeSelector.tsx
│       ├── ToggleBar.tsx
│       ├── TokenCounter.tsx
│       ├── MarkdownPreview.tsx
│       └── ActionBar.tsx
├── lib/
│   ├── markdown.ts
│   ├── readability.ts
│   ├── tokens.ts
│   └── metadata.ts
└── types/index.ts
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Frontend](docs/FRONTEND.md)
- [Design](docs/DESIGN.md)
- [Product Sense](docs/PRODUCT_SENSE.md)
- [Security](docs/SECURITY.md)
- [Reliability](docs/RELIABILITY.md)
- [Quality Score](docs/QUALITY_SCORE.md)
- [Plans](docs/PLANS.md)
- [Product Specs](docs/product-specs/index.md)
- [Design Docs](docs/design-docs/index.md)
- [Tech Debt](docs/exec-plans/tech-debt-tracker.md)
