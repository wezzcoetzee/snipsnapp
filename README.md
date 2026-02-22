# SnipSnapp 🎯 — Markdown Clipper for AI

A Chrome Extension (Manifest V3) that extracts web content as clean Markdown, optimised for pasting into AI agents and LLMs.

## Who It's For

- AI power users who feed web content to ChatGPT, Claude, or other LLMs
- Developers who want clean, token-efficient markdown from any webpage
- Anyone tired of copy-pasting messy HTML into AI tools

## Features

- **🌐 Full Page** — Convert entire page to Markdown via Turndown.js
- **📄 Smart Extract** — Readability.js strips nav/ads/footer first, then converts
- **🎯 Pick Element** — Visual DOM picker: hover to highlight, click to capture
- **📊 Live Token Counter** — Real-time GPT token count with model fit indicators
- **📋 YAML Front-Matter** — Auto-prepends URL, title, and date metadata
- **🔗 Content Toggles** — Strip links and/or images to save tokens
- **🖱️ Context Menu** — Right-click to copy selection or page as Markdown
- **⌨️ Keyboard Shortcut** — `Alt+Shift+M` for instant Smart Extract to clipboard
- **📐 Side Panel UI** — Non-intrusive panel alongside your page

## Screenshots

_Coming soon_

## Installation

1. Clone or download this repo
2. Run `bun install && bun run build`
3. Open Chrome → `chrome://extensions`
4. Enable "Developer mode"
5. Click "Load unpacked" → select the `dist/` folder
6. Click the SnipSnapp icon in your toolbar to open the side panel

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Alt+Shift+M` | Smart Extract → clipboard |
| Configure more at `chrome://extensions/shortcuts` | |

## Tech Stack

- **Vite + CRXJS** — Chrome extension build tooling
- **React 18** — Side panel UI
- **TypeScript** — Type safety throughout
- **Tailwind CSS** — Utility-first styling
- **Turndown.js** — HTML → Markdown conversion
- **@mozilla/readability** — Content extraction (like Firefox Reader View)
- **gpt-tokenizer** — Client-side GPT token counting

## Development

```bash
bun install
bun run dev    # Dev mode with hot reload
bun run build  # Production build → dist/
```

## Architecture

```
src/
├── background/     # Service worker (shortcuts, context menus)
├── content/        # Content scripts (extraction, element picker)
├── sidepanel/      # React side panel UI
├── lib/            # Shared utilities (markdown, tokens, metadata)
└── types/          # TypeScript type definitions
```

## License

MIT
