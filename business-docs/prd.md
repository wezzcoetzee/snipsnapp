# PRD: SnipSnapp

## Introduction

SnipSnapp is a Chrome extension that converts web pages to clean, LLM-optimised markdown. It solves the daily frustration developers face when feeding web content into AI tools (Cursor, Claude, GPT-4): existing tools dump entire pages with nav bars, footers, and cookie banners, wasting tokens and polluting context windows.

MarkDownload (100k+ users) was banned from the Chrome Web Store in late 2024, leaving a massive vacuum. No existing tool combines visual DOM selection, real-time token counting, and LLM-optimised output. SnipSnapp fills that gap.

**Positioning:** "The markdown clipper built for AI workflows."

**Key differentiator:** Visual DOM picker + real-time token counter. No competitor has both.

## Goals

- Provide three extraction modes (Full Page, Smart Extract, Visual DOM Picker) in a non-intrusive side panel UI
- Show real-time token counts so developers know exactly what fits their context window before pasting
- Output clean, LLM-optimised markdown with configurable YAML front-matter metadata
- Monetise via freemium model: free tier with daily limits, $29 one-time Pro upgrade via LemonSqueezy
- Support all Chromium-based browsers (Chrome, Edge, Brave, Arc) via Manifest V3
- Capture displaced MarkDownload users and LLM power users as primary audience

## User Stories

### US-001: Full page conversion

**Description:** As a developer, I want to convert an entire web page to markdown so that I can paste it into my AI tool's context window.

**Acceptance Criteria:**

- [ ] Clicking "Full Page" in the side panel runs Readability.js on `document.body` and pipes through Turndown.js
- [ ] Output strips nav bars, footers, cookie banners, and ads automatically
- [ ] Resulting markdown is copied to clipboard with a single click
- [ ] Toast notification confirms copy
- [ ] Available to free and Pro users with no daily limit
- [ ] Typecheck passes

### US-002: Smart Extract mode

**Description:** As a developer, I want to extract just the main content of a page so that I get clean markdown without surrounding chrome.

**Acceptance Criteria:**

- [ ] "Smart Extract" button runs Mozilla Readability.js to detect main content
- [ ] Preview of extracted content shown in side panel before committing
- [ ] User can copy or download the result
- [ ] Available to free and Pro users with no daily limit
- [ ] Typecheck passes
- [ ] Verify in browser

### US-003: Visual DOM picker

**Description:** As a developer, I want to hover over any element on a page, see it highlighted, and click to extract just that element as markdown so that I get exactly the content I need without noise.

**Acceptance Criteria:**

- [ ] Activating picker mode overlays a highlight on the DOM element under the cursor
- [ ] Highlight follows mouse movement across elements
- [ ] Clicking captures `element.outerHTML` and converts via Turndown.js
- [ ] Preview appears in side panel with copy/download options
- [ ] Picker mode deactivates cleanly (Escape key or clicking the picker button again)
- [ ] Injected overlays do not trigger recursive hover capture
- [ ] Free users limited to 5 picks per day; Pro users unlimited
- [ ] Typecheck passes
- [ ] Verify in browser

### US-004: Side panel UI

**Description:** As a developer, I want the extension to live in a Chrome side panel so that I can see the page and the markdown output simultaneously.

**Acceptance Criteria:**

- [ ] Extension opens as a Chrome Side Panel (not a popup or new tab)
- [ ] Panel shows three mode buttons: Full Page, Smart Extract, Visual Picker
- [ ] Panel displays markdown preview after extraction
- [ ] Panel includes Copy and Download buttons
- [ ] Panel shows live token count
- [ ] Panel is responsive and usable at narrow widths
- [ ] Typecheck passes
- [ ] Verify in browser

### US-005: Live token counter

**Description:** As a developer, I want to see how many tokens the extracted markdown will consume so that I know if it fits my model's context window before pasting.

**Acceptance Criteria:**

- [ ] Token count displayed in real time as content is extracted or previewed
- [ ] Uses tiktoken-js or gpt-tokenizer (WASM) for accurate counts
- [ ] Color-coded: green < 4k tokens, yellow < 16k, red > 32k
- [ ] Available to both free and Pro users
- [ ] Typecheck passes
- [ ] Verify in browser

### US-006: YAML front-matter

**Description:** As a developer, I want extracted markdown to include YAML front-matter metadata (url, title, date, lang) so that my AI tools have source context.

**Acceptance Criteria:**

- [ ] YAML front-matter block prepended to markdown output by default for Pro users
- [ ] Default template includes: `url`, `title`, `date`, `lang`
- [ ] Template is configurable in extension settings (add/remove/reorder fields)
- [ ] Free users do not get YAML front-matter
- [ ] Typecheck passes

### US-007: Strip toggles

