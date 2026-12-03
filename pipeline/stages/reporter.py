from __future__ import annotations

import os
import subprocess
from datetime import datetime, timezone
from typing import Any

from stages.utils import LOGS_DIR


def _send_windows_toast(title: str, body: str) -> None:
    if os.name != "nt":
        return
    ps_script = (
        "[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] > $null;"
        "$xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent("
        "[Windows.UI.Notifications.ToastTemplateType]::ToastText02);"
        "$nodes = $xml.GetElementsByTagName('text');"
        f"$nodes[0].AppendChild($xml.CreateTextNode({repr(title)})) > $null;"
        f"$nodes[1].AppendChild($xml.CreateTextNode({repr(body)})) > $null;"
        "$toast = [Windows.UI.Notifications.ToastNotification]::new($xml);"
        "[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('PlayLaunchPipeline').Show($toast);"
    )
    try:
        subprocess.run(
            ["powershell", "-NoProfile", "-Command", ps_script],
            capture_output=True,
            timeout=5,
            check=False,
        )
    except Exception:
        pass


def write_daily_report(
    config: dict[str, Any],
    dry_run: bool,
    policy_status: dict[str, Any],
    research: dict[str, Any],
    published: list[dict[str, Any]],
    quarantined: list[dict[str, Any]],
    seo_manifest: dict[str, Any],
    indexing_status: dict[str, Any],
    backlink_info: dict[str, Any],
    git_result: dict[str, Any],
) -> str:
    print("[Stage 11: REPORT] Writing daily Markdown report...")
    today_str = datetime.now().date().isoformat()
    base_url = config["site"]["url"].rstrip("/")
    report_path = LOGS_DIR / f"{today_str}.md"

    lines = [
        f"# PlayLaunch Daily SEO & Content Report — {today_str}",
        "",
        f"- **Run mode**: `{'dry-run' if dry_run else 'live'}`",
        f"- **Policy Watch (Closed Testing)**: {'CHANGED — REVIEW REQUIRED' if policy_status.get('changed') else 'Unchanged (OK)'} ({policy_status.get('url')})",
        "",
        "## Research Summary",
        f"- Google Autocomplete / Trends / Seed scored keywords: {len(research.get('scored_keywords', []))}",
        f"- Community questions collected (Reddit/HN/Dev.to): {len(research.get('community_questions', []))}",
        f"- Official Android/Play news items found: {len(research.get('official_news', []))}",
        f"- Google Search Console opportunities: {len(research.get('gsc_opportunities', []))}",
        "",
        f"## Published Articles ({len(published)})",
    ]
    if published:
        for p in published:
            url = f"{base_url}/{p['section']}/{p['slug']}"
            lines.append(
                f"- **{p['frontmatter']['title']}** ({p.get('word_count', '?')}w) — {url} | Primary KW: `{p['frontmatter']['primaryKeyword']}`"
            )
    else:
        lines.append("- None published in this run.")

    lines.extend(["", f"## Quarantined / Failed QA ({len(quarantined)})"])
    if quarantined:
        for q in quarantined:
            lines.append(
                f"- `{q['slug']}` -> `{q.get('draft_path', 'content/_drafts')}` | Reasons: {', '.join(q.get('failures', []))}"
            )
    else:
        lines.append("- 0 failures — all planned pieces passed quality gates.")

    lines.extend(
        [
            "",
            "## SEO, Sitemap, Indexing & Backlinks",
            f"- **Sitemap URL**: {seo_manifest.get('sitemap_url')} ({seo_manifest.get('total_urls')} live URLs mapped)",
            f"- **IndexNow Status**: {indexing_status.get('indexnow')}",
            f"- **GSC Sitemap Submit**: {indexing_status.get('gsc_sitemap')}",
            f"- **Backlinks Draft File**: `{backlink_info.get('file')}` ({backlink_info.get('count')} tasks)",
            f"- **Weekly Linkable Asset Idea**: {backlink_info.get('weekly_asset')}",
            "",
            "## Git Status",
            f"- **Publish Mode / Target Branch**: `{git_result.get('mode')}` / `{git_result.get('branch')}`",
            f"- **Commit Hash**: `{git_result.get('commit_hash') or git_result.get('skipped_reason')}`",
            "",
            "## Compliance Notice",
            "- Any policy claim referencing how Google Play closed-testing rules interact with post-launch account transfers should be manually verified (**VERIFY**) against current Play Console Help rules before promoting.",
        ]
    )

    report_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"  [OK] Daily report saved to {report_path}")

    toast_msg = (
        f"Published: {len(published)} | Failed QA: {len(quarantined)} | "
        f"Mode: {'dry-run' if dry_run else git_result.get('mode')}"
    )
    _send_windows_toast("PlayLaunch Daily Pipeline", toast_msg)
    return str(report_path)
