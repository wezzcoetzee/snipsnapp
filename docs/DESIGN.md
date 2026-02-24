# Design

## Visual Identity

Dark-mode-only UI with a monospace aesthetic. The palette is deep blue-grey backgrounds with emerald green accents. The side panel feels like a developer tool, not a consumer app.

## Color Palette

**Backgrounds**: Four-tier depth system (`#0f1117` → `#161922` → `#1c1f2e` → `#232738`) creates subtle elevation without shadows.

**Accent**: Emerald green (`#34d399`) used sparingly — active states, primary CTA, toggle on-state. Muted variant at 12% opacity for active mode backgrounds.

**Text**: Three tiers — primary (`#e4e5eb`), secondary (`#8b8fa3`), muted (`#5c6078`). No pure white.

## Component Patterns

### Mode Buttons
3-column grid. Default: dark card with subtle border. Active: green border + green-tinted background. Loading: subtle pulse animation.

### Toggle Switches
Custom CSS-only implementation. 36x20px track with 14px circular knob. Off: grey knob on dark track. On: green knob on green-tinted track with green border. Smooth 200ms transitions.

### Token Counter
Inline row: colored dot (green/yellow/red) + count + model fit list. Hidden when no content. Color thresholds provide instant visual feedback on context window usage.

### Markdown Preview
Full-height scrollable `<pre>` block. Monospace text on slightly elevated background. Custom thin scrollbar matching the theme. Empty state shows centered icon + instruction text.

### Action Bar (Glassmorphism)
Sticky bottom bar. Semi-transparent background (`rgba(15, 17, 23, 0.85)`) with 12px backdrop blur. Contains full-width green CTA + secondary button row. Feels "floating" above content.

### Picker Overlay
Injected into host page (not side panel). Blue highlight (`#3b82f6` border, 10% fill) follows cursor over DOM elements. Fixed positioning at `z-index: 2147483647`. Cursor changes to crosshair. Escape to cancel.

## Typography

Monospace everywhere. Font stack: `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace`. Body text at `text-xs` (12px). Headers use `text-sm` with `tracking-wide` and `uppercase`.

## Layout

Vertical stack filling the side panel height. Fixed header (logo + name), scrollable middle (mode selector → toggles → token counter → preview), sticky bottom action bar. Minimum width 300px.
