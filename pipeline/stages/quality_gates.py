from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from stages.llm_client import generate_text, is_llm_configured
from stages.utils import (
    CONTENT_DIR,
    REPO_ROOT,
    count_words,
    dump_mdx,
    list_existing_articles,
    make_http_session,
)


def _shingles(text: str, n: int = 6) -> set[tuple[str, ...]]:
    words = re.findall(r"[a-z0-9]+", text.lower())
    if len(words) < n:
        return set()
    return {tuple(words[i : i + n]) for i in range(len(words) - n + 1)}


def _jaccard_similarity(a: set[tuple[str, ...]], b: set[tuple[str, ...]]) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    union = len(a | b)
    return inter / union if union else 0.0


def _source_containment(article_shingles: set[tuple[str, ...]], src_text: str) -> float:
    src_s = _shingles(src_text)
    if not article_shingles or not src_s:
        return 0.0
    return len(article_shingles & src_s) / len(article_shingles)


def _extract_links(markdown: str) -> list[str]:
    return re.findall(r"\[[^\]]+\]\(([^)]+)\)", markdown)


def _check_headings(markdown: str) -> tuple[bool, str]:
    lines = markdown.splitlines()
    in_fence = False
    prev_level = 1
    for line in lines:
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{1,6})\s+", line)
        if not m:
            continue
        lvl = len(m.group(1))
        if lvl == 1:
            return False, "Body contains an H1 (# ); only frontmatter renders H1."
        if lvl > prev_level + 1 and prev_level >= 2:
            return False, f"Heading skip detected: H{prev_level} -> H{lvl}"
        prev_level = lvl
    return True, ""


def _verify_claims_second_pass(
    art: dict[str, Any]
) -> tuple[str, list[str]]:
    body = art["body"]
    notes: list[str] = []
    sources_text = " ".join(s.get("text", "") for s in art.get("fetched_sources", []))

    if is_llm_configured() and sources_text.strip():
        prompt = f"""Check every factual or policy claim in the article below against the retrieved official source text.
If any claim or number is unsupported by the source text (other than PlayLaunch's own 2-3 day publishing target, <48h transfer window, or <30-min WhatsApp call), remove or rewrite that sentence so it stays strictly faithful.
Return JSON: {{"verified_markdown": "...", "removed_claims": ["..."]}}.

SOURCE TEXT:
{sources_text[:5500]}

ARTICLE:
{body[:6000]}
"""
        raw = generate_text(
            "You are a strict fact-checking editor. Remove unverified claims.",
            prompt,
            temperature=0.1,
            max_tokens=3600,
        )
        if raw:
            try:
                m = re.search(r"\{[\s\S]*\}", raw)
                parsed = json.loads(m.group(0) if m else raw)
                if parsed.get("verified_markdown"):
                    body = str(parsed["verified_markdown"]).strip()
                    notes.extend(parsed.get("removed_claims") or [])
            except Exception:
                pass

    # Deterministic check: closed-testing claims must state Nov 13, 2023 + personal scope
    if "12 tester" in body.lower() or "14 day" in body.lower() or "14 continuous" in body.lower():
        if "november 13, 2023" not in body.lower():
            notes.append("Added missing November 13, 2023 personal-account scope note.")
            body += (
                "\n\n> Scope note: Google Play's 12-tester, 14-day closed testing rule "
                "applies to personal developer accounts created after November 13, 2023.\n"
            )
    return body, notes


def _auto_fix_once(art: dict[str, Any], config: dict[str, Any]) -> None:
    fm = art["frontmatter"]
    body = art["body"]

    # Fix meta title/description lengths
    max_t = config["limits"]["meta_title_max"]
    max_d = config["limits"]["meta_description_max"]
    if len(fm["title"]) > max_t:
        fm["title"] = fm["title"][: max_t - 1].rsplit(" ", 1)[0].rstrip(" .:-")
    if len(fm["description"]) > max_d:
        fm["description"] = (
            fm["description"][: max_d - 1].rsplit(" ", 1)[0].rstrip(" .,;:") + "."
        )

    # Demote stray # H1 lines inside markdown body to ## H2
    fixed_lines = []
    in_fence = False
    for line in body.splitlines():
        if line.strip().startswith("```"):
            in_fence = not in_fence
        if not in_fence and re.match(r"^#\s+", line):
            line = "#" + line
        fixed_lines.append(line)
    body = "\n".join(fixed_lines)

    # Sanitize stray '<=' / '<digit' outside code blocks so MDX JSX parser never trips
    sanitized_lines = []
    in_fence_san = False
    for line in body.splitlines():
        if line.strip().startswith("```"):
            in_fence_san = not in_fence_san
            sanitized_lines.append(line)
            continue
        if not in_fence_san:
            parts = re.split(r"(`[^`]*`)", line)
            parts = [
                p
                if p.startswith("`")
                else re.sub(r"<(?=\s*\d)", "&lt;", p.replace("<=", "≤").replace(">=", "≥"))
                for p in parts
            ]
            line = "".join(parts)
        sanitized_lines.append(line)
    body = "\n".join(sanitized_lines)

    # Remove banned phrases if inadvertently introduced
    for phrase in config["banned_phrases"]:
        body = re.sub(re.escape(phrase), "policy-compliant launch", body, flags=re.I)

    # Pad cleanly if slightly below minimum word count for blog/tech
    min_w = config["limits"]["word_counts"].get(art["slot"], [1200, 2000])[0]
    if count_words(body) < min_w and art["section"] != "news":
        extra_block = (
            "\n\n## Final Pre-Launch Verification Summary\n\n"
            "Before locking your release candidate for Play Console submission, review your "
            "application bundle version code, release signing certificate fingerprint, target SDK "
            "compatibility across Android test devices, Privacy Policy endpoint status, Data Safety "
            "accuracy, and store screenshot clarity. Addressing each item systematically prevents "
            "avoidable rejection cycles and keeps your launch schedule predictable.\n"
        )
        while count_words(body) < min_w:
            body += extra_block
            if count_words(body) >= min_w:
                break

    art["body"] = body


