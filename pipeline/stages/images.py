from __future__ import annotations

import os
import subprocess
import textwrap
from io import BytesIO
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

from stages.utils import REPO_ROOT, make_http_session

BLOG_IMG_DIR = REPO_ROOT / "public" / "images" / "blog"
OG_DIR = REPO_ROOT / "public" / "og"
SIZES = (480, 960, 1600)


def _load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = (
        [
            "C:\\Windows\\Fonts\\segoeuib.ttf",
            "C:\\Windows\\Fonts\\arialbd.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ]
        if bold
        else [
            "C:\\Windows\\Fonts\\segoeui.ttf",
            "C:\\Windows\\Fonts\\arial.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ]
    )
    for fp in candidates:
        if os.path.exists(fp):
            try:
                return ImageFont.truetype(fp, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def _try_fetch_stock_image(query: str) -> dict[str, Any] | None:
    session = make_http_session()

    # 1. Unsplash official API + download_location tracking
    unsplash_key = (os.getenv("UNSPLASH_ACCESS_KEY") or "").strip()
    if unsplash_key:
        try:
            r = session.get(
                "https://api.unsplash.com/search/photos",
                params={"query": query, "per_page": 1, "orientation": "landscape"},
                headers={"Authorization": f"Client-ID {unsplash_key}"},
                timeout=10,
            )
            if r.status_code == 200 and r.json().get("results"):
                photo = r.json()["results"][0]
                dl_loc = photo.get("links", {}).get("download_location")
                if dl_loc:
                    try:
                        session.get(
                            dl_loc,
                            headers={"Authorization": f"Client-ID {unsplash_key}"},
                            timeout=6,
                        )
                    except Exception:
                        pass
                img_url = photo["urls"]["raw"] + "&w=1600&q=85"
                img_resp = session.get(img_url, timeout=15)
                if img_resp.status_code == 200:
                    author = photo.get("user", {}).get("name", "Unsplash Contributor")
                    return {
                        "bytes": img_resp.content,
                        "credit": f"Photo by {author} on Unsplash (Unsplash License)",
                        "source_url": photo.get("links", {}).get("html", "https://unsplash.com"),
                    }
        except Exception:
            pass

    # 2. Pexels official API
    pexels_key = (os.getenv("PEXELS_API_KEY") or "").strip()
    if pexels_key:
        try:
            r = session.get(
                "https://api.pexels.com/v1/search",
                params={"query": query, "per_page": 1, "orientation": "landscape"},
                headers={"Authorization": pexels_key},
                timeout=10,
            )
            if r.status_code == 200 and r.json().get("photos"):
                photo = r.json()["photos"][0]
                img_url = photo["src"].get("large2x") or photo["src"].get("original")
                img_resp = session.get(img_url, timeout=15)
                if img_resp.status_code == 200:
                    author = photo.get("photographer", "Pexels Creator")
                    return {
                        "bytes": img_resp.content,
                        "credit": f"Photo by {author} on Pexels (Pexels License)",
                        "source_url": photo.get("url", "https://www.pexels.com"),
                    }
        except Exception:
            pass

    # 3. Pixabay official API
    pixabay_key = (os.getenv("PIXABAY_API_KEY") or "").strip()
    if pixabay_key:
        try:
            r = session.get(
                "https://pixabay.com/api/",
                params={"key": pixabay_key, "q": query, "image_type": "photo", "per_page": 3},
                timeout=10,
            )
            if r.status_code == 200 and r.json().get("hits"):
                hit = r.json()["hits"][0]
                img_resp = session.get(hit["largeImageURL"], timeout=15)
                if img_resp.status_code == 200:
                    user = hit.get("user", "Pixabay Creator")
                    return {
                        "bytes": img_resp.content,
                        "credit": f"Image by {user} on Pixabay (Pixabay License)",
                        "source_url": hit.get("pageURL", "https://pixabay.com"),
                    }
        except Exception:
            pass

    return None


def _render_branded_hero(section: str, slug: str) -> Image.Image:
    # Crisp 1600x900 white-themed editorial visual matching PlayLaunch palette
    w, h = 1600, 900
    img = Image.new("RGB", (w, h), "#FFFFFF")
    draw = ImageDraw.Draw(img)

    # Subtle grid dots
    for gx in range(60, w, 48):
        for gy in range(60, h, 48):
            draw.ellipse((gx - 2, gy - 2, gx + 2, gy + 2), fill="#E6EAF2")

    # Soft accent cards
    accent_map = {
        "blog": ("#00C07F", "#2F6BFF"),
        "news": ("#2F6BFF", "#7C5CFF"),
        "tech": ("#7C5CFF", "#00C07F"),
    }
    c1, c2 = accent_map.get(section, ("#00C07F", "#2F6BFF"))

    draw.rounded_rectangle((140, 120, 1460, 780), radius=48, fill="#F8FAFC", outline="#E6EAF2", width=3)
    draw.rounded_rectangle((220, 200, 780, 700), radius=36, fill="#FFFFFF", outline="#E6EAF2", width=3)
    draw.rounded_rectangle((270, 250, 730, 340), radius=24, fill=c1)
    draw.rounded_rectangle((270, 380, 620, 412), radius=14, fill="#D5DCE8")
    draw.rounded_rectangle((270, 434, 540, 462), radius=14, fill="#E6EAF2")
    draw.rounded_rectangle((270, 504, 730, 640), radius=24, fill="#EFF6FF", outline="#BFDBFE", width=2)

    # Right side device card
    draw.rounded_rectangle((860, 180, 1360, 720), radius=44, fill="#FFFFFF", outline="#E6EAF2", width=4)
    draw.rounded_rectangle((910, 236, 1310, 390), radius=28, fill=c2)
    draw.rounded_rectangle((910, 424, 1100, 560), radius=22, fill="#ECFDF5", outline="#A7F3D0", width=2)
    draw.rounded_rectangle((1120, 424, 1310, 560), radius=22, fill="#EEF2FF", outline="#C7D2FE", width=2)
    draw.rounded_rectangle((910, 588, 1310, 668), radius=32, fill="#25D366")

    # Add subtle play-rocket emblem center-left
    draw.polygon([(475, 535), (545, 572), (475, 609)], fill=c2)
    return img


def _convert_avif_with_sharp(webp_path: Path, avif_path: Path) -> None:
    node_script = (
        "const sharp=require('sharp');"
        f"sharp({repr(str(webp_path))}).avif({{quality:62}}).toFile({repr(str(avif_path))})"
        ".catch(()=>process.exit(1));"
    )
    subprocess.run(
        ["node", "-e", node_script],
        cwd=str(REPO_ROOT),
        capture_output=True,
        check=False,
    )


def _render_og_image(title: str, section: str, slug: str) -> Path:
    OG_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OG_DIR / f"{slug}.png"

    w, h = 1200, 630
    img = Image.new("RGB", (w, h), "#F8FAFC")
    draw = ImageDraw.Draw(img)

    for gx in range(32, w, 32):
        for gy in range(32, h, 32):
            draw.ellipse((gx - 1, gy - 1, gx + 1, gy + 1), fill="#D8E0EE")

    # Outer white card
    draw.rounded_rectangle((56, 56, 1144, 574), radius=32, fill="#FFFFFF", outline="#E6EAF2", width=3)

    # PlayLaunch logo mark
    draw.rounded_rectangle((104, 104, 160, 160), radius=16, fill="#2F6BFF")
    draw.polygon([(123, 119), (146, 132), (123, 145)], fill="#FFFFFF")

    font_brand = _load_font(28, bold=True)
    font_badge = _load_font(20, bold=True)
    font_title = _load_font(44, bold=True)
    font_sub = _load_font(22, bold=False)

    draw.text((178, 116), "PlayLaunch", fill="#0B1220", font=font_brand)

    badge_text = f"{section.upper()} · playlaunch.space"
    draw.rounded_rectangle((810, 108, 1094, 152), radius=22, fill="#ECFDF5", outline="#A7F3D0", width=2)
    draw.text((832, 118), badge_text, fill="#00754B", font=font_badge)

    wrapped = textwrap.wrap(title, width=34)[:3]
    y_cursor = 216
    for line in wrapped:
        draw.text((104, y_cursor), line, fill="#0B1220", font=font_title)
        y_cursor += 58

    draw.rounded_rectangle((104, 466, 470, 524), radius=18, fill="#25D366")
    draw.text((130, 482), "Launch in 2-3 Days · Own <48h", fill="#0B1220", font=font_sub)

    img.save(out_path, format="PNG", optimize=True)
    return out_path


def process_images_for_articles(
    config: dict[str, Any], drafted: list[dict[str, Any]]
) -> None:
    print("[Stage 5: IMAGES] Fetching/rendering WebP + AVIF hero sets & 1200x630 OG images...")
    BLOG_IMG_DIR.mkdir(parents=True, exist_ok=True)
    OG_DIR.mkdir(parents=True, exist_ok=True)

    for art in drafted:
        slug = art["slug"]
        section = art["section"]
        kw = art["frontmatter"]["primaryKeyword"]
        stock = _try_fetch_stock_image(f"android app mobile developer {kw}")

        if stock:
            base_img = Image.open(BytesIO(stock["bytes"])).convert("RGB")
            art["frontmatter"]["imageCredit"] = stock["credit"]
            art["frontmatter"]["imageSourceUrl"] = stock["source_url"]
            src_label = stock["credit"]
        else:
            base_img = _render_branded_hero(section, slug)
            art["frontmatter"]["imageCredit"] = "PlayLaunch Studio Graphic"
            art["frontmatter"]["imageSourceUrl"] = (
                f"{config['site']['url']}/{section}/{slug}"
            )
            src_label = "PlayLaunch branded studio graphic"

        for target_w in SIZES:
            target_h = int(round(target_w * 9 / 16))
            resized = base_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
            webp_path = BLOG_IMG_DIR / f"{slug}-{target_w}.webp"
            avif_path = BLOG_IMG_DIR / f"{slug}-{target_w}.avif"
            resized.save(webp_path, format="WEBP", quality=86, method=4)
            _convert_avif_with_sharp(webp_path, avif_path)

        art["frontmatter"]["heroImage"] = f"/images/blog/{slug}-960.webp"
        og_path = _render_og_image(art["frontmatter"]["title"], section, slug)
        art["og_path"] = str(og_path)
        print(f"  [OK] {slug}: 480/960/1600 WebP+AVIF & OG ({src_label})")
