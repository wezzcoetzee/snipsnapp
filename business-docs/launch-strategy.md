# Launch Strategy — SnipSnapp

*How to launch SnipSnapp into a market with 100k+ MarkDownload refugees actively looking for a replacement.*

---

## Goal

**1,000+ installs in Month 1. 50 Pro conversions. $1,450+ revenue.**

This is achievable because:
1. MarkDownload was removed late 2024 — a huge audience is actively looking for a replacement
2. SnipSnapp is genuinely better (DOM picker + token counter are real differentiators)
3. The audience (developers) is concentrated on a few platforms (HN, Twitter, Reddit) where we can reach them efficiently

---

## Pre-Launch (Week -1)

### Infrastructure Checklist
- [ ] LemonSqueezy account set up with SnipSnapp Pro product ($29, early-bird $19 for first 100)
- [ ] Cloudflare Worker deployed for license validation proxy
- [ ] Chrome Web Store developer account verified
- [ ] SnipSnapp listing prepared (title, description, icon, screenshots)
- [ ] Landing page ready (deployed to Vercel or similar)
- [ ] All socials locked in (Twitter account, ready to post)

### Content Prep
- [ ] HN Show HN post drafted
- [ ] Twitter launch thread drafted
- [ ] Reddit r/ChatGPT post drafted
- [ ] Reddit r/programming post drafted
- [ ] Product Hunt account ready (can launch day-of)
- [ ] All UTM links baked into external CWS links

### Outreach Prep
- [ ] List of 50 MarkDownload users / LLM-focused Twitter accounts to mention / tag
- [ ] Email template ready for responding to early feedback
- [ ] Support email alias set up

---

## Launch Day (Day 0)

### 9 AM
- Submit to Chrome Web Store (24-48h review time, but usually <6h for extensions)
- Post "Coming soon" teaser on Twitter

### 12 PM (if CWS approved, or go live on Product Hunt while waiting)
**Go live on:**
1. **Hacker News** — "Show HN: SnipSnapp – Convert web pages to LLM-optimised markdown"
   - Post the full technical breakdown post (see social-content.md)
   - Respond to every comment for first 4 hours
2. **Twitter** — Launch thread (see social-content.md)
   - Quote tweet to reply with GIF of DOM picker in action
   - Pin to profile

### 1 PM
- **Product Hunt** — Launch with day-of maker comments
- Tag relevant accounts: @OpenAI, @anthropic, @ycombinator, @paulg, @naval (appropriate ones)

### 2 PM
- **Reddit r/ChatGPT** — Post with title "I built a MarkDownload replacement..."
  - Pin to top of thread if you have karma

### 3 PM
- **Reddit r/programming** — "Show r/programming: SnipSnapp..."
  - Less promotional, more technical

### 4–8 PM
- **Monitor all channels constantly**
- Respond to every comment/question within 30 min
- Fix any bugs that surface (keep a dev environment hot)
- Collect feedback themes in a doc

### 8 PM
- Post a follow-up "Day 1 takeaways" tweet: what surprised you, what feedback you got, honest notes

---

## Week 1

### Goals
- HN front page top 30 (likely if product is solid)
- 500+ CWS installs
- 10+ Pro purchases
- 20+ CWS reviews (mostly 5-star if you nailed it)
- 15k+ Twitter impressions from launch thread

### Daily Activities
- Morning: Check CWS dashboard + LemonSqueezy for overnight activity
- Midday: One "building in public" update tweet (installs, feedback, honest reflections)
- Afternoon: Respond to all Reddit comments, Twitter mentions, HN responses
- Evening: Categorize feedback, note bugs/feature requests, plan fixes

### If HN frontpage:
- Expect 100+ clicks per minute during peak hours
- Ensure landing page and CWS listing load fast
- Have support email ready (you'll get questions)

### If HN flops:
- Don't panic — Twitter and Reddit are secondary channels
- Do a postmortem: was the title unclear? The description? Demo the DOM picker on Twitter instead

---

## Week 2

### Content push
- 2 workflow demo tweets (DOM picker in action)
- 1 educational post (token awareness)
- 1 Reddit post targeting "MarkDownload alternative" search
- Reply to all reviews on CWS (especially 4–5 stars)

### Target: 250+ new installs (cumulative ~750)

---

## Week 3

### Momentum phase
- Focus on Reddit — the "MarkDownload alternative" post should start ranking
- Twitter: 1 workflow demo, 1 building-in-public update
- Consider: light YouTube Shorts test (30-second DOM picker demo) if you have capacity
- Honour every Pro purchase with a personal email thanking them

### Target: 150+ new installs (cumulative ~900)

---

## Week 4

### Compound phase
- SEO posts about "web page to markdown" and "MarkDownload alternative" ranking
- Twitter: continue 2–3 posts/week (workflow demos + building-in-public)
- CWS reviews building up (passive social proof)
- Pro conversions should be steady (~10–15/week)

### Target: 100+ new installs, 50+ Pro purchases total (cumulative 1,000+)

---

## Success Signals

| Signal | Means |
|--------|-------|
| HN top 30 | Product resonates with technical audience |
| >100 day-1 CWS installs | Marketing is working, momentum is real |
| >5% Pro conversion rate | Pricing and pitch are dialed in |
| <5% 1-week uninstall rate | Product experience is solid |
| 20+ 5-star reviews in week 1 | People are genuinely impressed |
| Displaced MarkDownload users mention it in comments | You nailed the replacement positioning |

## Warning Signs (and fixes)

| Signal | Means | Fix |
|--------|-------|-----|
| <100 day-1 installs from HN | Either HN rejecting it or title/demo weak | Repost to HN again next week with better title; push Reddit/Twitter |
| >3% daily uninstall rate | Onboarding or core feature broken | Test the extension yourself; add first-run walkthrough |
| <1% Pro conversion | Price too high, or prompt not showing | Lower early-bird to $15; check upgrade prompt logic |
| No CWS reviews after 500 installs | Users not prompted, or unhappy | Add in-extension review nudge after 10 DOM picks |
| Lots of "doesn't work on [specific site]" | DOM picker has issues | Build site-specific test suite; publish v1.1 fixes quickly |

---

## Month 2 Onward

Once you've hit 1,000 installs and 50 Pro purchases:

1. **Stabilise:** Fix bugs reported, add requested features
2. **Refine:** A/B test CWS listing title/description; measure traffic/install correlation
3. **Compound:** Lean into what's working (e.g., if Reddit is driving 40% of installs, post there weekly)
4. **Build:** Plan v1.1 (requested features: multi-tab queue, custom front-matter templates, etc.)
5. **Optimise:** Look at churn — why are 5% uninstalling? Fix that.

Realistically: by month 3, if you've nailed product-market fit, you should have:
- 2,000–3,000 installs cumulative
- 100–150 Pro users
- $2,850–$4,350 revenue
- Strong foundation for sustainable passive income
