# Pricing Model — SnipSnapp

---

## Model: Freemium + One-Time Pro Upgrade

**Free tier** drives installs and organic growth. **Pro ($29 one-time)** monetises power users and converts displaced MarkDownload users.

No subscriptions. No per-use charges. No accounts required.

---

## Tiers

### Free (default, no account needed)

| Feature | Limit |
|---------|-------|
| Full Page extraction | Unlimited |
| Smart Extract | Unlimited |
| Visual DOM Picker | 5 picks/day |
| Live token counter | Included |
| Copy + Download | Included |
| YAML front-matter | ❌ |
| Right-click context menu | ❌ |
| Link/image strip toggles | ❌ |

### Pro — $29 one-time

| Feature | Limit |
|---------|-------|
| Full Page extraction | Unlimited |
| Smart Extract | Unlimited |
| Visual DOM Picker | **Unlimited** |
| Live token counter | Included |
| Copy + Download | Included |
| YAML front-matter (configurable) | ✅ |
| Right-click context menu | ✅ |
| Link/image strip toggles | ✅ |
| License syncs across devices | Up to 5 |

---

## Pricing Rationale

### Why $29?

- **Developer tool sweet spot.** $29 clears the "is this worth it?" bar for developers without needing approval or a budget discussion. Sub-$30 = impulse buy territory for indie devs.
- **One-time vs subscription.** Developers hate subscriptions for utility tools. "Buy once, use forever" removes friction and builds goodwill. No churn risk.
- **MarkDownload displacement.** MarkDownload was free and had 100k+ users. Pricing too high alienates that audience. $29 is the ceiling that captures them.
- **LemonSqueezy take rate.** 5% + 50¢ per transaction = ~$1.95 per sale at $29. Net revenue: **~$27.05/sale**. Comfortable margin on a zero-COGS product.

### Early-Bird: $19 (First 100 Customers)

**Goal:** Generate first 100 reviews, testimonials, and word-of-mouth fast.

- Creates urgency without a time limit (quantity-gated = less manipulative than "sale ends tonight")
- $19 removes essentially all price friction — near-guaranteed impulse buy
- Powers the initial social proof needed to convert future customers at $29
- At 100 sales: $1,900 revenue (vs $2,900 at $29) — the $1,000 gap is the marketing spend on social proof

**Mechanic:** LemonSqueezy variant at $19, visible until sold out. When the counter hits 100, variant deactivates and $29 tier becomes default.

---

## Revenue Projections

### Month 1 (Soft Launch)

| Scenario | Installs | Conversion | Sales | Revenue |
|----------|----------|------------|-------|---------|
| Conservative | 500 | 5% | 25 | $475 |
| Target | 1,000 | 5% | 50 | $950 |
| Optimistic | 2,000 | 7% | 140 | $2,660 |

**Target benchmark from PRD:** 50 Pro purchases in first month ($1,450 at $29). Achievable at 1,000 installs with 5% conversion.

### Ongoing (Month 2+)

Each month of organic installs from Chrome Web Store compounds. Conversion rate on organic traffic (people actively searching) is typically 8–12% for developer tools.

At 500 net new installs/month × 8% conversion = **~40 sales/month = $1,160 MRR-equivalent (one-time)**.

---

## Free Tier Limits — Design Decisions

### Why limit the DOM Picker (not Full Page or Smart Extract)?

- Full Page and Smart Extract are table-stakes features — limiting them would cause high uninstall rates
- DOM Picker is the **genuinely powerful differentiator** — the feature that makes you say "I need Pro"
- 5 picks/day is generous enough to understand the value, tight enough to hit the wall quickly
- Hitting the wall mid-task is the highest-intent upgrade moment

### Why not a usage-based Pro tier?

- Developers building habits need predictability. "Unlimited for $29" is clearer than "$0.01/pick"
- Micro-pricing creates anxiety at point of use — bad for developer UX
- One-time model eliminates churn entirely

---

## Upgrade Trigger Design

Upgrade prompts appear at maximum friction moments:

1. **Hit 5 DOM picks in a day** — mid-task, high urgency
2. **Try to enable YAML front-matter** — power user, high intent
3. **Right-click + try context menu** — organic discovery

Each prompt shows:
- The specific Pro feature being blocked
- Price ($29 one-time, or $19 if early-bird still active)
- "I already have a key" shortcut

No dark patterns. No countdown timers. No guilt.

---

## Future Pricing Considerations (v2+)

- **Team/org license:** $99 for unlimited seats in an organisation (Enterprise path)
- **Volume discount:** 3 licenses for $49 (gift a friend, team gift)
- **Renewal-optional annual release model:** Pay again for major version if you want it; old version keeps working (Sketch model)

Not on roadmap for v1 — keep it simple at launch.

---

## Payment Infrastructure

| Component | Tool | Cost |
|-----------|------|------|
| Payment processing | LemonSqueezy | 5% + 50¢/transaction |
| License key issuance | LemonSqueezy (built-in) | Included |
| License validation proxy | Cloudflare Worker (free tier) | $0 |
| Global tax handling | LemonSqueezy (Merchant of Record) | Included |
| Refunds | LemonSqueezy (14-day auto) | Included |

**Total take-home per $29 sale: ~$27.05**
**Total take-home per $19 early-bird sale: ~$17.55**
