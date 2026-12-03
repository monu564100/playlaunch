# PlayLaunch (`playlaunch.space`)

High-conversion, white-themed marketing website for **PlayLaunch** — helping app founders, freelancers, agencies, and studios audit, design ASO assets for, publish on Google Play (target 2–3 days*), and transfer full Play Console ownership in under 48 hours*.

> **Independent Notice:** PlayLaunch is an independent service and is not affiliated with Google. Google Play is a trademark of Google LLC.

---

## Tech Stack
- **Next.js 16 (App Router)** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (GPU-friendly scroll & pointer interactions, `prefers-reduced-motion` compliant)
- **lucide-react** icons
- **next/font** (`Plus Jakarta Sans` + `Inter`) & **next/image** (AVIF/WebP)

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build & Check

```bash
npm run lint
npm run build
npm run start
```

---

## Content Configuration (`src/config/site.ts`)

All editable copy, WhatsApp number (`+918789601387`), prefilled messages, service details, FAQ items, blog articles, legal clauses, and clearly marked placeholders live inside:

- `src/config/site.ts`

### Placeholders to Replace Before Production Launch
Search for `TODO` inside `src/config/site.ts`:
1. **`GA4_MEASUREMENT_ID`** — Add your Google Analytics 4 ID (`G-XXXXXXXXXX`) to activate `trackWhatsAppClick` events.
2. **`brand.email`** — Verify or replace `hello@playlaunch.space`.
3. **`brand.legalEntity`** — Add your registered company / business legal name & street/city address.
4. **`stats`** — Currently displays factual SLA targets (`2–3 Days`, `< 48 Hrs`, `< 30 Min`, `100%`). Replace or extend with verified historical counts (e.g., total apps shipped) once ready.
5. **`testimonials.items`** — Replace the 4 clearly labeled `[Placeholder]` review cards with verified client quotes and app categories.
6. **`legal.refund`** — Customize exact milestone-based refund terms for your business.

---

## Deployment & Domain Setup (`playlaunch.space`)

### Option 1: Vercel (Recommended for Next.js)
1. Push repository to GitHub/GitLab/Bitbucket.
2. Import project into Vercel (`Framework Preset: Next.js`).
3. Deploy (`npm run build` runs automatically).
4. Go to **Project Settings -> Domains**, add `playlaunch.space` and `www.playlaunch.space`.
5. At your DNS provider, configure:
   - `A` record `@` -> `76.76.21.21` (or Vercel-provided DNS values)
   - `CNAME` record `www` -> `cname.vercel-dns.com`

### Option 2: Netlify
1. Connect repo in Netlify with Next.js Runtime enabled (`Build command: npm run build`, `Publish directory: .next`).
2. Add `playlaunch.space` and `www.playlaunch.space` under **Domain management**.
3. Point apex `A` / `ALIAS` and `www` `CNAME` to Netlify DNS as prompted.

### Option 3: Cloudflare Pages / Workers (`@opennextjs/cloudflare`)
1. Install `@opennextjs/cloudflare` or configure Next.js adapter in Cloudflare Workers / Pages.
2. Alternatively, if deploying purely static HTML without Next Image Optimization server, add `images: { unoptimized: true }` and `output: "export"` in `next.config.ts` and configure `_headers` in `/public` for security headers.
3. Add `playlaunch.space` under Cloudflare Custom Domains and enable **Always Use HTTPS** + **Auto-minify / Brotli**.


---

## Automated Daily SEO & Content Pipeline (`/pipeline`)

See [pipeline/README.md](pipeline/README.md) for architecture details.

### First-time setup

1. **Run the Windows installer**:
   ```cmd
   setup_once.bat
   ```
   Verifies Python 3.11+, Node.js, and Git; creates `pipeline\.venv`; installs Python dependencies; copies `pipeline\.env.example` to `.env`; checks `git remote`; and optionally creates a `09:00` daily Windows Task Scheduler entry (`PlayLaunchDailySEO`).

2. **Add required API keys & accounts in `.env`** (never committed to Git):
   - **LLM Provider** (`LLM_PROVIDER=gemini|anthropic|openai`):
     - `GEMINI_API_KEY` (or `ANTHROPIC_API_KEY` / `OPENAI_API_KEY`)
   - **Legal Stock Image APIs** (at least one key recommended; branded studio fallback built in):
     - `UNSPLASH_ACCESS_KEY` (calls Unsplash's required download tracking endpoint automatically)
     - `PEXELS_API_KEY`
     - `PIXABAY_API_KEY`
   - **Google Search Console Service Account**:
     - Create a Google Cloud Service Account, save its JSON key file, set `GSC_SERVICE_ACCOUNT_JSON` and `GSC_SITE_URL=https://playlaunch.space/`.
     - Add the Service Account email address as an **Owner** of `playlaunch.space` in Google Search Console.
   - **IndexNow Key**:
     - Generate a 32-character hex key and set `INDEXNOW_KEY=...` in `.env` (auto-writes `/public/<key>.txt`).
   - **Optional Keyword & SERP APIs**:
     - `SERPAPI_KEY`, `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD`
   - **GitHub Credentials**:
     - Ensure `git push` works non-interactively against `origin`.

3. **Run a safe end-to-end dry run**:
   ```cmd
   run_daily.bat --dry-run
   ```

4. **Switching from `review` mode to `direct` mode**:
   - By default (`pipeline/config.yaml`), `publishing.publish_mode` is `"review"` (for the first 14 runs), pushing articles to `content/daily-YYYY-MM-DD` for your approval.
   - Once ready for automatic production deployment on `main`, edit `pipeline/config.yaml` and change `publish_mode: "review"` to `publish_mode: "direct"` (or set `PUBLISH_MODE=direct` in `.env`).
   - Use `run_daily.bat --review` anytime to force a review branch for an individual run.
