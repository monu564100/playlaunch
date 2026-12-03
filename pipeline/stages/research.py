from __future__ import annotations

import json
import os
import string
from datetime import datetime, timezone
from typing import Any

import feedparser
from bs4 import BeautifulSoup

from stages.utils import (
    DATA_DIR,
    list_existing_articles,
    make_http_session,
    slugify,
)

KEYWORDS_PATH = DATA_DIR / "keywords.json"
TOPICS_USED_PATH = DATA_DIR / "topics_used.json"


def _fetch_google_autocomplete(session, seeds: list[str]) -> list[str]:
    suggestions: list[str] = []
    # Run seed + compact A-Z expansion on top 3 core seeds to stay fast & polite
    queries = list(seeds)
    for core_seed in seeds[:3]:
        for ch in string.ascii_lowercase[:6]:
            queries.append(f"{core_seed} {ch}")

    seen = set()
    for q in queries[:30]:
        try:
            r = session.get(
                "https://suggestqueries.google.com/complete/search",
                params={"client": "firefox", "q": q},
                timeout=6,
            )
            if r.status_code == 200:
                payload = r.json()
                for s in payload[1]:
                    clean = str(s).strip()
                    if clean and clean.lower() not in seen:
                        seen.add(clean.lower())
                        suggestions.append(clean)
        except Exception:
            continue
    return suggestions


def _fetch_pytrends_rising(seeds: list[str]) -> list[str]:
    rising: list[str] = []
    try:
        from pytrends.request import TrendReq

        pytrends = TrendReq(hl="en-US", tz=330, timeout=(6, 12))
        batch = seeds[:4]
        pytrends.build_payload(batch, cat=0, timeframe="today 3-m", geo="")
        related = pytrends.related_queries()
        for kw, buckets in (related or {}).items():
            df_rising = (buckets or {}).get("rising")
            if df_rising is not None and not df_rising.empty:
                for val in df_rising["query"].head(5).tolist():
                    rising.append(str(val).strip())
    except Exception:
        # Google Trends frequently rate-limits headless servers; fail safely
        pass
    return rising


def _fetch_gsc_opportunities() -> list[dict[str, Any]]:
    sa_path = (os.getenv("GSC_SERVICE_ACCOUNT_JSON") or "").strip()
    site_url = (os.getenv("GSC_SITE_URL") or "").strip()
    if not sa_path or not site_url or not os.path.exists(sa_path):
        return []
    try:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build

        creds = service_account.Credentials.from_service_account_file(
            sa_path, scopes=["https://www.googleapis.com/auth/webmasters.readonly"]
        )
        svc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
        end_dt = datetime.now(timezone.utc).date()
        start_dt = end_dt.replace(day=max(1, end_dt.day - 27))
        body = {
            "startDate": start_dt.isoformat(),
            "endDate": end_dt.isoformat(),
            "dimensions": ["query"],
            "rowLimit": 50,
        }
        res = svc.searchanalytics().query(siteUrl=site_url, body=body).execute()
        opps = []
        for row in res.get("rows", []):
            impr = row.get("impressions", 0)
            ctr = row.get("ctr", 0.0)
            pos = row.get("position", 99.0)
            if (impr >= 20 and ctr < 0.03) or (8.0 <= pos <= 30.0):
                opps.append(
                    {
                        "query": row["keys"][0],
                        "impressions": impr,
                        "ctr": ctr,
                        "position": pos,
                    }
                )
        return opps
    except Exception as exc:
        print(f"  [WARN] GSC API query skipped: {exc}")
        return []


