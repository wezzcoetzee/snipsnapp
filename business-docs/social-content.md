# Social Content — SnipSnapp

*Ready-to-post content for Twitter/X, Reddit, and HN. Written for developers.*

---

## Twitter/X — Launch Thread

**Tweet 1 (lead):**
> I got tired of wasting context window on nav bars and cookie banners.
>
> So I built SnipSnapp — a markdown clipper for AI workflows.
>
> Visual DOM picker + live token counter. Because knowing what you're pasting matters.
>
> Free to install 🧵

**Tweet 2:**
> The problem: every web-to-markdown tool either dumps everything or strips too much.
>
> You end up with 15,000 tokens when you needed 2,000.
>
> SnipSnapp gives you three modes:
> • Full Page — strips nav/footer/ads
> • Smart Extract — main content only
> • Visual Picker — click exactly what you want

**Tweet 3:**
> The live token counter is the part people don't expect to love.
>
> See the count update in real time as you extract. Toggle off links and images. Watch the number drop.
>
> Green = fine. Yellow = getting big. Red = you need to clip.
>
> [token counter GIF]

**Tweet 4:**
> Also: MarkDownload got removed from the Chrome Web Store last year.
>
> 100,000+ users have been looking for a replacement.
>
> This is it — and it does more.
>
> [link]

---

## Twitter/X — Standalone Posts

**Post 1 — DOM picker demo:**
> My favourite thing I've built lately: hover over any element on a page → click → clean markdown.
>
> No nav bar. No sidebar. No ads. Just the section you wanted.
>
> [DOM picker screen recording GIF]
>
> SnipSnapp — free Chrome extension [link]

---

**Post 2 — Token awareness:**
> How many tokens is a typical web page?
>
> MDN doc: ~8,000–12,000 tokens
> Stack Overflow answer (with comments): ~3,000–6,000
> GitHub README: ~2,000–8,000
> Hacker News thread (50 comments): ~15,000+
>
> GPT-4 context window: 128k
> Claude 3.5: 200k
>
> You're burning it fast. SnipSnapp shows you the count before you paste. [link]

---

**Post 3 — MarkDownload replacement:**
> MarkDownload got removed from the Chrome Web Store late last year.
>
> If you're still looking for a replacement: SnipSnapp does everything it did plus visual DOM picking and a live token counter.
>
> Free. [link]

---

**Post 4 — Building in public:**
> Day 3 after launching SnipSnapp on HN:
>
> • [X] installs
> • [Y] Pro purchases
> • Most common feedback: [real feedback]
>
> The thing people like most isn't what I expected. It's not the DOM picker — it's the token counter. Makes sense in hindsight.

---

**Post 5 — Workflow tip:**
> My current workflow for feeding docs into Claude:
>
> 1. Find the relevant section in the docs
> 2. Open SnipSnapp
> 3. Click the DOM picker
> 4. Click the section I need
> 5. See token count
> 6. Paste
>
> Total time: 15 seconds. Context window stays sane.

---

## Reddit — r/ChatGPT

**Title:** I built a MarkDownload replacement with a live token counter — free Chrome extension

**Body:**
Been using LLMs daily for over a year and the worst part has always been feeding web content into them — you either paste everything (huge token waste) or copy-paste sections manually.

MarkDownload solved this for a long time, but it got removed from the Chrome Web Store late last year.

I built SnipSnapp to replace it, with a couple of extras:

**Visual DOM Picker** — hover over any element on the page, click it, get clean markdown for exactly that section. Nothing else.

**Live token counter** — shows you exactly how many tokens your extracted content will use, colour-coded by size. Green (<4k), yellow (<16k), red (>32k). Toggle off links and images to trim in real time.

Three extraction modes: Full Page (auto-strips nav/footer/ads), Smart Extract (Readability.js), and the DOM Picker.

Free to install. Pro ($29 one-time) removes the 5 picks/day limit on the DOM Picker and adds YAML front-matter.

Would love feedback from this community — especially interested in what content types you're feeding into your LLMs and whether this addresses the annoying parts.

[link to Chrome Web Store]

---

## Reddit — r/programming

**Title:** Show r/programming: SnipSnapp — markdown clipper for LLM workflows (MarkDownload replacement + token counter)

**Body:**
Built this after MarkDownload got pulled from the Chrome Web Store and I couldn't find a replacement that understood how developers actually use these tools.

The two things that matter most when feeding web content into LLMs:
1. Getting *only* the content you need, not the whole page
2. Knowing how many tokens you're spending before you paste

SnipSnapp handles both.

**Features:**
- 3 extraction modes: Full Page, Smart Extract (Readability.js), and Visual DOM Picker
- Live token counter with colour-coded thresholds
- Toggle links/images on/off with real-time count updates
- YAML front-matter (Pro) — url, title, date, lang, configurable
- Right-click "Copy as Markdown" (Pro)
- Manifest V3, works on all Chromium browsers
- License validation via Cloudflare Worker + LemonSqueezy

Open to technical feedback on anything — the picker logic was the trickiest part (avoiding recursive hover on injected overlays, handling edge cases in DOM traversal).

GitHub: [link]  
Chrome Web Store: [link]

---

## Hacker News — Show HN

**Title:** Show HN: SnipSnapp – Chrome extension to convert web pages to LLM-optimised markdown

**Body:**
Built this to solve a daily frustration: feeding web content into LLMs efficiently.

MarkDownload (100k+ users) was removed from the Chrome Web Store in late 2024. Most replacements either dump the full page with all its nav/footer noise, or are too aggressive and strip useful structure.

SnipSnapp adds two things existing tools don't have:

1. **Visual DOM picker** — hover any element, click it, get clean markdown for just that section. Useful when you want a single code block, an API reference section, or a specific table without everything around it.

2. **Live token counter** — accurate count (tiktoken-wasm) shown in real time as you extract or toggle link/image stripping. Color-coded by model context window tiers.

Tech: Manifest V3, CRXJS, Readability.js + Turndown.js, tiktoken-wasm. License validation through a Cloudflare Worker proxy to LemonSqueezy (to avoid bundling API secrets in the extension).

Freemium: full page and smart extract are unlimited free. DOM picker is 5/day free, unlimited Pro. Pro is $29 one-time.

Happy to talk through any implementation details — the picker logic was non-trivial (had to avoid the highlight overlay triggering recursive hover events, handle Escape cleanly, cope with iframes).

[Chrome Web Store link]

---

## Product Hunt — Tagline & Description

**Tagline:** The markdown clipper built for AI workflows

**Description:**
SnipSnapp converts web content to clean, LLM-optimised markdown — right in your browser.

Three extraction modes: Full Page (auto-strips nav, footer, ads), Smart Extract (Readability.js content detection), and a Visual DOM Picker (hover any element, click it, done).

The live token counter shows you exactly how many tokens you're about to paste — colour-coded, real-time, with link and image strip toggles.

Free. Pro upgrade ($29 one-time) unlocks unlimited DOM picking, YAML front-matter, and right-click context menu.

Built as a MarkDownload replacement for developers who live in AI tools.

**Maker comment (day of launch):**
> Hey PH! I built SnipSnapp after MarkDownload got removed from the Chrome Web Store and I couldn't find a replacement that actually understood developer workflows.
>
> The two features I'm proudest of: the visual DOM picker (hover and click any element to extract just that section) and the live token counter (you'd be surprised how many tokens a typical MDN page costs).
>
> Would love your feedback — especially on use cases I haven't thought of. What are you feeding into your LLMs that this could help with?
