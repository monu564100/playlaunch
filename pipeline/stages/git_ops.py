from __future__ import annotations

import json
import os
import subprocess
from datetime import datetime, timezone
from typing import Any

from stages.utils import DATA_DIR, REPO_ROOT

RUN_HISTORY_PATH = DATA_DIR / "run_history.json"

ALLOWED_STAGE_PATHS = [
    "content",
    "public/images/blog",
    "public/og",
    "src/app/sitemap.ts",
    "src/app/blog/rss.xml",
    "src/app/news/rss.xml",
    "src/app/tech/rss.xml",
    "pipeline/data",
    "pipeline/out",
]


def _git(args: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", *args],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )


def _get_run_count() -> int:
    if not RUN_HISTORY_PATH.exists():
        return 0
    try:
        data = json.loads(RUN_HISTORY_PATH.read_text(encoding="utf-8"))
        return int(data.get("total_live_runs", 0))
    except Exception:
        return 0


def _increment_run_count(commit_hash: str) -> None:
    count = _get_run_count() + 1
    RUN_HISTORY_PATH.write_text(
        json.dumps(
            {
                "total_live_runs": count,
                "last_commit": commit_hash,
                "updated_at": datetime.now(timezone.utc).isoformat(),
            },
            indent=2,
        ),
        encoding="utf-8",
    )


def run_git_push(
    config: dict[str, Any],
    published: list[dict[str, Any]],
    dry_run: bool,
    no_push: bool,
    force_review: bool,
) -> dict[str, Any]:
    print("[Stage 10: GIT PUSH] Handling staging, branch mode & push verification...")
    today = datetime.now().date().isoformat()
    main_branch = config["site"].get("git_main_branch", "main")
    env_mode = (os.getenv("PUBLISH_MODE") or "").strip().lower()
    cfg_mode = str(config["publishing"].get("publish_mode", "review")).lower()
    publish_mode = "review" if force_review else (env_mode or cfg_mode)

    run_num = _get_run_count()
    threshold = int(config["publishing"].get("review_runs_threshold", 14))
    if publish_mode == "direct" and run_num < threshold:
        print(
            f"  [INFO] Note: total_live_runs={run_num} < {threshold}; running direct mode per explicit override."
        )

    target_branch = (
        f"content/daily-{today}" if publish_mode == "review" else main_branch
    )

    result: dict[str, Any] = {
        "mode": publish_mode,
        "branch": target_branch,
        "pushed": False,
        "commit_hash": "",
        "skipped_reason": "",
    }

    if dry_run or no_push:
        reason = "--dry-run" if dry_run else "--no-push"
        result["skipped_reason"] = f"Skipped git commit/push ({reason} active)"
        print(f"  [DRY-RUN] {result['skipped_reason']}. Target branch would be '{target_branch}'.")
        return result

    if publish_mode == "review":
        chk = _git(["checkout", "-B", target_branch])
        if chk.returncode != 0:
            raise RuntimeError(f"Could not switch to branch {target_branch}: {chk.stderr}")

    # Stage ONLY strictly allowed paths (plus IndexNow key file if created)
    for rel in ALLOWED_STAGE_PATHS:
        full = REPO_ROOT / rel
        if full.exists():
            _git(["add", "--", rel])

    indexnow_key = (os.getenv("INDEXNOW_KEY") or "").strip()
    if indexnow_key and (REPO_ROOT / "public" / f"{indexnow_key}.txt").exists():
        _git(["add", "--", f"public/{indexnow_key}.txt"])

    staged_res = _git(["diff", "--cached", "--name-only"])
    staged_files = [s for s in (staged_res.stdout or "").splitlines() if s.strip()]
    if not staged_files:
        result["skipped_reason"] = "No staged changes in allowed output paths."
        print("  [SKIP] No staged changes to commit.")
        return result

    commit_msg = f"content: daily publish {today} ({len(published)} articles)"
    cm_res = _git(["commit", "-m", commit_msg])
    if cm_res.returncode != 0:
        raise RuntimeError(f"git commit failed: {cm_res.stderr}")

    local_head = (_git(["rev-parse", "HEAD"]).stdout or "").strip()
    result["commit_hash"] = local_head

    if publish_mode == "direct":
        pull_res = _git(["pull", "--rebase", "origin", target_branch])
        if pull_res.returncode != 0:
            raise RuntimeError(f"git pull --rebase failed: {pull_res.stderr}")
        local_head = (_git(["rev-parse", "HEAD"]).stdout or "").strip()
        result["commit_hash"] = local_head

    pushed_ok = False
    last_err = ""
    for attempt in range(1, 4):
        push_res = _git(["push", "-u", "origin", target_branch])
        if push_res.returncode == 0:
            pushed_ok = True
            break
        last_err = push_res.stderr
        print(f"  [WARN] Push attempt {attempt}/3 failed: {last_err.strip()}")

    if not pushed_ok:
        raise RuntimeError(f"git push failed after 3 retries: {last_err}")

    remote_res = _git(["ls-remote", "origin", f"refs/heads/{target_branch}"])
    remote_head = (remote_res.stdout or "").split()[0] if remote_res.stdout else ""
    if remote_head != local_head:
        raise RuntimeError(
            f"Push verification mismatch: local HEAD ({local_head}) != remote HEAD ({remote_head})"
        )

    result["pushed"] = True
    _increment_run_count(local_head)
    print(f"  [OK] Pushed commit {local_head[:8]} to origin/{target_branch} (remote HEAD verified).")
    return result