def _fetch_community_questions(session, config: dict[str, Any]) -> list[dict[str, Any]]:
    questions: list[dict[str, Any]] = []

    # 1. Reddit JSON API
    for sub in config["community_sources"]["subreddits"]:
        try:
            r = session.get(
                f"https://www.reddit.com/r/{sub}/hot.json?limit=15", timeout=8
            )
            if r.status_code == 200:
                children = r.json().get("data", {}).get("children", [])
                for item in children:
                    d = item.get("data", {})
                    title = str(d.get("title") or "").strip()
                    if any(
                        k in title.lower()
                        for k in (
                            "play",
                            "publish",
                            "reject",
                            "console",
                            "tester",
                            "aso",
                            "android",
                            "policy",
                            "aab",
                            "transfer",
                        )
                    ):
                        questions.append(
                            {
                                "source": f"reddit/r/{sub}",
                                "title": title,
                                "url": f"https://www.reddit.com{d.get('permalink', '')}",
                            }
                        )
        except Exception:
            continue

    # 2. Hacker News Algolia API
    for hnq in config["community_sources"]["hn_queries"]:
        try:
            r = session.get(
                "https://hn.algolia.com/api/v1/search",
                params={"query": hnq, "tags": "story", "hitsPerPage": 8},
                timeout=8,
            )
            if r.status_code == 200:
                for hit in r.json().get("hits", []):
                    title = str(hit.get("title") or "").strip()
                    url = hit.get("url") or f"https://news.ycombinator.com/item?id={hit.get('objectID')}"
                    if title:
                        questions.append(
                            {"source": "hackernews", "title": title, "url": url}
                        )
        except Exception:
            continue

    # 3. Dev.to public API
    for tag in config["community_sources"]["devto_tags"]:
        try:
            r = session.get(
                "https://dev.to/api/articles",
                params={"tag": tag, "per_page": 8},
                timeout=8,
            )
            if r.status_code == 200:
                for art in r.json():
                    title = str(art.get("title") or "").strip()
                    url = str(art.get("url") or "").strip()
                    if title and url:
                        questions.append(
                            {"source": "dev.to", "title": title, "url": url}
                        )
        except Exception:
            continue

    return questions


def _fetch_official_news(session, config: dict[str, Any]) -> list[dict[str, Any]]:
    news_items: list[dict[str, Any]] = []
    rss_url = config["official_sources"]["android_blog_rss"]
    try:
        r = session.get(rss_url, timeout=10)
        if r.status_code == 200:
            parsed = feedparser.parse(r.text)
            for entry in parsed.entries[:12]:
                title = str(getattr(entry, "title", "")).strip()
                link = str(getattr(entry, "link", "")).strip()
                published = str(getattr(entry, "published", "")).strip()
                summary = BeautifulSoup(
                    str(getattr(entry, "summary", "")), "lxml"
                ).get_text(" ", strip=True)
                if title and link:
                    relevant = any(
                        w in f"{title} {summary}".lower()
                        for w in (
                            "google play",
                            "play console",
                            "play policy",
                            "target api",
                            "data safety",
                            "app bundle",
                            "closed testing",
                            "play billing",
                        )
                    )
                    if relevant:
                        news_items.append(
                            {
                                "title": title,
                                "url": link,
                                "publisher": "Android Developers Blog",
                                "published": published,
                                "summary": summary[:400],
                            }
                        )
    except Exception:
        pass
    return news_items


def _fetch_optional_serp_paa(session, seed: str) -> list[str]:
    serp_key = (os.getenv("SERPAPI_KEY") or "").strip()
    if not serp_key:
        return []
    try:
        r = session.get(
            "https://serpapi.com/search.json",
            params={"q": seed, "api_key": serp_key, "engine": "google"},
            timeout=10,
        )
        if r.status_code == 200:
            return [
                str(q.get("question", "")).strip()
                for q in r.json().get("related_questions", [])
                if q.get("question")
            ]
    except Exception:
        pass
    return []


