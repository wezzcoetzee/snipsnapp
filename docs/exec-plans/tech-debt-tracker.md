# Tech Debt Tracker

## No Tests

No test runner is configured. No unit tests, integration tests, or e2e tests exist. The extraction logic (`extractor.ts`, `markdown.ts`, `readability.ts`) and token counting (`tokens.ts`) are all pure-function-heavy and highly testable.

## No Linter

No ESLint, Biome, or other linter configured. TypeScript compiler is the only static analysis.

## No CI/CD

No GitHub Actions, no automated builds, no automated deployment. Manual `bun run build` → load unpacked.

## No Error Boundaries

The React side panel has no error boundaries. A rendering error in any component crashes the entire panel. Content script errors are silently swallowed — if the content script fails to inject or throws during extraction, the side panel gets no response and the loading state may hang.

## Silent Content Script Failures

Content scripts fail silently on:
- Chrome internal pages (`chrome://`, `chrome-extension://`)
- Web Store pages
- Pages where the extension doesn't have permission
- Pages that loaded before the extension was installed (requires tab reload)

There is no user-facing error message for any of these cases. The side panel shows a loading state that never resolves, or simply nothing happens.

## No Options Persistence

Toggle states (YAML, Links, Images) reset to defaults on every side panel open. No `chrome.storage` usage.

## Token Counter Approximation

Token counting uses gpt-tokenizer (GPT-4 tokenizer). This is an approximation for non-OpenAI models (Claude, Gemini, Llama). Actual token counts will differ by model.
