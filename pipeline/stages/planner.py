from __future__ import annotations

from typing import Any

from stages.utils import list_existing_articles, slugify


def _smart_title(text: str, max_len: int = 58) -> str:
    cleaned = " ".join(text.split())
    if len(cleaned) <= max_len:
        return cleaned
    trimmed = cleaned[: max_len - 1].rsplit(" ", 1)[0].rstrip(" .,:;-")
    return trimmed or cleaned[:max_len]


def _match_pillar(keyword: str, pillars: list[dict[str, Any]]) -> dict[str, Any]:
    kw_low = keyword.lower()
    for p in pillars:
        for pk in p["primary_keywords"]:
            if pk.lower() in kw_low or kw_low in pk.lower():
                return p
    if "transfer" in kw_low or "ownership" in kw_low:
        return pillars[1]
    if "aso" in kw_low or "screenshot" in kw_low or "listing" in kw_low:
        return pillars[2]
    if any(w in kw_low for w in ("policy", "reject", "data safety", "api", "testing", "verification")):
        return pillars[3]
    if any(w in kw_low for w in ("india", "bengaluru", "agency", "startup", "freelancer", "service")):
        return pillars[4]
    return pillars[0]


def _word_overlap_too_high(kw: str, used_phrases: list[str]) -> bool:
    stop = {"on", "for", "to", "in", "a", "an", "the", "app", "google", "play", "store"}
    tokens = set(kw.lower().split()) - stop
    if not tokens:
        return False
    for prev in used_phrases:
        prev_tokens = set(prev.lower().split()) - stop
        if not prev_tokens:
            continue
        overlap = len(tokens & prev_tokens) / max(len(tokens), len(prev_tokens))
        if overlap >= 0.70:
            return True
    return False


def _pick_unused_keyword(
    scored_keywords: list[dict[str, Any]],
    chosen_slugs: set[str],
    chosen_keywords_list: list[str],
    keywords_filter: tuple[str, ...] | None = None,
    closed_testing_blocked: bool = False,
) -> dict[str, Any]:
    for item in scored_keywords:
        kw = item["keyword"]
        low = kw.lower()
        if item["slug"] in chosen_slugs or item["already_covered"]:
            continue
        if _word_overlap_too_high(kw, chosen_keywords_list):
            continue
        if closed_testing_blocked and any(
            w in low for w in ("closed testing", "12 tester", "14 day", "personal console")
        ):
            continue
        if keywords_filter and not any(f in low for f in keywords_filter):
            continue
        return item

    for item in scored_keywords:
        low = item["keyword"].lower()
        if item["slug"] in chosen_slugs or item["already_covered"]:
            continue
        if _word_overlap_too_high(item["keyword"], chosen_keywords_list):
            continue
        if closed_testing_blocked and "closed testing" in low:
            continue
        return item

    return {
        "keyword": scored_keywords[0]["keyword"],
        "slug": scored_keywords[0]["slug"],
        "update_existing": True,
    }