**Description:** As a developer, I want to toggle off links and images in the output so that I can reduce token count when URLs aren't needed.

**Acceptance Criteria:**

- [ ] Toggle switches in side panel: "Include links", "Include images"
- [ ] When links are stripped, anchor text is preserved but href is removed
- [ ] When images are stripped, alt text is preserved but image markdown is removed
- [ ] Token count updates in real time when toggles change
- [ ] Toggle state persists across sessions via `chrome.storage.local`
- [ ] Typecheck passes
- [ ] Verify in browser

### US-008: Copy and download

**Description:** As a developer, I want to copy extracted markdown to clipboard or download it as a `.md` file.

**Acceptance Criteria:**

- [ ] "Copy" button copies markdown to system clipboard
- [ ] "Download" button saves as `[page-title].md`
- [ ] Toast confirmation on successful copy
- [ ] Typecheck passes
- [ ] Verify in browser

### US-009: Right-click context menu

**Description:** As a developer, I want to right-click on selected text, a link, or an image and convert it to markdown so that I can extract content without opening the side panel.

**Acceptance Criteria:**

- [ ] Context menu items: "Copy selection as Markdown", "Copy link as Markdown", "Copy image as Markdown"
- [ ] Selection conversion preserves DOM structure (headers, tables, code blocks)
- [ ] Result copied to clipboard directly
- [ ] Typecheck passes

### US-010: Keyboard shortcuts

**Description:** As a developer, I want keyboard shortcuts to trigger extraction modes so that I can work without clicking.

**Acceptance Criteria:**

- [ ] Default shortcut: Alt+Shift+M opens side panel
- [ ] Shortcuts configurable via Chrome's extension shortcuts settings
- [ ] Typecheck passes

### US-011: License activation

**Description:** As a user who purchased SnipSnapp Pro, I want to enter my license key in the extension so that Pro features unlock.

**Acceptance Criteria:**

- [ ] "Activate Pro" option accessible from side panel settings
- [ ] Input field accepts license key from LemonSqueezy purchase email
- [ ] Extension sends key to Cloudflare Worker proxy, which validates against LemonSqueezy API
- [ ] On valid key: store `{ isPro: true, licenseKey, instanceId, validatedAt }` in `chrome.storage.sync`
- [ ] On invalid key: show specific error message (invalid, activation limit reached, disabled, expired)
- [ ] Pro status syncs across devices via `chrome.storage.sync`
- [ ] Typecheck passes
- [ ] Verify in browser

### US-012: Upgrade prompt

**Description:** As a free user, I want to see an upgrade prompt when I hit the daily pick limit or try a Pro feature so that I know how to unlock it.

**Acceptance Criteria:**

- [ ] Prompt appears when daily pick limit (5) is reached
- [ ] Prompt appears when attempting Pro-only features (YAML, multi-tab)
- [ ] Prompt shows price ($29 one-time) and links to LemonSqueezy checkout
- [ ] "I already have a key" option leads to activation input
- [ ] "Not now" dismisses the prompt
- [ ] Shows "X picks remaining today" as subtle nudge when picks are low
- [ ] Typecheck passes
- [ ] Verify in browser

### US-013: Daily pick limit tracking

**Description:** As a free user, my visual picker usage is limited to 5 picks per day, resetting at midnight.

**Acceptance Criteria:**

- [ ] Pick counter stored in `chrome.storage.local` keyed by ISO date
- [ ] Counter naturally resets daily (no cron needed)
- [ ] Pro users bypass limit entirely (`isPro()` returns Infinity)
- [ ] Old date keys pruned on each write to keep storage clean
- [ ] Typecheck passes

### US-014: Background license re-validation

**Description:** As a Pro user, my license is silently re-validated every 24 hours so that revoked keys stop working within a day.

**Acceptance Criteria:**

- [ ] `isPro()` checks `validatedAt` timestamp; if > 24h old, triggers background validation
- [ ] Background validation is fire-and-forget (does not block UI)
- [ ] On network error, existing Pro status is preserved (benefit of the doubt)
- [ ] On revocation, `isPro` is set to false in storage
- [ ] Typecheck passes

### US-015: Cloudflare Worker license proxy

**Description:** As a developer, I need a Cloudflare Worker that proxies license validation requests to LemonSqueezy so that the extension avoids CORS issues and API details stay server-side.

**Acceptance Criteria:**

- [ ] Worker handles POST `/validate` and POST `/activate` routes
- [ ] Worker forwards requests to LemonSqueezy license API as form-urlencoded
- [ ] Worker verifies `store_id` and `product_id` in response to prevent cross-product key reuse
- [ ] Worker implements per-IP rate limiting (10 requests/min)
- [ ] CORS headers allow requests from the extension's origin
- [ ] `ALLOWED_ORIGIN` locked to real extension ID in production
- [ ] Deploys via `wrangler deploy` on Cloudflare free tier
- [ ] Typecheck passes

