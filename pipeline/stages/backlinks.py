from __future__ import annotations

import csv
from datetime import datetime, timedelta, timezone
from typing import Any
from urllib.parse import urljoin

from bs4 import BeautifulSoup

from stages.utils import DATA_DIR, OUT_DIR, make_http_session

BACKLINKS_CSV = DATA_DIR / "backlinks.csv"


def _scan_broken_links_on_resources(session, urls: list[str]) -> list[dict[str, str]]:
    broken: list[dict[str, str]] = []
    for page_url in urls[:2]:
        try:
            r = session.get(page_url, timeout=10)
            if r.status_code != 200:
                continue
            soup = BeautifulSoup(r.text, "lxml")
            checked = 0
            for a in soup.find_all("a", href=True):
                href = urljoin(page_url, a["href"])
                if not href.startswith("http"):
                    continue
                if "developer.android.com" in href or "github.com" in href:
                    continue
                checked += 1
                if checked > 8:
                    break
                try:
                    hr = session.head(href, timeout=5, allow_redirects=True)
                    if hr.status_code == 404 or hr.status_code == 410:
                        broken.append(
                            {
                                "source_page": page_url,
                                "dead_url": href,
                                "anchor": a.get_text(" ", strip=True)[:80],
                            }
                        )
                except Exception:
                    continue
        except Exception:
            continue
    return broken


def _load_existing_csv_targets() -> set[str]:
    targets = set()
    if not BACKLINKS_CSV.exists():
        return targets
    with open(BACKLINKS_CSV, "r", encoding="utf-8", newline="") as fh:
        for row in csv.DictReader(fh):
            targets.add(row.get("target", "").strip())
    return targets


