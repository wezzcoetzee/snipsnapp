# Product Specs

## Feature Catalog

| Feature | Entry Point | Implementation | Status |
|---------|-------------|----------------|--------|
| Full Page Extraction | ModeSelector → `full-page` | `extractor.ts:extractFullPage` — converts `document.body` via Turndown | Shipped |
| Smart Extraction | ModeSelector → `smart`, `Alt+Shift+M`, context menu | `extractor.ts:extractSmart` — Readability first, falls back to full body | Shipped |
| Element Picker | ModeSelector → `pick` | `picker.ts` — hover highlight + click capture → `ELEMENT_SELECTED` message flow | Shipped |
| Selection Copy | Context menu → "Copy selection as Markdown" | Service worker captures `window.getSelection()` HTML via `executeScript`, sends `EXTRACT_SELECTION` | Shipped |
| Markdown Conversion | All extraction paths | `lib/markdown.ts` — Turndown with ATX headings, fenced code blocks, dash bullets. Optional link/image stripping | Shipped |
| YAML Front Matter | Toggle in side panel | `lib/metadata.ts` — generates `url`, `title`, `date` block | Shipped |
| Token Counting | Automatic after extraction | `lib/tokens.ts` — gpt-tokenizer encode, color-coded display, model fit list | Shipped |
| Copy to Clipboard | ActionBar button, keyboard shortcut, context menu | `navigator.clipboard.writeText` (side panel) or `executeScript` (service worker) | Shipped |
| Download as .md | ActionBar button | Blob URL → programmatic `<a>` click → `clip.md` | Shipped |
| Keyboard Shortcut | `Alt+Shift+M` | `commands` in manifest → service worker `onCommand` | Shipped |
| Context Menus | Right-click | Two entries: "Copy selection as Markdown", "Copy page as Markdown" | Shipped |

All features are v1 complete. No features are in development or planned.
