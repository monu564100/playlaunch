from __future__ import annotations

import os
import subprocess
from pathlib import Path
from typing import Any

from stages.utils import PIPELINE_DIR, REPO_ROOT, make_http_session

LOCK_PATH = PIPELINE_DIR / "pipeline.lock"


def _pid_is_running(pid: int) -> bool:
    if pid <= 0:
        return False
    if os.name == "nt":
        proc = subprocess.run(
            ["tasklist", "/FI", f"PID eq {pid}", "/NH"],
            capture_output=True,
            text=True,
            check=False,
        )
        return str(pid) in (proc.stdout or "")
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def acquire_lock() -> None:
    if LOCK_PATH.exists():
        try:
            old_pid = int(LOCK_PATH.read_text(encoding="utf-8").strip())
        except ValueError:
            old_pid = -1
        if old_pid > 0 and _pid_is_running(old_pid):
            raise RuntimeError(
                f"Another pipeline run is active (PID {old_pid}). Remove {LOCK_PATH} only if stale."
            )
        LOCK_PATH.unlink(missing_ok=True)
    LOCK_PATH.write_text(str(os.getpid()), encoding="utf-8")


def release_lock() -> None:
    LOCK_PATH.unlink(missing_ok=True)


def _run_git(args: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", *args],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )


def run_preflight(
    config: dict[str, Any], dry_run: bool, no_push: bool
) -> dict[str, Any]:
    print("[Stage 1: PREFLIGHT] Running pre-flight checks...")
    acquire_lock()

    status_info: dict[str, Any] = {
        "internet": False,
        "llm_configured": False,
        "git_branch": "",
        "git_clean": False,
        "remote_ok": False,
        "warnings": [],
    }

    # 1. Internet check
    session = make_http_session()
    for test_url in (
        "https://suggestqueries.google.com/complete/search?client=firefox&q=android",
        "https://api.github.com",
    ):
        try:
            resp = session.get(test_url, timeout=8)
            if resp.status_code < 500:
                status_info["internet"] = True
                break
        except Exception:
            continue
    if not status_info["internet"]:
        raise RuntimeError("No internet connectivity detected during preflight.")
    print("  [OK] Internet connectivity verified.")

    # 2. Environment / LLM check
    provider = (os.getenv("LLM_PROVIDER") or "gemini").strip().lower()
    key_map = {
        "gemini": "GEMINI_API_KEY",
        "anthropic": "ANTHROPIC_API_KEY",
        "openai": "OPENAI_API_KEY",
    }
    key_name = key_map.get(provider, "GEMINI_API_KEY")
    has_key = bool((os.getenv(key_name) or "").strip())
    status_info["llm_configured"] = has_key
    status_info["llm_provider"] = provider

    if not has_key:
        if dry_run:
            msg = f"{key_name} is blank in .env — dry-run will use source-grounded fallback synthesis."
            status_info["warnings"].append(msg)
            print(f"  [WARN] {msg}")
        else:
            raise RuntimeError(
                f"Missing {key_name} in .env for LLM_PROVIDER={provider}. Fill .env or run with --dry-run."
            )
    else:
        print(f"  [OK] LLM provider '{provider}' configured ({key_name} present).")

    # 3. Git remote, branch, status check
    branch_res = _run_git(["rev-parse", "--abbrev-ref", "HEAD"])
    branch = (branch_res.stdout or "").strip()
    status_info["git_branch"] = branch
    if not branch or branch_res.returncode != 0:
        raise RuntimeError("Not inside a valid Git repository.")

    remote_res = _run_git(["remote", "get-url", "origin"])
    if remote_res.returncode != 0 or not (remote_res.stdout or "").strip():
        msg = "Git remote 'origin' is not configured."
        if dry_run or no_push:
            status_info["warnings"].append(msg)
            print(f"  [WARN] {msg}")
        else:
            raise RuntimeError(msg)
    else:
        status_info["remote_ok"] = True
        print(f"  [OK] Git remote origin: {remote_res.stdout.strip()} (HEAD={branch})")

    dirty_res = _run_git(["status", "--porcelain"])
    dirty_lines = [l for l in (dirty_res.stdout or "").splitlines() if l.strip()]
    status_info["git_clean"] = len(dirty_lines) == 0

    if dirty_lines:
        msg = f"Working tree has {len(dirty_lines)} uncommitted path(s)."
        if dry_run or no_push:
            status_info["warnings"].append(msg)
            print(f"  [WARN] {msg} Continuing because --dry-run/--no-push is active.")
        else:
            raise RuntimeError(
                f"{msg} Clean or commit changes before running live automated publishing."
            )
    else:
        print("  [OK] Git working tree is clean.")

    # 4. Pull --rebase (live mode with clean tree)
    if not dry_run and not no_push and status_info["remote_ok"] and status_info["git_clean"]:
        main_branch = config["site"].get("git_main_branch", "main")
        pull_res = _run_git(["pull", "--rebase", "origin", main_branch])
        if pull_res.returncode != 0:
            raise RuntimeError(f"git pull --rebase failed: {pull_res.stderr}")
        print(f"  [OK] Synced with origin/{main_branch}.")

    return status_info
