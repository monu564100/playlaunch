from __future__ import annotations

import hashlib
import json
from datetime import datetime, timezone
from typing import Any

from bs4 import BeautifulSoup

from stages.utils import DATA_DIR, make_http_session

POLICY_STATE_PATH = DATA_DIR / "policy_state.json"


def _extract_main_policy_text(html: str) -> str:
    soup = BeautifulSoup(html, "lxml")
    for tag in soup(["script", "style", "nav", "footer", "header"]):
        tag.decompose()
    article = soup.find("article") or soup.find("main") or soup.body
    text = article.get_text(" ", strip=True) if article else soup.get_text(" ", strip=True)
    return " ".join(text.split())


def check_closed_testing_policy(config: dict[str, Any]) -> dict[str, Any]:
    print("[Policy Watch] Checking Google Play closed-testing official help page...")
    url = config["policy_watch"]["closed_testing_url"]
    session = make_http_session()

    prior: dict[str, Any] = {}
    if POLICY_STATE_PATH.exists():
        prior = json.loads(POLICY_STATE_PATH.read_text(encoding="utf-8"))

    result: dict[str, Any] = {
        "url": url,
        "fetched": False,
        "changed": False,
        "sha256": prior.get("sha256", ""),
        "excerpt": prior.get("excerpt", ""),
        "checked_at": datetime.now(timezone.utc).isoformat(),
    }

    try:
        resp = session.get(url, timeout=15)
        if resp.status_code != 200:
            print(f"  [WARN] Policy page HTTP {resp.status_code}; retaining prior hash.")
            return result

        clean_text = _extract_main_policy_text(resp.text)
        # Keep the core substantive body to avoid noisy boilerplate footer diffs
        core_text = clean_text[:6000]
        new_hash = hashlib.sha256(core_text.encode("utf-8")).hexdigest()

        old_hash = prior.get("sha256")
        changed = bool(old_hash and old_hash != new_hash)
        result.update(
            {
                "fetched": True,
                "changed": changed,
                "sha256": new_hash,
                "excerpt": core_text[:1800],
            }
        )

        POLICY_STATE_PATH.write_text(
            json.dumps(result, indent=2), encoding="utf-8"
        )
        if changed:
            print(
                "  [ALERT] Closed-testing official help page CHANGED! Blocking closed-testing articles for review."
            )
        else:
            print("  [OK] Closed-testing policy hash verified (no unexpected change).")
    except Exception as exc:
        print(f"  [WARN] Could not reach policy watch URL ({exc}); retaining prior state.")

    return result
