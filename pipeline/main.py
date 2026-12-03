from __future__ import annotations

import argparse
import sys
from pathlib import Path

# Ensure pipeline root is importable
sys.path.insert(0, str(Path(__file__).resolve().parent))

from stages.backlinks import run_backlinks_assistant
from stages.git_ops import run_git_push
from stages.images import process_images_for_articles
from stages.indexing import run_indexing
from stages.planner import build_daily_plan
from stages.policy_watch import check_closed_testing_policy
from stages.preflight import release_lock, run_preflight
from stages.quality_gates import run_quality_gates
from stages.reporter import write_daily_report
from stages.research import run_research
from stages.seo_output import run_seo_output
from stages.utils import ensure_dirs, load_config, load_env
from stages.writer import write_articles


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="PlayLaunch Automated Daily Content + SEO Pipeline"
    )
    parser.add_argument(
        "--run",
        default="daily",
        choices=["daily"],
        help="Pipeline mode (default: daily)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Run end-to-end without pushing to Git or calling live IndexNow/GSC submit endpoints.",
    )
    parser.add_argument(
        "--count",
        type=int,
        default=None,
        help="Number of content pieces to generate (default from config.yaml: 5).",
    )
    parser.add_argument(
        "--no-push",
        action="store_true",
        help="Generate and build locally without committing/pushing to Git.",
    )
    parser.add_argument(
        "--review",
        action="store_true",
        help="Force pushing to content/daily-YYYY-MM-DD review branch instead of main.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    load_env()
    ensure_dirs()
    config = load_config()
    count = args.count or int(config["publishing"].get("default_count", 5))

    try:
        preflight = run_preflight(config, dry_run=args.dry_run, no_push=args.no_push)
        _ = preflight
        policy_status = check_closed_testing_policy(config)
        research = run_research(config)
        plan = build_daily_plan(config, research, policy_status, count=count)
        drafted = write_articles(config, plan, research, dry_run=args.dry_run)
        process_images_for_articles(config, drafted)
        published, quarantined = run_quality_gates(config, drafted, policy_status)
        seo_manifest = run_seo_output(config, published)
        indexing_status = run_indexing(config, seo_manifest, dry_run=args.dry_run)
        backlink_info = run_backlinks_assistant(config, research, published)
        git_result = run_git_push(
            config,
            published,
            dry_run=args.dry_run,
            no_push=args.no_push,
            force_review=args.review,
        )
        report_path = write_daily_report(
            config=config,
            dry_run=args.dry_run,
            policy_status=policy_status,
            research=research,
            published=published,
            quarantined=quarantined,
            seo_manifest=seo_manifest,
            indexing_status=indexing_status,
            backlink_info=backlink_info,
            git_result=git_result,
        )

        print("\n=== SUMMARY ===")
        print(f"Published: {len(published)} | Quarantined: {len(quarantined)}")
        print(f"Report:    {report_path}")
        print(f"Backlinks: {backlink_info['file']}")
        return 0
    except Exception as exc:
        print(f"\n[FATAL ERROR] Pipeline aborted: {exc}", file=sys.stderr)
        return 1
    finally:
        release_lock()


if __name__ == "__main__":
    sys.exit(main())