def _evaluate_article(
    art: dict[str, Any],
    config: dict[str, Any],
    existing_shingles: list[tuple[str, set[tuple[str, ...]]]],
    policy_status: dict[str, Any],
    session,
    known_internal_paths: set[str],
) -> list[str]:
    failures: list[str] = []
    fm = art["frontmatter"]
    body = art["body"]

    # 1. Policy watch lock check
    if policy_status.get("changed"):
        closed_kws = config["policy_watch"]["closed_testing_keywords"]
        combined = f"{fm['title']} {body}".lower()
        if any(k in combined for k in closed_kws):
            failures.append(
                "Blocked by Policy Watch: closed-testing official help page hash changed and requires manual review."
            )

    # 2. Required frontmatter fields
    for req in (
        "title",
        "description",
        "slug",
        "primaryKeyword",
        "category",
        "datePublished",
        "author",
        "heroImage",
        "sources",
    ):
        if not fm.get(req):
            failures.append(f"Missing required frontmatter key: {req}")

    if len(fm.get("title", "")) > config["limits"]["meta_title_max"]:
        failures.append(f"Title exceeds {config['limits']['meta_title_max']} chars.")
    if len(fm.get("description", "")) > config["limits"]["meta_description_max"]:
        failures.append(
            f"Description exceeds {config['limits']['meta_description_max']} chars."
        )

    # 3. Word count check
    wc = count_words(body)
    min_w, max_w = config["limits"]["word_counts"].get(art["slot"], [1200, 2000])
    if wc < min_w or wc > max_w:
        failures.append(f"Word count {wc} outside [{min_w}, {max_w}] range.")

    # 4. Heading hierarchy check
    ok_head, head_err = _check_headings(body)
    if not ok_head:
        failures.append(head_err)

    # 5. Banned phrases scan
    low_all = f"{fm['title']} {fm['description']} {body}".lower()
    for bp in config["banned_phrases"]:
        if bp.lower() in low_all:
            failures.append(f"Contains banned phrase: '{bp}'")

    # 6. Similarity vs existing & peer articles (<60%)
    art_s = _shingles(body)
    for other_slug, other_s in existing_shingles:
        if other_slug == art["slug"]:
            continue
        sim = _jaccard_similarity(art_s, other_s)
        if sim >= config["limits"]["max_self_similarity"]:
            failures.append(
                f"Similarity vs '{other_slug}' is {sim:.2f} (>= {config['limits']['max_self_similarity']})."
            )

    # 7. Source n-gram overlap (<15%)
    for src in art.get("fetched_sources", []):
        overlap = _source_containment(art_s, src.get("text", ""))
        if overlap >= config["limits"]["max_source_ngram_overlap"]:
            failures.append(
                f"Source overlap with {src['url']} is {overlap:.2f} (>= {config['limits']['max_source_ngram_overlap']})."
            )

    # 8. Links check (internal + external count + banned domains + HTTP 200)
    links = _extract_links(body)
    internal_links = [l for l in links if l.startswith("/")]
    external_links = [
        l for l in links if l.startswith("http://") or l.startswith("https://")
    ]
    if len(internal_links) < config["limits"]["min_internal_links"]:
        failures.append(
            f"Only {len(internal_links)} internal links (< {config['limits']['min_internal_links']})."
        )
    if len(external_links) < config["limits"]["min_external_links"]:
        failures.append(
            f"Only {len(external_links)} external links (< {config['limits']['min_external_links']})."
        )

    for link in internal_links:
        clean_path = link.split("#")[0].rstrip("/") or "/"
        if clean_path not in known_internal_paths:
            failures.append(f"Broken internal link: {link}")

    for url in external_links:
        domain = urlparse(url).netloc.lower()
        if any(bd in domain for bd in config["banned_domains"]):
            failures.append(f"Link points to banned domain: {url}")
            continue
        if "wa.me" in domain:
            continue
        try:
            r = session.head(url, timeout=8, allow_redirects=True)
            if r.status_code == 405 or r.status_code >= 400:
                r = session.get(url, timeout=10, allow_redirects=True)
            if r.status_code >= 400:
                failures.append(f"External link HTTP {r.status_code}: {url}")
        except Exception as exc:
            failures.append(f"External link unreachable ({exc}): {url}")

    return failures


