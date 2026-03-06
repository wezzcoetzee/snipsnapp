# Analytics Tracking — SnipSnapp

*What to measure, where to measure it, and what to do when things look wrong.*

---

## North Star Metric

**Pro conversions per week.**

Installs matter but revenue matters more. Everything else is diagnostic.

---

## Metrics That Matter

### Acquisition
| Metric | Target (Month 1) | Source |
|--------|-----------------|--------|
| Chrome Web Store installs | 1,000 | CWS Developer Dashboard |
| Install sources (HN / Reddit / Search / Direct) | Know the breakdown | UTM tags on external links |
| CWS listing click-through rate | >5% | CWS Developer Dashboard |
| Landing page visits | 3,000+ | GA4 |
| Landing page → CWS click rate | >20% | GA4 |

### Activation
| Metric | Target | Source |
|--------|--------|--------|
| % users who use extension within 24h of install | >60% | Chrome extension analytics (CWS dashboard) |
| % users who use DOM picker at least once | >40% | In-extension event (if implemented) |
| % free users who hit daily pick limit | Track (upgrade trigger) | In-extension |

### Revenue
| Metric | Target (Month 1) | Source |
|--------|-----------------|--------|
| Pro purchases | 50 | LemonSqueezy dashboard |
| Revenue | $950 ($19 early-bird avg) | LemonSqueezy |
| Free → Pro conversion rate | 5% | Pro sales / installs |
| Early-bird sales (first 100) | 100 | LemonSqueezy |

### Retention
| Metric | Target | Source |
|--------|--------|--------|
| 7-day uninstall rate | <2% | CWS Developer Dashboard |
| 30-day uninstall rate | <10% | CWS Developer Dashboard |
| Active users (used in last 7 days) | Track weekly | CWS dashboard |

---

## In-Extension Analytics

**Use Chrome extension's built-in anonymous usage stats** from the Chrome Web Store dashboard — no code required for basic install/uninstall/active user data.

For deeper event tracking without sending user data to a server, use `chrome.storage.local` to track internal counts (DOM picks used, Pro upgrade prompts shown) and surface them only in the dev dashboard or CWS analytics.

**Important:** Don't phone home. Developers check extensions for network requests and will uninstall the moment they see unexpected outbound calls. Any analytics must be anonymous and disclosed.

If event-level tracking is needed in v2: consider Plausible (privacy-first, no cookies, GDPR-friendly) on the landing page only — not in the extension itself.

---

## Landing Page Analytics (GA4)

### Key Events to Track

| Event | What it means |
|-------|---------------|
| `page_view` | Visitor landed |
| `cta_click_hero` | Clicked "Add to Chrome" in hero |
| `cta_click_pro` | Clicked Pro upgrade CTA |
| `scroll_depth_75` | Engaged with most of the page |
| `faq_expand` | Curiosity/hesitation signal |

**Set as conversion:** `cta_click_hero` (Chrome Web Store click = goal)

### Funnel to Monitor Weekly

```
Landing page views
    → CWS CTA click (~20% target)
        → CWS install (~60% of clicks)
            → Extension used in first session (~60%)
                → DOM picker used (~40%)
                    → Picker limit hit / Pro prompt shown
                        → Pro purchase (~30% of prompt-shown)
```

If any step is <50% of target: find the drop-off and fix it.

---

## UTM Tracking

Tag all external links with UTM parameters so you know which channel drives installs:

| Source | Medium | Campaign | Example |
|--------|--------|----------|---------|
| twitter | social | launch | `?utm_source=twitter&utm_medium=social&utm_campaign=launch` |
| hackernews | community | showhn | `?utm_source=hackernews&utm_medium=community&utm_campaign=showhn` |
| reddit | community | r_chatgpt | `?utm_source=reddit&utm_medium=community&utm_campaign=r_chatgpt` |
| producthunt | referral | ph_launch | `?utm_source=producthunt&utm_medium=referral&utm_campaign=ph_launch` |

Track these in GA4 → Acquisition → Traffic Acquisition. In week 2, cut spend on channels with no install attribution and double down on what's working.

---

## Review Metrics

Chrome Web Store reviews are public and impact ranking:

| Metric | Target | Action if below |
|--------|--------|-----------------|
| Average star rating | ≥4.5 | Read 1-3 star reviews; fix or address |
| Review count (Month 1) | 20+ | Prompt happy users via extension UI |
| Review response rate | 100% | Respond to every review (CWS lets you reply) |

**Review prompt timing:** Show a subtle in-extension nudge after a user's 10th DOM pick or 7 days of use — "Enjoying SnipSnapp? ⭐ A review helps others find it." One-time, dismissible.

---

## Revenue Dashboard (LemonSqueezy)

Check weekly:
- Sales count (today / this week / this month)
- Early-bird variant: how many of 100 remain
- Refund rate (target <2%)
- Geographic breakdown (where are Pro users coming from?)

---

## Weekly Review (10 minutes)

Every Monday:
1. CWS dashboard: new installs, uninstall rate, active users this week
2. LemonSqueezy: Pro sales count, revenue
3. GA4: top traffic sources, CTA click rate
4. UTM breakdown: which channel drove most installs?
5. CWS reviews: any new reviews to respond to?

If installs are flat after week 2: post new Reddit content, DM relevant Twitter accounts, or revisit the CWS listing title/description for keyword improvements.

---

## What "Bad" Looks Like

| Signal | What it means | Fix |
|--------|--------------|-----|
| High 1-week uninstall rate (>5%) | Onboarding fails to show value | Add a first-run walkthrough |
| <1% install → Pro conversion | Price too high, or upgrade prompt not showing | Lower early-bird price; check prompt logic |
| Low CWS CTR (<2%) | Listing title or icon not compelling | A/B test title + icon |
| High DOM picker usage but low Pro conversion | Limit not restrictive enough, or prompt copy weak | Test prompt copy; lower free limit to 3/day |
| Lots of installs, no reviews | Users aren't prompted | Add review nudge at right moment |