def _score_keyword(
    kw: str,
    existing_keywords: set[str],
    used_keywords: set[str],
    gsc_queries: set[str],
    trending_set: set[str],
) -> dict[str, Any]:
    kw_lower = kw.lower().strip()
    relevance = 0
    for term in (
        "google play",
        "play store",
        "play console",
        "android",
        "publish",
        "aso",
        "transfer",
        "rejection",
        "policy",
        "data safety",
        "closed testing",
        "target api",
        "india",
        "bengaluru",
    ):
        if term in kw_lower:
            relevance += 12
    relevance = min(40, max(10, relevance))

    intent = 20 if any(w in kw_lower for w in ("service", "agency", "hire", "transfer", "fix", "how to")) else 14
    freshness = 20 if kw_lower in trending_set else 10
    competition_est = 15 if len(kw_lower.split()) >= 4 else 9
    gsc_bonus = 15 if kw_lower in gsc_queries else 0

    already_covered = kw_lower in existing_keywords or kw_lower in used_keywords
    gap_score = 0 if already_covered else 20

    total = relevance + intent + freshness + competition_est + gsc_bonus + gap_score
    return {
        "keyword": kw,
        "slug": slugify(kw),
        "score": total,
        "already_covered": already_covered,
        "is_trending": kw_lower in trending_set,
        "gsc_opportunity": kw_lower in gsc_queries,
    }


def run_research(config: dict[str, Any]) -> dict[str, Any]:
    print("[Stage 2: KEYWORD & TREND RESEARCH] Gathering keywords, trends & official sources...")
    session = make_http_session()
    seeds: list[str] = list(config["keyword_seeds"])

    existing_articles = list_existing_articles()
    existing_keywords = {
        a["primaryKeyword"].lower().strip()
        for a in existing_articles
        if a["primaryKeyword"]
    }

    topics_used: list[dict[str, Any]] = []
    if TOPICS_USED_PATH.exists():
        topics_used = json.loads(TOPICS_USED_PATH.read_text(encoding="utf-8"))
    used_keywords = {t.get("primaryKeyword", "").lower().strip() for t in topics_used}

    autocomplete = _fetch_google_autocomplete(session, seeds)
    print(f"  [OK] Google Autocomplete suggestions collected: {len(autocomplete)}")

    rising = _fetch_pytrends_rising(seeds)
    print(f"  [OK] Google Trends rising queries collected: {len(rising)}")

    gsc_opps = _fetch_gsc_opportunities()
    gsc_queries = {o["query"].lower().strip() for o in gsc_opps}
    print(f"  [OK] GSC opportunities found: {len(gsc_opps)}")

    community = _fetch_community_questions(session, config)
    print(f"  [OK] Community questions (Reddit/HN/Dev.to): {len(community)}")

    official_news = _fetch_official_news(session, config)
    print(f"  [OK] Official Android/Play news candidates: {len(official_news)}")

    paa_questions = _fetch_optional_serp_paa(session, seeds[0])

    trending_set = {r.lower().strip() for r in rising}
    candidate_pool: list[str] = []
    seen_kw = set()
    for kw in [*seeds, *gsc_queries, *rising, *autocomplete]:
        clean = kw.strip()
        low = clean.lower()
        if clean and low not in seen_kw:
            seen_kw.add(low)
            candidate_pool.append(clean)

    scored = [
        _score_keyword(kw, existing_keywords, used_keywords, gsc_queries, trending_set)
        for kw in candidate_pool
    ]
    scored.sort(key=lambda x: x["score"], reverse=True)

    research_payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "scored_keywords": scored[:80],
        "community_questions": community[:30],
        "official_news": official_news[:12],
        "paa_questions": paa_questions[:15],
        "gsc_opportunities": gsc_opps[:20],
        "existing_articles_count": len(existing_articles),
    }

    KEYWORDS_PATH.write_text(
        json.dumps(research_payload, indent=2), encoding="utf-8"
    )
    if not TOPICS_USED_PATH.exists():
        initial_used = [
            {
                "primaryKeyword": a["primaryKeyword"],
                "slug": a["slug"],
                "section": a["section"],
                "date": a["datePublished"],
            }
            for a in existing_articles
            if a["primaryKeyword"]
        ]
        TOPICS_USED_PATH.write_text(
            json.dumps(initial_used, indent=2), encoding="utf-8"
        )

    return research_payload
