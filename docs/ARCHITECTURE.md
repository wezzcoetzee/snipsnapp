# Architecture

## Three-Context Model

SnipSnapp runs in three isolated Chrome Extension contexts that communicate exclusively through `chrome.runtime` messaging.

```
┌─────────────────┐     chrome.tabs.sendMessage     ┌──────────────────┐
│   Side Panel    │ ──────────────────────────────→ │  Content Script  │
│   (React UI)    │ ←─────────────────────────────  │  (per tab)       │
└─────────────────┘     synchronous response        └──────────────────┘
                                                           │
                                                           │ ELEMENT_SELECTED
                                                           ▼
                                                    ┌──────────────────┐
                                                    │  Service Worker  │
                                                    │  (background)    │
                                                    └──────────────────┘
                                                           │
                                            chrome.runtime.sendMessage
                                            (result → Side Panel)
```

### Service Worker (`src/background/index.ts`)

Single file. Responsibilities:
- Registers two context menu items: "Copy selection as Markdown" and "Copy page as Markdown"
- Opens side panel on extension icon click
- Handles `Alt+Shift+M` keyboard shortcut → smart extract → clipboard
- Relays picker results: receives `ELEMENT_SELECTED` from content script, sends `EXTRACT_SELECTION` back, forwards result to side panel

### Content Scripts (`src/content/`)

Injected into every page at `document_idle`. Three files:
- `index.ts` — Message listener, dispatches to extractor/picker
- `extractor.ts` — Three extraction functions: `extractFullPage`, `extractSmart`, `extractElement`
- `picker.ts` — Visual element picker with hover highlight (blue border), click capture, Escape to cancel

### Side Panel (`src/sidepanel/`)

React application rendered in Chrome's side panel. Entry point: `index.html` → `main.tsx` → `App.tsx`.

## Message Flows

### Direct Extraction (Side Panel initiated)
1. User clicks Full Page / Smart in side panel
2. `useExtraction` sends `EXTRACT_FULL_PAGE` or `EXTRACT_SMART` to active tab
3. Content script extracts, converts to markdown, responds synchronously
4. Side panel displays result and token count

### Picker Flow
1. User clicks Pick in side panel
2. Side panel sends `ACTIVATE_PICKER` to content script
3. User hovers (blue highlight) and clicks an element
4. Content script sends `ELEMENT_SELECTED { html }` to service worker
5. Service worker sends `EXTRACT_SELECTION { html }` back to same tab's content script
6. Content script converts HTML to markdown, responds
7. Service worker relays result to side panel via `chrome.runtime.sendMessage`

### Keyboard Shortcut (`Alt+Shift+M`)
1. Service worker receives `smart-extract` command
2. Sends `EXTRACT_SMART` to active tab's content script
3. Writes markdown to clipboard via `chrome.scripting.executeScript`
4. Side panel is not involved

### Context Menu
- "Copy page as Markdown" — same as keyboard shortcut flow
- "Copy selection as Markdown" — captures selection HTML via `executeScript`, sends `EXTRACT_SELECTION` to content script, writes result to clipboard

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Runtime | Chrome Extension Manifest V3 | — |
| UI Framework | React | 18.3 |
| Styling | Tailwind CSS | 3.4 |
| Build | Vite + @crxjs/vite-plugin | 5.4 / 2.0.0-beta.28 |
| HTML→Markdown | Turndown | 7.2 |
| Content Extraction | @mozilla/readability | 0.5 |
| Token Counting | gpt-tokenizer | 2.8 |
| Language | TypeScript | 5.7 |

## Build Pipeline

```
manifest.json → @crxjs/vite-plugin → Vite → dist/
```

CRXJS reads `manifest.json` directly, handles:
- Content script injection and registration
- Service worker bundling
- Side panel HTML entry point
- HMR during development (content scripts hot-reload)

Production output goes to `dist/`, loaded as unpacked extension in Chrome.

## Permissions

```json
["activeTab", "scripting", "contextMenus", "sidePanel", "clipboardWrite"]
```

- `activeTab` — access current tab for extraction
- `scripting` — `executeScript` for clipboard writes and selection capture
- `contextMenus` — right-click menu items
- `sidePanel` — Chrome side panel API
- `clipboardWrite` — write markdown to clipboard from service worker context
