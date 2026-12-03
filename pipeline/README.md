# PlayLaunch Daily SEO & Content Pipeline (`/pipeline`)

Headless Python 3.11+ automation pipeline for `playlaunch.space` triggered via `run_daily.bat`.

---

## First-time setup

Before running live daily publishing (`run_daily.bat`), complete these setup steps once:

1. **Run the installer**:
   ```cmd
   setup_once.bat
   ```
   This verifies Python 3.11+, Node.js, and Git, creates `pipeline\.venv`, installs Python packages, copies `pipeline\.env.example` to `.env`, checks your Git remote, and optionally registers a daily `09:00` Windows Task Scheduler task (`PlayLaunchDailySEO`).

2. **Add your required API keys & accounts in `.env`** (in the repo root):
   - **LLM Provider** (choose `LLM_PROVIDER=gemini`, `anthropic`, or `openai`):
     - `GEMINI_API_KEY` (Google AI Studio) — or `ANTHROPIC_API_KEY` / `OPENAI_API_KEY`
   - **Legal Stock Image APIs** (at least one recommended; optional built-in studio graphics fallback exists):
     - `UNSPLASH_ACCESS_KEY` (automatically triggers Unsplash's required download tracking endpoint)
     - `PEXELS_API_KEY`
     - `PIXABAY_API_KEY`
   - **Google Search Console Service Account**:
     - Create a Google Cloud Service Account, download its JSON key file (store it outside Git or ignored), set `GSC_SERVICE_ACCOUNT_JSON=path/to/service-account.json` and `GSC_SITE_URL=https://playlaunch.space/`.
     - Add the Service Account email address as **Owner** inside Google Search Console for `playlaunch.space`.
   - **IndexNow Key**:
     - Generate a 32-character hex key (e.g. `openssl rand -hex 16`), set `INDEXNOW_KEY=...` in `.env`. The pipeline automatically creates `/public/<INDEXNOW_KEY>.txt`.
   - **Optional Research Enrichment**:
     - `SERPAPI_KEY` or `DATAFORSEO_LOGIN` / `DATAFORSEO_PASSWORD` for People Also Ask & SERP features.
   - **GitHub Credentials**:
     - Ensure `git push` works non-interactively (Git Credential Manager / SSH key / PAT) against `origin`.

3. **Run a dry-run test**:
   ```cmd
   run_daily.bat --dry-run
   ```
   Inspect `/content`, `/public/images/blog`, `/public/og`, `/pipeline/out/backlinks`, and `/logs`.

---

## Switching from `review` Mode to `direct` Mode

By default, `pipeline/config.yaml` sets:

```yaml
publishing:
  publish_mode: "review"
  review_runs_threshold: 14
```

- In **`review` mode** (recommended for the first 14 runs), commits push to a daily branch `content/daily-YYYY-MM-DD` for your approval before merging to `main`.
- To switch to **`direct` mode** (auto-pushes directly to `main`, triggering Vercel/Netlify auto-deploy):
  1. Open `pipeline/config.yaml` and change `publish_mode: "review"` to `publish_mode: "direct"` (or set `PUBLISH_MODE=direct` in `.env`).
  2. You can always override any single run back to a review branch using:
     ```cmd
     run_daily.bat --review
     ```

---

## CLI Flags Supported by `run_daily.bat`

- `run_daily.bat --dry-run` — Runs end-to-end without pushing to Git or pinging live IndexNow/GSC endpoints.
- `run_daily.bat --count 3` — Generates 3 pieces instead of the default 5.
- `run_daily.bat --no-push` — Generates and runs `npm run build` locally without committing/pushing.
- `run_daily.bat --review` — Pushes to `content/daily-YYYY-MM-DD` even if `config.yaml` is set to `direct`.
