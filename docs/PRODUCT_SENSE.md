# Product Sense

## Value Proposition

Web pages are noisy. LLMs have context windows. SnipSnapp bridges the gap: clip any webpage as clean Markdown, see how many tokens it costs, and paste it into your AI workflow.

## Three Extraction Modes

| Mode | What it does | When to use |
|------|-------------|-------------|
| **Full Page** | Converts `document.body` HTML to Markdown | When you want everything |
| **Smart** | Runs Mozilla Readability first to extract the article content, falls back to full page | Default for articles, blog posts, documentation |
| **Pick** | Visual element picker — hover to highlight, click to capture a specific DOM element | When you need a specific section, table, or code block |

## Output Controls

Three toggles let users control what ends up in the markdown:
- **YAML front matter** — Prepends `url`, `title`, `date` metadata block. Useful for building LLM context with source attribution.
- **Links** — Keep or strip `[text](url)` syntax. Strip when links add noise to the prompt.
- **Images** — Keep or strip `![alt](src)`. Strip when images are irrelevant (LLMs can't see them in text prompts).

## Token Counting

Client-side token counting via gpt-tokenizer gives instant feedback:
- Green dot: ≤ 4,000 tokens (fits easily in any model)
- Yellow dot: ≤ 16,000 tokens (fits most models, but a significant chunk)
- Red dot: > 16,000 tokens (may consume a large portion of context)
- Model fit list shows which models can accept the content (Gemini 2.0 Flash, GPT-4.1, Claude Opus 4, etc.)

This answers the question "will this fit?" before you paste.

## Keyboard Shortcut

`Alt+Shift+M` runs Smart Extract and copies directly to clipboard without opening the side panel. For power users who just want the markdown.

## Context Menu

Right-click "Copy page as Markdown" and "Copy selection as Markdown" for quick access without the side panel.

## Anti-Goals

- **Not a web clipper/archiver** — No saving, no cloud sync, no collections. Extract → copy → paste, done.
- **Not a markdown editor** — Read-only preview. Edit in your target (ChatGPT, Claude, etc.).
- **Not a content blocker** — Readability extraction is best-effort. Some sites will produce noisy output.
- **No accounts, no backend, no telemetry** — The extension never makes network requests. Everything happens locally.
