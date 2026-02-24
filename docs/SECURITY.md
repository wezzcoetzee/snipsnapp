# Security

## The No-Backend Security Model

SnipSnapp makes zero network requests. There is no backend, no API calls, no analytics, no telemetry. All processing happens client-side in the browser. The absence of a backend is the security story.

## Extension Permissions

```json
["activeTab", "scripting", "contextMenus", "sidePanel", "clipboardWrite"]
```

| Permission | Why | Risk |
|-----------|-----|------|
| `activeTab` | Read current tab for extraction | Scoped to active tab only, not `<all_urls>` host permission |
| `scripting` | `executeScript` for clipboard writes and selection capture | Can execute in active tab context |
| `contextMenus` | Register right-click menu items | No security impact |
| `sidePanel` | Open Chrome side panel | No security impact |
| `clipboardWrite` | Write markdown to clipboard from service worker | Overwrites clipboard content |

## Content Script Injection

Content scripts match `<all_urls>` and run at `document_idle`. They have access to the page DOM but run in an isolated world — they cannot access page JavaScript variables or be accessed by page scripts.

## Data Flow

1. Content script reads DOM (`document.body.outerHTML` or Readability parse)
2. Converts HTML → Markdown in the content script context
3. Returns markdown string via Chrome messaging
4. Side panel displays it / clipboard receives it
5. No data leaves the browser

## No Data Exfiltration Vectors

- No `fetch` or `XMLHttpRequest` calls anywhere in the codebase
- No `<img>` or `<script>` tags that could phone home
- No `chrome.storage.sync` (which syncs to Google account)
- No third-party scripts loaded at runtime