def build_daily_plan(
    config: dict[str, Any],
    research: dict[str, Any],
    policy_status: dict[str, Any],
    count: int,
) -> list[dict[str, Any]]:
    print(f"[Stage 3: DAILY CONTENT PLAN] Planning {count} piece(s)...")
    slots = list(config["publishing"]["default_slots"])
    while len(slots) < count:
        slots.append("blog")
    slots = slots[:count]

    existing = list_existing_articles()
    existing_slugs = {a["slug"] for a in existing}
    chosen_slugs: set[str] = set()
    chosen_kws: list[str] = []
    scored = research["scored_keywords"]
    official_news = research.get("official_news", [])
    policy_pages = config["official_sources"]["google_play_policy_pages"]
    pillars = config["pillars"]
    closed_testing_changed = bool(policy_status.get("changed"))

    plan: list[dict[str, Any]] = []
    blog_counter = 0

    for idx, slot in enumerate(slots):
        if slot == "news":
            news_src = official_news[0] if official_news else None
            if news_src:
                news_title = news_src["title"]
                # Derive a topic-aligned primary keyword directly from the official news headline
                clean_topic = " ".join(
                    news_title.replace(":", " ").split()[:5]
                ).strip(" -.,")
                kw_item = {
                    "keyword": f"Google Play {clean_topic}"[:55]
                    if "google" not in clean_topic.lower()
                    and "play" not in clean_topic.lower()
                    else clean_topic,
                    "slug": slugify(clean_topic),
                }
                chosen_slugs.add(kw_item["slug"])
                chosen_kws.append(kw_item["keyword"])
                title = _smart_title(f"Android Update: {news_title}", 58)
                plan.append(
                    {
                        "slot": "news",
                        "section": "news",
                        "mode": "news_report",
                        "title": title,
                        "slug": slugify(title),
                        "primaryKeyword": kw_item["keyword"],
                        "secondaryKeywords": [
                            "Google Play policy update",
                            "Android developer news",
                        ],
                        "category": "Policy & Android News",
                        "tags": ["Google Play", "Android News", "Policy"],
                        "pillar": _match_pillar(news_title, pillars),
                        "source_urls": [news_src["url"], policy_pages[0]["url"]],
                        "primary_sources": [news_src, policy_pages[0]],
                        "news_summary": news_src.get("summary", ""),
                    }
                )
            else:
                pol = policy_pages[(idx + 3) % len(policy_pages)]
                if closed_testing_changed and "14151465" in pol["url"]:
                    pol = policy_pages[0]
                kw_item = _pick_unused_keyword(
                    scored,
                    chosen_slugs,
                    chosen_kws,
                    ("policy", "data safety", "verification", "api"),
                    closed_testing_changed,
                )
                chosen_slugs.add(kw_item["slug"])
                chosen_kws.append(kw_item["keyword"])
                title = _smart_title(f"{pol['title'].split(':')[0]} Explainer", 58)
                plan.append(
                    {
                        "slot": "news",
                        "section": "news",
                        "mode": "policy_explainer",
                        "title": title,
                        "slug": slugify(title),
                        "primaryKeyword": kw_item["keyword"],
                        "secondaryKeywords": [
                            "Google Play Console Help",
                            "Play policy compliance",
                        ],
                        "category": "Policy Explainers",
                        "tags": ["Play Policy", "Compliance", "Developer Rules"],
                        "pillar": _match_pillar(kw_item["keyword"], pillars),
                        "source_urls": [pol["url"], policy_pages[0]["url"]],
                        "primary_sources": [pol, policy_pages[0]],
                    }
                )

        elif slot == "tech":
            kw_item = _pick_unused_keyword(
                scored,
                chosen_slugs,
                chosen_kws,
                ("api", "data safety", "transfer", "bundle", "audit", "verification"),
                closed_testing_changed,
            )
            chosen_slugs.add(kw_item["slug"])
            chosen_kws.append(kw_item["keyword"])
            pillar = _match_pillar(kw_item["keyword"], pillars)
            kw_title = kw_item["keyword"].title()
            title = (
                _smart_title(f"{kw_title}: Technical Guide", 58)
                if len(kw_title) <= 40
                else _smart_title(kw_title, 58)
            )
            slug = slugify(kw_item["keyword"])
            plan.append(
                {
                    "slot": "tech",
                    "section": "tech",
                    "mode": "technical_guide",
                    "action": "update" if slug in existing_slugs else "create",
                    "title": title,
                    "slug": slug,
                    "primaryKeyword": kw_item["keyword"],
                    "secondaryKeywords": [
                        s["keyword"]
                        for s in scored[:8]
                        if s["keyword"].lower() != kw_item["keyword"].lower()
                    ][:3],
                    "category": "Technical Playbooks",
                    "tags": ["Android", "Play Console", "Technical Guide"],
                    "pillar": pillar,
                    "source_urls": [
                        policy_pages[4]["url"],
                        policy_pages[3]["url"],
                        policy_pages[0]["url"],
                    ],
                    "primary_sources": [
                        policy_pages[4],
                        policy_pages[3],
                        policy_pages[0],
                    ],
                }
            )

        elif slot == "bofu":
            kw_item = _pick_unused_keyword(
                scored,
                chosen_slugs,
                chosen_kws,
                ("india", "bengaluru", "service", "agency", "fast", "transfer", "fix"),
                closed_testing_changed,
            )
            chosen_slugs.add(kw_item["slug"])
            chosen_kws.append(kw_item["keyword"])
            pillar = _match_pillar(kw_item["keyword"], pillars)
            kw_title = kw_item["keyword"].title()
            title = _smart_title(
                f"{kw_title}: Fast Launch & Transfer"
                if len(kw_title) <= 32
                else kw_title,
                58,
            )
            slug = slugify(kw_item["keyword"])
            plan.append(
                {
                    "slot": "bofu",
                    "section": "blog",
                    "mode": "bofu_commercial",
                    "action": "update" if slug in existing_slugs else "create",
                    "title": title,
                    "slug": slug,
                    "primaryKeyword": kw_item["keyword"],
                    "secondaryKeywords": [
                        "publish app on Google Play",
                        "app ownership transfer Google Play",
                        "Play Store ASO services",
                    ],
                    "category": "Launch Services",
                    "tags": ["App Launch", "Google Play", "Ownership Transfer"],
                    "pillar": pillar,
                    "source_urls": [policy_pages[2]["url"], policy_pages[0]["url"]],
                    "primary_sources": [policy_pages[2], policy_pages[0]],
                }
            )

        else:
            blog_counter += 1
            filter_tuple = (
                ("aso", "screenshot", "feature graphic", "listing")
                if blog_counter % 2 == 1
                else ("verification", "organization", "data safety", "rejection", "transfer")
            )
            mode_variant = "evergreen_aso" if blog_counter % 2 == 1 else "evergreen_compliance"
            kw_item = _pick_unused_keyword(
                scored,
                chosen_slugs,
                chosen_kws,
                filter_tuple,
                closed_testing_changed,
            )
            chosen_slugs.add(kw_item["slug"])
            chosen_kws.append(kw_item["keyword"])
            pillar = _match_pillar(kw_item["keyword"], pillars)
            kw_title = kw_item["keyword"].title()
            title = _smart_title(
                f"Guide to {kw_title}"
                if len(kw_title) <= 46 and not kw_title.lower().startswith(("how", "why"))
                else kw_title,
                58,
            )
            slug = slugify(kw_item["keyword"])
            plan.append(
                {
                    "slot": "blog",
                    "section": "blog",
                    "mode": mode_variant,
                    "action": "update" if slug in existing_slugs else "create",
                    "title": title,
                    "slug": slug,
                    "primaryKeyword": kw_item["keyword"],
                    "secondaryKeywords": [
                        s["keyword"]
                        for s in scored[:12]
                        if s["keyword"].lower() != kw_item["keyword"].lower()
                    ][:3],
                    "category": pillar["title"],
                    "tags": ["Google Play", "ASO", "App Publishing"],
                    "pillar": pillar,
                    "source_urls": [
                        policy_pages[0]["url"],
                        policy_pages[5]["url"],
                    ],
                    "primary_sources": [policy_pages[0], policy_pages[5]],
                }
            )

    for i, item in enumerate(plan, start=1):
        print(
            f"  [{i}] ({item['section']}/{item['mode']}) {item['title']} | kw='{item['primaryKeyword']}'"
        )
    return plan
