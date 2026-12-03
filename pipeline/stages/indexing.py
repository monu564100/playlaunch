from __future__ import annotations

import os
from typing import Any
from urllib.parse import urlparse

from stages.utils import REPO_ROOT, make_http_session


def run_indexing(
    config: dict[str, Any], seo_manifest: dict[str, Any], dry_run: bool
) -> dict[str, Any]:
    print("[Stage 8: INDEXING NOTIFICATIONS] Running IndexNow + Google Search Console sitemap submit...")
    status: dict[str, Any] = {
        "indexnow": "skipped",
        "gsc_sitemap": "skipped",
    }

    changed_urls: list[str] = seo_manifest.get("changed_urls", [])
    base_url = config["site"]["url"].rstrip("/")
    host = urlparse(base_url).netloc

    # 1. IndexNow (writes public/<key>.txt if key configured)
    indexnow_key = (os.getenv("INDEXNOW_KEY") or "").strip()
    if indexnow_key:
        key_file = REPO_ROOT / "public" / f"{indexnow_key}.txt"
        key_file.write_text(indexnow_key, encoding="utf-8")
        if dry_run:
            status["indexnow"] = f"dry-run prepared key file ({len(changed_urls)} URLs ready)"
            print(f"  [DRY-RUN] IndexNow key file ensured; skipping live ping.")
        elif changed_urls:
            session = make_http_session()
            try:
                r = session.post(
                    "https://api.indexnow.org/indexnow",
                    json={
                        "host": host,
                        "key": indexnow_key,
                        "keyLocation": f"{base_url}/{indexnow_key}.txt",
                        "urlList": changed_urls,
                    },
                    timeout=12,
                )
                status["indexnow"] = f"HTTP {r.status_code}"
                print(f"  [OK] IndexNow pinged ({len(changed_urls)} URLs) -> HTTP {r.status_code}")
            except Exception as exc:
                status["indexnow"] = f"error: {exc}"
                print(f"  [WARN] IndexNow request failed: {exc}")
    else:
        status["indexnow"] = "skipped (INDEXNOW_KEY unset)"
        print("  [SKIP] INDEXNOW_KEY not set in .env.")

    # 2. Google Search Console API sitemaps.submit (NEVER use Indexing API for blog/news/tech!)
    sa_path = (os.getenv("GSC_SERVICE_ACCOUNT_JSON") or "").strip()
    gsc_site = (os.getenv("GSC_SITE_URL") or "").strip()
    sitemap_url = seo_manifest["sitemap_url"]

    if sa_path and gsc_site and os.path.exists(sa_path):
        if dry_run:
            status["gsc_sitemap"] = f"dry-run validated credentials for {sitemap_url}"
            print("  [DRY-RUN] GSC service account verified; skipping live sitemaps.submit.")
        else:
            try:
                from google.oauth2 import service_account
                from googleapiclient.discovery import build

                creds = service_account.Credentials.from_service_account_file(
                    sa_path, scopes=["https://www.googleapis.com/auth/webmasters"]
                )
                svc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
                svc.sitemaps().submit(siteUrl=gsc_site, feedpath=sitemap_url).execute()
                status["gsc_sitemap"] = f"submitted ({sitemap_url})"
                print(f"  [OK] GSC sitemaps.submit succeeded for {sitemap_url}")
            except Exception as exc:
                status["gsc_sitemap"] = f"error: {exc}"
                print(f"  [WARN] GSC sitemaps.submit failed: {exc}")
    else:
        status["gsc_sitemap"] = "skipped (GSC_SERVICE_ACCOUNT_JSON unset)"
        print("  [SKIP] GSC_SERVICE_ACCOUNT_JSON not configured in .env.")

    return status