def _append_csv_rows(rows: list[dict[str, str]]) -> None:
    file_exists = BACKLINKS_CSV.exists()
    with open(BACKLINKS_CSV, "a", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(
            fh, fieldnames=["target", "date", "status", "link_url"]
        )
        if not file_exists:
            writer.writeheader()
        for r in rows:
            writer.writerow(r)


def run_backlinks_assistant(
    config: dict[str, Any],
    research: dict[str, Any],
    published: list[dict[str, Any]],
) -> dict[str, Any]:
    print("[Stage 9: BACKLINK ASSISTANT] Generating white-hat outreach & syndication drafts...")
    session = make_http_session()
    today = datetime.now().date()
    today_str = today.isoformat()
    syndicate_date = (today + timedelta(days=5)).isoformat()
    base_url = config["site"]["url"].rstrip("/")

    lead_article = (
        published[0]
        if published
        else {
            "section": "blog",
            "slug": "google-play-app-rejection-reasons",
            "frontmatter": {
                "title": "Google Play App Rejection Reasons and How to Avoid Them",
                "description": "Why Android apps get rejected on Google Play and how to audit builds upfront.",
                "primaryKeyword": "why was my app rejected on Google Play",
            },
        }
    )
    art_url = f"{base_url}/{lead_article['section']}/{lead_article['slug']}"
    art_title = lead_article["frontmatter"]["title"]

    broken_links = _scan_broken_links_on_resources(
        session, config["backlinks"]["broken_link_scan_pages"]
    )
    community = research.get("community_questions", [])
    existing_targets = _load_existing_csv_targets()
    max_opps = config["limits"]["max_backlink_opportunities"]

    opportunities: list[dict[str, str]] = []

    # 1. Syndication drafts (3-7 days AFTER original indexed, rel=canonical)
    for platform in ("Dev.to", "Hashnode", "Medium", "LinkedIn Articles"):
        opportunities.append(
            {
                "type": "Canonical Syndication",
                "target": f"{platform} ({syndicate_date})",
                "why": f"Syndicate '{art_title}' 5 days after indexing with rel=canonical -> {art_url}",
                "draft": (
                    f"Canonical URL: {art_url}\n"
                    f"Publish Date: {syndicate_date} (wait until Google Search Console shows original indexed)\n"
                    f"Title: {art_title}\n"
                    f"Intro Note: Originally published on PlayLaunch ({art_url}).\n"
                ),
                "link_url": art_url,
            }
        )

    # 2. Helpful disclosed community answer drafts (Reddit / HN / Stack Overflow / Quora)
    for comm in community[:2]:
        opportunities.append(
            {
                "type": "Disclosed Community Answer (Human Review Only)",
                "target": comm["url"],
                "why": f"Relevant thread on {comm['source']}: \"{comm['title'][:80]}\"",
                "draft": (
                    f"Disclosure: Sharing from our team's Android release checklists at PlayLaunch ({base_url}).\n"
                    f"Answer Draft: Check your merged AndroidManifest.xml and verify every SDK dependency against "
                    f"your Data Safety form before uploading a fresh .aab. Full checklist: {art_url}"
                ),
                "link_url": comm["url"],
            }
        )

    # 3. Guest post & podcast guest outreach
    opportunities.append(
        {
            "type": "Guest Post / Expert Quote Pitch",
            "target": "Android & Indie Maker Publications / Podcasts",
            "why": "Editorial pitch sharing real Play Console pre-submission audit patterns.",
            "draft": (
                f"Subject: Practical Play Store launch & ownership transfer guide for Android founders\n"
                f"Pitch: Hi team — we put together a technical pre-submission audit checklist covering Data Safety "
                f"and Play Console transfer rules ({art_url}). Happy to contribute an original vendor-neutral walkthrough."
            ),
            "link_url": art_url,
        }
    )

    # 4. Broken-link outreach findings (or seed check if none dead)
    if broken_links:
        for b in broken_links[:2]:
            opportunities.append(
                {
                    "type": "Broken-Link Replacement Outreach",
                    "target": b["source_page"],
                    "why": f"Dead link found: {b['dead_url']} (anchor: '{b['anchor']}')",
                    "draft": (
                        f"Hi maintainer — noticed a dead link ({b['dead_url']}) on {b['source_page']}. "
                        f"If useful for readers, our updated guide ({art_url}) covers that Play Console topic cleanly."
                    ),
                    "link_url": b["source_page"],
                }
            )
    else:
        opportunities.append(
            {
                "type": "Resource Page Audit",
                "target": config["backlinks"]["broken_link_scan_pages"][0],
                "why": "Checked sample links (0 dead 404/410 links detected today); expand scan list in config.yaml.",
                "draft": "No automated outreach sent; verify curated Android startup resource lists manually.",
                "link_url": config["backlinks"]["broken_link_scan_pages"][0],
            }
        )

    # 5. Directory checklist entry (next uncompleted one)
    for d in config["backlinks"]["directories"]:
        if len(opportunities) >= max_opps:
            break
        if d["name"] not in existing_targets:
            opportunities.append(
                {
                    "type": "One-Time Directory / Profile",
                    "target": d["name"],
                    "why": d["notes"],
                    "draft": f"Create verified profile at {d['url']} pointing to {base_url} (Bengaluru + Worldwide).",
                    "link_url": d["url"],
                }
            )
            break

    opportunities = opportunities[:max_opps]

    # Weekly linkable asset idea
    week_idx = today.isocalendar().week % len(config["backlinks"]["linkable_assets_weekly"])
    weekly_asset = config["backlinks"]["linkable_assets_weekly"][week_idx]

    md_lines = [
        f"# PlayLaunch White-Hat Backlink Assistant — {today_str}",
        "",
        f"Generated up to {len(opportunities)} human-reviewed tasks (strictly zero paid links, PBNs, spam, or auto-posting).",
        "",
        "## Weekly Linkable Asset Idea",
        f"- **Idea**: {weekly_asset}",
        "",
        "## Today's Backlink & Distribution Tasks",
        "",
    ]
    csv_new_rows: list[dict[str, str]] = []
    for idx, opp in enumerate(opportunities, start=1):
        md_lines.extend(
            [
                f"### {idx}. [{opp['type']}] {opp['target']}",
                f"- **Why it fits**: {opp['why']}",
                f"- **Draft / Action**:",
                "```text",
                opp["draft"].strip(),
                "```",
                "",
            ]
        )
        if opp["target"] not in existing_targets:
            existing_targets.add(opp["target"])
            csv_new_rows.append(
                {
                    "target": opp["target"],
                    "date": today_str,
                    "status": "drafted",
                    "link_url": opp["link_url"],
                }
            )

    md_lines.extend(
        [
            "## One-Time Directory & Profile Checklist",
            "",
        ]
    )
    for d in config["backlinks"]["directories"]:
        md_lines.append(f"- [ ] **{d['name']}** ({d['url']}) — {d['notes']}")

    out_md = OUT_DIR / "backlinks" / f"{today_str}.md"
    out_md.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    if csv_new_rows:
        _append_csv_rows(csv_new_rows)

    print(f"  [OK] Wrote {len(opportunities)} backlink tasks to {out_md}")
    return {
        "file": str(out_md),
        "count": len(opportunities),
        "weekly_asset": weekly_asset,
        "csv_added": len(csv_new_rows),
    }
