# FreeStack Off-Site Backlink Playbook

**Owner-facing outreach playbook. Read before sending any backlink outreach. No live submissions (IndexNow, link requests, directory additions) may be run until the owner reviews this summary.**

## Goal

Earn honest, relevant backlinks to `https://thefreestack.com` so the catalog is discovered faster by search engines and AI crawlers, and so the `8,279 verified / 8,475 total` free-tier directory carries stronger authority signals. Every link must point to a real, indexable FreeStack page (homepage, a collection, a stack, or an offer) and every claim in outreach must match what is publicly verifiable on the site.

## Non-negotiable constraints (from CONTRIBUTING.md + standing rules)

1. **No paid placements, affiliate/referral links, or tracking query strings** (`ref=`, `aff=`, `utm_*`, `partner=`). FreeStack accepts zero sponsored placements.
2. **HTTPS only**, official domains, no URL shorteners, no credentials/IP literals in URLs.
3. **Honest claims only**: never fabricate quotas, ratings, reviews, or generosity labels. Quote the verified free tier and card rule exactly as shown on the listing.
4. **AGPL-3.0-only** codebase; do not imply any other license.
5. **Zero cookies/trackers/accounts** on FreeStack; do not promise features the site does not have.
6. **Do not name `freestack.co.uk` or `freestack.tools`** as FreeStack, and do not imply affiliation with them.
7. **Do not run live IndexNow `--submit` or bulk link submissions** until the owner reviews this summary.

## Tiered target list

| Tier | Target type | Examples / where to look | Effort | Priority |
|------|-------------|--------------------------|--------|----------|
| A | Curated free-tool directories that accept submissions | awesome-lists, open-source aggregators, "free-for.dev" style catalogs, MCP server registries | Medium | High |
| B | Niche resource pages (university CS depts, bootcamps, developer blogs) | "free developer tools", "student resources", "open source tools" pages with contact/edit links | Medium | High |
| C | Provider ecosystems | Tools already in a FreeStack stack (e.g. Supabase, Cloudflare, PostHog) — ask for a "used in" / stack mention | Low | Medium |
| D | Community roundups | Weekly dev newsletters, "tools of the month" posts, Hacker News / Reddit showcase (community guidelines permitting) | Low | Medium |
| E | Mention-based | Podcasts, YouTube dev tool roundups, conference resource lists | High | Low |

## Tier A — curated directory submission workflow

1. Find the directory's submission/edit mechanism (GitHub issue template, "Suggest a link" form, PR to an awesome-list repo).
2. Confirm the directory is editorially independent (no pay-to-list, no affiliate).
3. Submit FreeStack with:
   - Title: `The FreeStack — Verified Free Developer Tools & APIs`
   - URL: `https://thefreestack.com/`
   - Description: keep it under ~25 words and factual, e.g. "Account-free directory of 8,279 verified free developer tools, AI APIs, MCP servers, and public APIs, with limits, credit-card rules, and official source citations."
   - Category: Developer Tools / Directories / APIs
4. Record the submission URL and date in the outreach log (gitignored local file only — never commit URLs/credentials).

## Tier B — niche resource page outreach

1. Search for pages listing free developer/student/AI tools (queries: `"free developer tools" resources`, `"student developer pack" list`, `site:.edu free APIs`).
2. For each page, find the maintainer contact (email, issue tracker, edit link on GitHub).
3. Send a short, plain-text note referencing the specific page and explaining why FreeStack fits (verified limits, card rules, official sources, no account required).
4. Offer the most relevant deep link:
   - Homepage: `https://thefreestack.com/`
   - No-card tools: `https://thefreestack.com/collections/no-credit-card`
   - LLM APIs: `https://thefreestack.com/collections/free-llm-apis`
   - Student benefits: `https://thefreestack.com/students`
   - Stacks: `https://thefreestack.com/stacks`
5. Never ask for a reciprocal link or payment.

## Tier C — provider "used in" stack mentions

When a FreeStack stack already features a provider (e.g. Supabase, Cloudflare, PostHog, Tailscale), a polite note to that provider's developer-relations or community email pointing at the stack page can earn a mention:

- Example stack link: `https://thefreestack.com/stacks/full-stack-saas-mvp`
- Copy the "Cite FreeStack" block from `/badge` for a ready-made citation snippet.

## Outreach message template

Subject line: `Free developer tools directory — citation for [their page/site]`

```
Hi [name],

I'm the maintainer of FreeStack (thefreestack.com), an open-source, account-free
directory of verified free developer tools, AI APIs, MCP servers, and public
APIs. Every listing cites official HTTPS pricing/docs, real usage quotas, and
credit-card rules — no trial bait, no paid placements.

I noticed [their page] lists free developer/student resources, and I thought
FreeStack could be a useful addition:

https://thefreestack.com/collections/no-credit-card

It covers 8,439 verified tools that require no credit card, with limits pulled
directly from provider documentation. Feel free to link it if it's helpful — no
reciprocation asked.

Best,
[Your name]
FreeStack maintainer
https://github.com/aniketkolse/FreeStack
```

Keep it under ~120 words, no HTML, no tracking pixels, no affiliate parameters.

## Cite FreeStack block (from /badge)

For READMEs, docs, and articles:

Markdown:
```
[The FreeStack](https://thefreestack.com) — a verified, account-free directory of
free developer tools, AI APIs, MCP servers, and public APIs with limits and card
rules cited to official HTTPS sources.
```

HTML:
```html
<a href="https://thefreestack.com">The FreeStack</a> — a verified, account-free
directory of free developer tools, AI APIs, MCP servers, and public APIs with
limits and card rules cited to official HTTPS sources.
```

## Tracking & logging

Maintain a local, gitignored outreach log (never commit contact info or submission URLs to the repo). Record per target:
- Target name + URL
- Contact channel + date sent
- Response / status (pending, added, declined, no response)
- FreeStack page linked

Do not log email addresses or personal data in the repository.

## What NOT to do

- Do not buy links or use link farms.
- Do not submit to directories that require payment, affiliate tags, or reciprocal links.
- Do not claim "8,279 verified" unless you have confirmed the current count from `src/lib/seo/catalogStats.ts` (it changes with catalog updates).
- Do not run live IndexNow submissions or bulk link posting until the owner reviews this summary.

## Success signals (owner-verifiable)

- Referral traffic in Cloudflare Web Analytics (cookieless, bot-filtered).
- New referring domains in Bing Webmaster Tools (read-only).
- Google Search Console link report growth (lags 2–3 days).
- Indexing of deep links (collections, stacks, offers) in `site:thefreestack.com` queries.
