# FreeStack — Cloudflare Pages Production Deployment, Security & SEO Guide (`DEPLOY.md`)

FreeStack deploys directly to **Cloudflare Pages** as a pre-rendered static edge site (`dist-pages/`) for **`$0`/month forever** with **unlimited bandwidth**, **zero cold starts**, **zero server maintenance**, and **zero security compromises**.

---

## 1. How the Cloudflare Pages Static Build Works (`npm run build:pages`)

Running `npm run build:pages` executes [`scripts/build-pages.ts`](./scripts/build-pages.ts) and generates `dist-pages/`:

- **8,751 Pre-Rendered SEO HTML Pages**: Real static HTML with `<title>`, `<meta description>`, `<link rel="canonical" href="https://thefreestack.com/...">`, OpenGraph/Twitter tags, `WebPage` + `BreadcrumbList` + `FAQPage` (verified offers only) JSON-LD, crawlable SSR content, and zero-CLS inlined `<script id="freestack-route-data">` for:
  - `/` (Homepage), `/explore`, `/categories`, `/collections`, `/learning`, `/students`, `/about`, `/privacy`, `/privacy-requests`, `/terms`, `/design-system`, `/search`, `/saved`, and native `/404.html`
  - All **16 Curated Collections** (`/collections/<slug>`)
  - All **11 Categories** (`/category/<slug>`) plus all crawlable paginated pages (`/category/<slug>/page/<n>`)
  - All **8,481 Offers** (`/offer/<slug>`; 8,284 verified = indexable, 197 `needs_review` pre-rendered but `noindex, follow` and excluded from the sitemap)
