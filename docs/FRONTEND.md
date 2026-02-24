# Frontend

## Overview

The side panel is a React 18 application rendered in Chrome's side panel API. It is the primary UI surface — there is no popup or options page.

## Entry Point

`src/sidepanel/index.html` → `main.tsx` (renders `<App />`) → `App.tsx`

## Component Tree

```
App
├── ModeSelector      Three capture mode buttons (Full Page, Smart, Pick)
├── ToggleBar         Three toggle switches (YAML, Links, Images)
├── TokenCounter      Token count with color indicator and model fit list
├── MarkdownPreview   Raw markdown display in scrollable pre block
└── ActionBar         Copy, Download, Clear buttons (glassmorphism bar)
```

## Components

### `ModeSelector`
Grid of three buttons mapped to `CaptureMode`. Tracks active selection. Disables during loading with pulse animation.

### `ToggleBar`
Three `Toggle` sub-components controlling `ExtractionOptions`. Each toggle uses custom CSS switch styling (not a library).

### `TokenCounter`
Renders only when `count > 0`. Shows colored dot (green/yellow/red based on token count thresholds), count, and which models the content fits within.

Thresholds: green ≤ 4k, yellow ≤ 16k, red > 16k.

### `MarkdownPreview`
Empty state: centered clipboard emoji with instruction text. With content: scrollable `<pre>` block with custom scrollbar styling.

### `ActionBar`
Sticky bottom bar with glassmorphism effect (`backdrop-filter: blur(12px)`). Primary "Copy Markdown" button (green accent), secondary row with Download (.md file) and Clear.

## Hooks

### `useExtraction(options: ExtractionOptions)`
Manages the extraction lifecycle:
- `extract(mode)` — sends Chrome message to content script, stores result
- `clear()` — resets state
- `setResult()` — receives forwarded picker results
- `applyOptions()` — re-processes stored markdown when toggle options change (strips/adds front matter, links, images on the markdown string)

Returns `{ markdown, loading, extract, clear, setResult }`.

### `useTokenCount(text: string)`
Memoized wrapper around `countTokens()`. Returns `TokenInfo { count, color, fits }`.

## State Management

No state management library. All state lives in `App.tsx`:
- `options: ExtractionOptions` — toggle states (`useState`)
- Extraction state managed inside `useExtraction` hook
- Token count derived from markdown via `useTokenCount`

The side panel also listens for `EXTRACTION_RESULT` messages from the service worker (for picker flow results) via a `useEffect` in `App.tsx`.

## CSS System

Tailwind CSS 3 with custom CSS variables defined in `src/sidepanel/styles.css`.

### Theme Variables

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg-primary` | `#0f1117` | Page background |
| `--bg-secondary` | `#161922` | Card/input backgrounds |
| `--bg-tertiary` | `#1c1f2e` | Hover states |
| `--bg-elevated` | `#232738` | Toggle track |
| `--border` | `#2a2e3f` | Default borders |
| `--border-subtle` | `#1e2235` | Section dividers |
| `--text-primary` | `#e4e5eb` | Body text |
| `--text-secondary` | `#8b8fa3` | Labels, secondary text |
| `--text-muted` | `#5c6078` | Hints, disabled text |
| `--accent` | `#34d399` | Primary action (emerald green) |
| `--accent-hover` | `#6ee7b7` | Hover state for accent |
| `--accent-muted` | `rgba(52, 211, 153, 0.12)` | Active mode background |

### Custom CSS Classes

- `.toggle-switch` / `.toggle-track` — Custom checkbox toggle with animated knob
- `.preview-scroll` — Custom thin scrollbar (6px, matches theme)
- `.animate-pulse-subtle` — Gentle opacity pulse for loading states
- `.glass-bar` — Glassmorphism: semi-transparent background + backdrop blur

### Typography

Monospace throughout: `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace`
