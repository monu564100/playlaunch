from __future__ import annotations

import os
import re
from pathlib import Path
from typing import Any

import requests
import yaml
from dotenv import load_dotenv

REPO_ROOT = Path(__file__).resolve().parents[2]
PIPELINE_DIR = REPO_ROOT / "pipeline"
CONTENT_DIR = REPO_ROOT / "content"
DATA_DIR = PIPELINE_DIR / "data"
OUT_DIR = PIPELINE_DIR / "out"
LOGS_DIR = REPO_ROOT / "logs"

DEFAULT_UA = (
    "Mozilla/5.0 (compatible; PlayLaunchEditorialBot/1.0; +https://playlaunch.space)"
)


def ensure_dirs() -> None:
    for d in (
        DATA_DIR,
        OUT_DIR / "backlinks",
        LOGS_DIR,
        CONTENT_DIR / "blog",
        CONTENT_DIR / "news",
        CONTENT_DIR / "tech",
        CONTENT_DIR / "_drafts",
        REPO_ROOT / "public" / "images" / "blog",
        REPO_ROOT / "public" / "og",
    ):
        d.mkdir(parents=True, exist_ok=True)


def load_config() -> dict[str, Any]:
    with open(PIPELINE_DIR / "config.yaml", "r", encoding="utf-8") as fh:
        return yaml.safe_load(fh)


def load_env() -> None:
    root_env = REPO_ROOT / ".env"
    pipe_env = PIPELINE_DIR / ".env"
    if root_env.exists():
        load_dotenv(root_env, override=False)
    if pipe_env.exists():
        load_dotenv(pipe_env, override=False)


def slugify(text: str) -> str:
    s = text.lower().strip()
    s = s.replace("&", " and ")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")[:80]


def make_http_session() -> requests.Session:
    s = requests.Session()
    s.headers.update({"User-Agent": os.getenv("REDDIT_USER_AGENT", DEFAULT_UA)})
    return s


def parse_mdx_frontmatter(raw: str) -> tuple[dict[str, Any], str]:
    if not raw.startswith("---"):
        return {}, raw
    parts = raw.split("---", 2)
    if len(parts) < 3:
        return {}, raw
    fm = yaml.safe_load(parts[1]) or {}
    return fm, parts[2].lstrip("\r\n")


def dump_mdx(frontmatter: dict[str, Any], body: str) -> str:
    yaml_str = yaml.safe_dump(
        frontmatter, sort_keys=False, allow_unicode=True, width=1000
    ).strip()
    return f"---\n{yaml_str}\n---\n\n{body.strip()}\n"


def list_existing_articles() -> list[dict[str, Any]]:
    articles: list[dict[str, Any]] = []
    for section in ("blog", "news", "tech"):
        sec_dir = CONTENT_DIR / section
        if not sec_dir.exists():
            continue
        for mdx_path in sorted(sec_dir.glob("*.mdx")):
            raw = mdx_path.read_text(encoding="utf-8")
            fm, body = parse_mdx_frontmatter(raw)
            articles.append(
                {
                    "section": section,
                    "path": mdx_path,
                    "slug": str(fm.get("slug") or mdx_path.stem),
                    "title": str(fm.get("title") or ""),
                    "primaryKeyword": str(fm.get("primaryKeyword") or ""),
                    "secondaryKeywords": fm.get("secondaryKeywords") or [],
                    "category": str(fm.get("category") or ""),
                    "tags": fm.get("tags") or [],
                    "datePublished": str(fm.get("datePublished") or ""),
                    "dateModified": str(fm.get("dateModified") or ""),
                    "frontmatter": fm,
                    "body": body,
                }
            )
    return articles


def count_words(text: str) -> int:
    clean = re.sub(r"```[\s\S]*?```", " ", text)
    clean = re.sub(r"<[^>]+>", " ", clean)
    clean = re.sub(r"[#*_`>\[\]()!-]+", " ", clean)
    return len([w for w in clean.split() if w])