- **Zero-API-Latency Client Search & Sharded Details (`/_data/`)**:
  - `/_data/catalog-index.json` (lazy-loaded once when filtering/searching in SPA mode, running the exact `OfferCatalogIndex` engine client-side)
  - `/_data/details/000.json`..`199.json` (200 deterministic FNV-1a shards so SPA offer-detail clicks fetch ~35 KB gzip from Cloudflare's edge)
- **SEO & AI Discovery Endpoints**: `/robots.txt` (spec-valid: wildcard `Allow: /`, all search & AI bots each with an explicit `Allow: /` group, + `Sitemap: https://thefreestack.com/sitemap.xml`, zero `Content-Signal:` lines), `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/.well-known/ai-catalog.json`, `/.well-known/ard.json`, `/.well-known/security.txt`, `/api/health`, `/api/quality-report`, `/og-image.png`, targeted `/og/report/*`, `/og/collection/*`, `/og/stack/*`, `/og/offer/*`, `/og/category/*`, and favicons.
- **Automated Edge Security & Caching (`dist-pages/_headers`)**: Generated automatically with exact SHA-256 `<style>` CSP hashes (zero `'unsafe-inline'` scripts), `HSTS preload`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Robots-Tag` noindex guards on `/_data/*`, `/api/*`, `/search`, `/saved`, and `/404.html`, plus 1-year immutable caching on `/assets/*`, `/logos/*`, and `/fonts/*`.
- **Automatic Limit Guardrails**: Fails the build immediately if total files approach Cloudflare Pages' `20,000`-file limit (currently **~11,150 files** after removing `public/assets/aistudio/` and adding 254 targeted OG PNGs) or if any single file exceeds `25 MB` (largest file currently **~10.4 MB**).
- **`pages.dev` Lockdown (single-origin enforcement)**: `thefreestack.com` is the only host that serves content. `www.thefreestack.com` and every legacy host 301 to the apex at the edge. The Cloudflare-generated Pages hostname `freestack.pages.dev` **301s to the apex** through an account-level Bulk Redirect (`freestack_pages_dev_to_apex` list + account ruleset `FreeStack bulk redirects`, phase `http_request_redirect`), so a stale link, bookmark, or crawler queue entry lands on the real site instead of a Cloudflare login wall. Preview URLs (`<hash>.freestack.pages.dev`) stay behind the Zero Trust Access application (`FreeStack — pages.dev lockdown`, deny-all) because a Bulk Redirect list item cannot match a wildcard hostname. `_routes.json` uses `include: ['/*']` with static-asset excludes so `functions/_middleware.js` runs on page-like paths only (serving RFC 9727 `Link:` headers and `Accept: text/markdown` negotiation, verified live with `fail_open=true`).

---

## 2. Step-by-Step Cloudflare Pages Setup (`thefreestack.com`)

### Step 1: Connect Your GitHub Repository
1. Push your latest code to `https://github.com/aniketkolse/FreeStack` (`main` branch).
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Authorize GitHub and select **`aniketkolse/FreeStack`**.
4. Enter these exact build settings:
   - **Project name:** `freestack`
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** `npm run build:pages`
   - **Build output directory:** `dist-pages`
5. Expand **Environment variables (advanced)** and add:
   - `NODE_VERSION` = `24`
   - `SITE_URL` = `https://thefreestack.com`
6. Click **Save and Deploy**. Every future push to `main` (adding new offers or removing expired ones) rebuilds and publishes automatically in ~40 seconds.

### Step 2: Attach `thefreestack.com` & Consolidate `www` → Apex
1. Open your Cloudflare Pages project → **Custom domains → Set up a custom domain**.
2. Enter **`thefreestack.com`** → **Continue → Activate domain** (Cloudflare creates the DNS record and issues SSL automatically).
3. Add **`www.thefreestack.com`** as a second custom domain so `www` traffic never hits a broken TLS error.
4. Go to **`thefreestack.com` → Rules → Redirect Rules → Create rule** (`Redirect www to apex`):
   - **Match:** `Hostname` `equals` `www.thefreestack.com`
   - **URL redirect:** Dynamic → `concat("https://thefreestack.com", http.request.uri.path)`, Status **`301`**, check **Preserve query string** → **Deploy**.
5. **Legacy domains collapse to the apex too** (single-origin policy — in Express mode the app and `functions/_middleware.js` 301 these hosts in code, but on Pages every route is excluded from Functions, so a dashboard Redirect Rule per host is the actual edge guarantee; simplest of all is to detach them):
   - Repeat the rule above for `freestack.ai.studio`, `www.freestack.ai.studio`, `freestack.io`, `www.freestack.io`, `freestack.dev`, `www.freestack.dev` **if** those domains remain attached to any FreeStack project. Prefer detaching them entirely — an unresolving legacy domain cannot serve duplicate content.
   - The canonical origin is never derived from the request `Host`: in Express mode set `SITE_URL=https://thefreestack.com` and `STRICT_SITE_URL=true` for `start:prod` so a missing/mis-set origin fails fast instead of silently canonicalizing elsewhere.
6. **Redirect the Pages default hostname `freestack.pages.dev` to the apex** (account-level, does not consume Pages Functions quota):
   - Go to **account → Rules → Redirect Rules → Bulk Redirects → Create list**, kind `Redirect`, name `freestack_pages_dev_to_apex`.
   - Add one entry: source `https://freestack.pages.dev/`, target `https://thefreestack.com/`, status `301`, **subpath matching**, **preserve path suffix**, **preserve query string**.
   - Create the bulk redirect rule with expression `http.request.full_uri in $freestack_pages_dev_to_apex` (same shape as account ruleset `FreeStack bulk redirects`, phase `http_request_redirect`, id `847ea259cdf84a0e86fb5dbfb5234ffe`).
   - Verify: `curl -sI https://freestack.pages.dev/offer/supabase-free-plan` → `301` + `location: https://thefreestack.com/offer/supabase-free-plan`; any `https://<hash>.freestack.pages.dev/` → still `302` to the Access login.

### Step 3: Cloudflare SSL/TLS & Speed Settings
1. **SSL/TLS → Overview:** Set encryption mode to **Full (strict)**.
2. **SSL/TLS → Edge Certificates:** Turn **ON** `Always Use HTTPS` and `Automatic HTTPS Rewrites`.
3. **Network:** Turn **ON** `HTTP/2`, `HTTP/3 (with QUIC)`, and `0-RTT Connection Resumption`.
4. **Speed → Optimization → Content Optimization:** Ensure **Brotli** is **ON**.
5. **Security → Settings → Scrape Shield:** Keep **Email Address Obfuscation** **OFF**. When it is on, Cloudflare rewrites every `mailto:` link and email address in the HTML into a `/cdn-cgi/l/email-protection` link whose visible text is the placeholder `[email protected]`, decoded only by Cloudflare's JavaScript. AI crawlers and non-JS search crawlers then read a placeholder instead of a contact address, failing agent-readiness checks that require "contact details written as text". The footer ships the real addresses as plain text with `mailto:` links (`src/components/layout/SiteFooter.tsx`); if a future redesign needs obfuscation, wrap only the addresses to protect in `<!--email_off-->` … `<!--/email_off-->`.

---

## 3. Edge Security & Caching Matrix (`dist-pages/_headers`)

Applied automatically by Cloudflare Pages on every deploy—no manual Cache Rules needed:

| Path Pattern | `Cache-Control` | Key Security / SEO Headers |
| :--- | :--- | :--- |
| `/*` (HTML pages) | `public, max-age=0, must-revalidate` | Hash-based `CSP` (zero `unsafe-inline` scripts), `HSTS preload`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`/`CORP` |
| `/assets/*`, `/logos/*`, `/fonts/*` | `public, max-age=31536000, immutable` | Content-hashed bundles, self-hosted WOFF2 fonts, `<= 5 KB` logos |
| `/_data/*` | `public, max-age=3600, stale-while-revalidate=86400` | `application/json`, `X-Robots-Tag: noindex, nofollow` (kept unblocked in `robots.txt` so Googlebot renders cleanly without blocked-resource warnings) |
| `/search`, `/saved`, `/404.html` | `public, max-age=0, must-revalidate` | `X-Robots-Tag: noindex, follow` (matches `<meta name="robots">`) |
| `/api/health`, `/api/quality-report` | `no-store` / `max-age=3600` | `application/json`, `X-Robots-Tag: noindex, nofollow`, CORS `*` |
| `/.well-known/ai-catalog.json`, `/.well-known/ard.json`, `/llms.txt`, `/llms-full.txt` | `public, max-age=3600` | CORS `*` + `CORP: cross-origin` for AI tools & crawlers |

---

## 4. Launch-Day SEO, Verification & Backlink Checklist

1. **Verify Live Production Routes (`https://thefreestack.com`):**
   - `https://thefreestack.com/` (check HTTPS padlock, `8,481` title, zero console/CSP errors)
   - `https://www.thefreestack.com/` (redirects `301` → `https://thefreestack.com/`)
   - `https://thefreestack.com/explore`, `/category/mcp`, `/collections/free-llm-apis`, `/offer/supabase-free-plan`
   - `https://thefreestack.com/robots.txt` (`Allow: /` + 15 AI bots + `Sitemap: https://thefreestack.com/sitemap.xml`)
   - `https://thefreestack.com/sitemap.xml` (sitemap **index** over `sitemaps/pages.xml`, `sitemaps/offers-mcp.xml`, `sitemaps/offers-apis.xml`, `sitemaps/offers-rest.xml` - 8,544 URLs total, offers freshest-first per child)
   - `https://thefreestack.com/llms.txt` & `https://thefreestack.com/.well-known/ai-catalog.json`
   - `https://thefreestack.com/nonexistent-page-check` (returns real HTTP `404`)
2. **Submit Sitemaps to Search Engines:**
   - **Google Search Console:** Add `thefreestack.com` as a Domain property (auto-verified via Cloudflare DNS TXT) and submit `https://thefreestack.com/sitemap.xml`.
   - **Bing Webmaster Tools:** Import directly from Google Search Console so ChatGPT Search, Copilot, and DuckDuckGo index `thefreestack.com` immediately.
3. **High-Authority Backlink & Launch Distribution:**
   - Update your GitHub repository **About → Website** URL to `https://thefreestack.com` and publish your GitHub Release (linking to `https://thefreestack.com` and key collections).
   - Submit/share launch posts with direct links to `https://thefreestack.com` on **Show HN (Hacker News)**, **Reddit** (`r/webdev`, `r/programming`, `r/LocalLLaMA`, `r/SideProject`), **Dev.to / Hashnode**, **Product Hunt**, and **X / LinkedIn**.
4. **Local Verification Before Pushing Catalog Updates:**
   ```bash
   npm run verify && npm run check:internal-links && npm run build:pages
   ```
5. **Canonical Host Matrix (after the Cloudflare Access lock is deleted):**
   ```bash
   npm run check:canonical-hosts
   ```
   Expects: apex `200` with apex canonicals; `www` + every legacy host `301` → `https://thefreestack.com` (path + query preserved); a forged `Host` header never reflected. Detached legacy domains that no longer resolve report `WARN`, not `FAIL`.
