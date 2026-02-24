# Reliability

## Current State: No Monitoring

There is no error tracking, crash reporting, or monitoring. Errors in the content script are silently swallowed. Errors in the side panel crash the React tree with no error boundary.

## Known Failure Modes

### Content Script Injection Failures
Content scripts cannot run on:
- `chrome://` pages
- `chrome-extension://` pages
- Chrome Web Store (`chromewebstore.google.com`)
- Pages loaded before extension installation (until tab reload)

No user-facing error message is shown for these cases.

### Readability Failures
`@mozilla/readability` returns `null` when it can't extract article content. The code falls back to `document.body.outerHTML`, which may produce noisy markdown. This is silent — the user sees markdown but doesn't know it's the fallback path.

### Picker Edge Cases
The picker highlights any DOM element but some elements produce poor markdown (e.g., deeply nested layout divs, SVG containers, iframes).

### Clipboard Write Failures
`navigator.clipboard.writeText` requires a secure context and user gesture. `chrome.scripting.executeScript` clipboard writes may fail if the page has restrictive CSP, though this is rare in practice.

## No Graceful Degradation

The extension operates in all-or-nothing mode. If the content script fails, nothing happens. If extraction produces garbage markdown, it's displayed without warning. There is no retry logic, no fallback UI, and no error messaging.
