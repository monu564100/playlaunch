from __future__ import annotations

import json
from datetime import datetime, timezone
from typing import Any

from stages.utils import (
    DATA_DIR,
    OUT_DIR,
    dump_mdx,
    list_existing_articles,
    parse_mdx_frontmatter,
)

TOPICS_USED_PATH = DATA_DIR / "topics_used.json"


def _add_contextual_related_links(published: list[dict[str, Any]]) -> list[str]:
    """Safely adds internal links from older relevant articles to newly published ones."""
    updated_paths: list[str] = []
    if not published:
        return updated_paths

    existing = list_existing_articles()
    today = datetime.now().date().isoformat()

    for old_art in existing:
        # Only touch older articles not published in this batch
        if any(old_art["slug"] == p["slug"] for p in published):
            continue

        # Find a matching new article sharing pillar or category
        match = None
        old_pillar = str(old_art["frontmatter"].get("pillar") or "")
        for p in published:
            new_pillar = str(p["frontmatter"].get("pillar") or "")
            new_link = f"/{p['section']}/{p['slug']}"
            if new_link in old_art["body"]:
                continue
            if old_pillar and old_pillar == new_pillar:
                match = p
                break

        if not match:
            continue

        new_link = f"/{match['section']}/{match['slug']}"
        addition = f"\n\n- Related guide: [{match['frontmatter']['title']}]({new_link})\n"
        body = old_art["body"]
        if "## Related Reading" in body:
            new_body = body + addition
        else:
            new_body = body.rstrip() + f"\n\n## Related Reading{addition}"

        if new_body != body:
            fm = dict(old_art["frontmatter"])
            fm["dateModified"] = today
            old_art["path"].write_text(dump_mdx(fm, new_body), encoding="utf-8")
            updated_paths.append(str(old_art["path"]))

    return updated_paths


def run_seo_output(
    config: dict[str, Any], published: list[dict[str, Any]]
) -> dict[str, Any]:
    print("[Stage 7: SEO OUTPUT] Updating internal link graph, topics_used, and URL manifest...")
    base_url = config["site"]["url"].rstrip("/")

    updated_links = _add_contextual_related_links(published)
    if updated_links:
        print(f"  [OK] Added internal links inside {len(updated_links)} older article(s).")

    # Update topics_used.json
    used: list[dict[str, Any]] = []
    if TOPICS_USED_PATH.exists():
        used = json.loads(TOPICS_USED_PATH.read_text(encoding="utf-8"))
    seen_kw = {u.get("primaryKeyword", "").lower() for u in used}
    for p in published:
        kw = p["frontmatter"]["primaryKeyword"]
        if kw.lower() not in seen_kw:
            seen_kw.add(kw.lower())
            used.append(
                {
                    "primaryKeyword": kw,
                    "slug": p["slug"],
                    "section": p["section"],
                    "date": p["frontmatter"]["datePublished"],
                }
            )
    TOPICS_USED_PATH.write_text(json.dumps(used, indent=2), encoding="utf-8")

    # Gather all live URLs for indexing & verification
    all_articles = list_existing_articles()
    urls = [
        f"{base_url}/",
        f"{base_url}/blog",
        f"{base_url}/news",
        f"{base_url}/tech",
        f"{base_url}/app-audit",
        f"{base_url}/aso-assets",
        f"{base_url}/play-store-publishing",
        f"{base_url}/app-ownership-transfer",
    ]
    for a in all_articles:
        urls.append(f"{base_url}/{a['section']}/{a['slug']}")

    changed_urls = [f"{base_url}/{p['section']}/{p['slug']}" for p in published]
    manifest = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "sitemap_url": f"{base_url}/sitemap.xml",
        "rss_feeds": [
            f"{base_url}/blog/rss.xml",
            f"{base_url}/news/rss.xml",
            f"{base_url}/tech/rss.xml",
        ],
        "total_urls": len(urls),
        "changed_urls": changed_urls,
        "urls": urls,
    }
    manifest_path = OUT_DIR / "seo_urls.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"  [OK] SEO URL manifest saved ({len(urls)} URLs; {len(changed_urls)} newly changed).")
    return manifest
