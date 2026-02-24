# Core Beliefs

## Client-Side Only

The extension never makes network requests. All processing — HTML parsing, Readability extraction, Turndown conversion, token counting — happens in the browser. There is no backend, no API, no analytics endpoint. This is a deliberate architectural constraint, not a temporary limitation.

## Zero Config

No settings page. No onboarding. Install → click → get markdown. The three toggles (YAML, Links, Images) are session-level preferences with sensible defaults (all on). No persistence of user preferences across sessions.

## Minimal Dependencies

Five runtime dependencies, all doing one thing well:

| Dependency | Purpose |
|-----------|---------|
| `react` + `react-dom` | Side panel UI |
| `turndown` | HTML → Markdown |
| `@mozilla/readability` | Article extraction |
| `gpt-tokenizer` | Token counting |

No state management library. No component library. No routing. No CSS-in-JS.

## Single Purpose

SnipSnapp does one thing: convert web content to markdown for LLM consumption. It is not a general-purpose clipper, not a bookmark manager, not a read-later app. Every feature serves the extract → copy → paste workflow.