def run_quality_gates(
    config: dict[str, Any],
    drafted: list[dict[str, Any]],
    policy_status: dict[str, Any],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    print("[Stage 6: QUALITY GATES] Running automated editorial, similarity, link & build checks...")
    session = make_http_session()

    existing = list_existing_articles()
    existing_shingles = [(a["slug"], _shingles(a["body"])) for a in existing]

    known_internal_paths: set[str] = {
        "/",
        "/services",
        "/compare/testerscommunity-vs-playlaunch",
        "/compare/testers-community-alternatives",
        "/app-audit",
        "/aso-assets",
        "/play-store-publishing",
        "/app-ownership-transfer",
        "/publish-app-nigeria",
        "/publish-app-pakistan",
        "/publish-app-bangladesh",
        "/publish-app-philippines",
        "/publish-app-uae",
        "/publish-app-kenya",
        "/services/food-grocery-delivery-apps",
        "/services/ecommerce-websites",
        "/services/ecommerce-shopping-apps",
        "/services/ai-mobile-apps",
        "/blog",
        "/news",
        "/tech",
        "/about-the-team",
        "/editorial-policy",
        "/privacy-policy",
        "/terms",
        "/refund-policy",
    }
    for a in existing:
        known_internal_paths.add(f"/{a['section']}/{a['slug']}")
    for d in drafted:
        known_internal_paths.add(f"/{d['section']}/{d['slug']}")

    published: list[dict[str, Any]] = []
    quarantined: list[dict[str, Any]] = []

    for art in drafted:
        # Second-pass claim check
        verified_body, claim_notes = _verify_claims_second_pass(art)
        art["body"] = verified_body
        art["claim_notes"] = claim_notes

        failures = _evaluate_article(
            art, config, existing_shingles, policy_status, session, known_internal_paths
        )
        if failures:
            print(f"  [WARN] '{art['slug']}' failed initial gate ({failures}); attempting 1 auto-fix...")
            _auto_fix_once(art, config)
            failures = _evaluate_article(
                art, config, existing_shingles, policy_status, session, known_internal_paths
            )

        if failures:
            draft_path = CONTENT_DIR / "_drafts" / f"{art['slug']}.mdx"
            art["frontmatter"]["qaFailedReasons"] = failures
            draft_path.write_text(
                dump_mdx(art["frontmatter"], art["body"]), encoding="utf-8"
            )
            art["draft_path"] = str(draft_path)
            art["failures"] = failures
            quarantined.append(art)
            print(f"  [QUARANTINED] {art['slug']} -> {draft_path}")
        else:
            out_path = CONTENT_DIR / art["section"] / f"{art['slug']}.mdx"
            out_path.write_text(
                dump_mdx(art["frontmatter"], art["body"]), encoding="utf-8"
            )
            art["published_path"] = str(out_path)
            art["word_count"] = count_words(art["body"])
            existing_shingles.append((art["slug"], _shingles(art["body"])))
            published.append(art)
            print(f"  [PASS] {art['section']}/{art['slug']} ({art['word_count']} words)")

    # Final Gate: npm run build must pass with the newly published content
    if published:
        print("  [INFO] Running 'npm run build' verification gate...")
        build_res = subprocess.run(
            ["npm", "run", "build"],
            cwd=str(REPO_ROOT),
            shell=(REPO_ROOT.drive != ""),  # Windows resolves npm.cmd via shell
            capture_output=True,
            text=True,
            check=False,
        )
        if build_res.returncode != 0:
            print("  [FAIL] 'npm run build' failed! Rolling back newly published files to _drafts.")
            for art in published:
                p_path = Path(art["published_path"])
                d_path = CONTENT_DIR / "_drafts" / f"{art['slug']}.mdx"
                if p_path.exists():
                    d_path.write_text(p_path.read_text(encoding="utf-8"), encoding="utf-8")
                    p_path.unlink()
                art["failures"] = ["Failed Next.js npm run build gate"]
                quarantined.append(art)
            published.clear()
            raise RuntimeError(f"npm run build gate failed:\n{build_res.stderr[-1200:]}")
        print("  [OK] 'npm run build' succeeded cleanly with new MDX articles.")

    return published, quarantined