### US-016: License deactivation

**Description:** As a Pro user, I want to deactivate my license on this device so that I can move it to a new machine.

**Acceptance Criteria:**

- [ ] "Deactivate license" option in extension settings
- [ ] Sends deactivate request to Worker (best effort)
- [ ] Clears local Pro state regardless of network result
- [ ] Typecheck passes
- [ ] Verify in browser

### US-017: LemonSqueezy product setup

**Description:** As the product owner, I need a LemonSqueezy store configured to sell SnipSnapp Pro and issue license keys.

**Acceptance Criteria:**

- [ ] LemonSqueezy store created and identity verified
- [ ] Product "SnipSnapp Pro" created at $29 one-time
- [ ] License keys enabled: activation limit 5, keys per order 1
- [ ] Early-bird variant at $19 for first 100 customers
- [ ] Test purchase in test mode confirms key delivery via email
- [ ] Store ID, Product ID, Variant ID documented

## Functional Requirements

- FR-1: The extension must open as a Chrome Side Panel using the Side Panel API
- FR-2: The extension must provide three extraction modes: Full Page, Smart Extract (Readability.js), and Visual DOM Picker
- FR-3: Full Page mode converts `document.body` via Readability.js + Turndown.js, stripping navigation, footers, and ads
- FR-4: Smart Extract mode uses Mozilla Readability.js to detect and extract main content only
- FR-5: Visual DOM Picker mode highlights DOM elements on hover and extracts `outerHTML` of clicked element via Turndown.js
- FR-6: A live token counter displays the token count of extracted content using tiktoken-js/gpt-tokenizer, color-coded by size
- FR-7: Pro users get configurable YAML front-matter prepended to output (default fields: url, title, date, lang)
- FR-8: Toggle switches allow stripping links and/or images from output, with real-time token count updates
- FR-9: Users can copy markdown to clipboard or download as `.md` file
- FR-10: Right-click context menu provides "Copy as Markdown" for selections, links, and images
- FR-11: Alt+Shift+M keyboard shortcut opens the side panel (configurable via Chrome settings)
- FR-12: Free users are limited to 5 visual DOM picks per day, tracked in `chrome.storage.local` by date
- FR-13: Pro features are gated behind `isPro()` which reads from `chrome.storage.sync`
- FR-14: License keys are validated via a Cloudflare Worker proxy that forwards to LemonSqueezy's license API
- FR-15: The Worker verifies `store_id` and `product_id` to prevent cross-product key reuse
- FR-16: Pro license state is re-validated in background every 24 hours
- FR-17: The extension must be Manifest V3 compliant and work on all Chromium browsers (Chrome, Edge, Brave, Arc)

## Non-Goals

- No Firefox support in MVP (Manifest V3 differences make this a separate effort)
- No multi-tab queue or merge (v2 feature)
- No prebuilt site profiles or custom profile builder (v2 feature)
- No token diff with model selector (v2 feature)
- No server-side processing — all conversion happens client-side
- No user accounts or login system — license keys only
- No subscription pricing
- No AI-powered content summarisation or transformation

## Technical Considerations

- **Core libraries:** Turndown.js (HTML to Markdown), Readability.js (content extraction), tiktoken-js or gpt-tokenizer (WASM tokenizer)
- **Extension framework:** CRXJS or vanilla Manifest V3
- **UI:** Chrome Side Panel API (available since Chrome 114)
- **Storage:** `chrome.storage.sync` for license state (syncs across devices), `chrome.storage.local` for daily counters and preferences
- **License infra:** Cloudflare Worker (free tier, 100k req/day) proxying to LemonSqueezy license API
- **Payments:** LemonSqueezy as Merchant of Record (5% + 50¢ per transaction, handles global tax)
- **Visual picker challenges:** Avoid recursive hover on injected overlays; handle iframes; clean deactivation of picker mode
- **Extension size:** Keep lightweight (target < 500KB) — avoid bundling AI SDKs
- **Cross-browser:** Manifest V3 works on all Chromium browsers without modification

## Success Metrics

- 1,000 installs within first month (capturing MarkDownload refugees)
- 50 Pro purchases within first month ($1,450 revenue at $29)
- < 2% uninstall rate in first week
- Extension size under 500KB
- Visual picker works on 95%+ of pages without breaking

## Open Questions

- Should the token counter support model-specific tokenizers (GPT-4 vs Claude vs Gemini) or use a single approximation?
- What is the refund policy for license keys? (LemonSqueezy supports automatic refunds within a window)
- Should the early-bird $19 price be time-limited or quantity-limited (first 100)?
- Should the Cloudflare Worker add a `/deactivate` route, or handle deactivation client-side only?
- How should the picker handle shadow DOM elements (web components)?
