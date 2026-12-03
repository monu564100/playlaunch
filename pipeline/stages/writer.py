from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from typing import Any
from urllib.parse import quote

from bs4 import BeautifulSoup

from stages.llm_client import generate_text, is_llm_configured
from stages.utils import list_existing_articles, make_http_session


def fetch_source_texts(urls: list[str]) -> list[dict[str, str]]:
    session = make_http_session()
    results: list[dict[str, str]] = []
    for url in urls:
        try:
            r = session.get(url, timeout=12)
            if r.status_code != 200:
                continue
            soup = BeautifulSoup(r.text, "lxml")
            title = (soup.title.string or "").strip() if soup.title and soup.title.string else url
            for tag in soup(["script", "style", "nav", "footer", "header", "aside"]):
                tag.decompose()
            for noise_sel in (".devsite-article-meta", ".devsite-breadcrumb", ".devsite-book-nav"):
                for el in soup.select(noise_sel):
                    el.decompose()
            main = soup.find("article") or soup.find("main") or soup.body
            text = main.get_text(" ", strip=True) if main else soup.get_text(" ", strip=True)
            for boiler in (
                "Stay organized with collections",
                "Save and categorize content based on your preferences.",
                "Android Developers Android Developers' Blog Blog",
            ):
                text = text.replace(boiler, " ")
            clean = " ".join(text.split())[:7000]
            results.append({"url": url, "title": title, "text": clean})
        except Exception:
            continue
    return results


def _build_whatsapp_cta_link(title: str, whatsapp_digits: str) -> str:
    msg = f"Hi PlayLaunch! I read your article on {title} and want to launch my app."
    return f"https://wa.me/{whatsapp_digits}?text={quote(msg)}"


def _clamp_meta(title: str, desc: str, max_title: int = 60, max_desc: int = 155) -> tuple[str, str]:
    t = " ".join(title.split())
    if len(t) > max_title:
        t = t[: max_title - 1].rsplit(" ", 1)[0].rstrip(" .:-")
    d = " ".join(desc.split())
    if len(d) > max_desc:
        d = d[: max_desc - 1].rsplit(" ", 1)[0].rstrip(" .,;:") + "."
    return t, d


def _synthesize_dry_run_body(
    plan_item: dict[str, Any],
    sources: list[dict[str, str]],
    community_questions: list[dict[str, Any]],
    wa_link: str,
    existing_links: list[dict[str, str]],
) -> tuple[str, list[dict[str, str]]]:
    kw = plan_item["primaryKeyword"]
    title = plan_item["title"]
    mode = plan_item["mode"]
    pillar = plan_item["pillar"]
    src_links_md = "\n".join(
        f"- [{s.get('title') or s.get('url')}]({s['url']})"
        for s in plan_item["primary_sources"]
    )
    internal_link_1 = existing_links[0] if existing_links else {"title": "App Audit", "href": "/app-audit"}
    internal_link_2 = existing_links[1] if len(existing_links) > 1 else {"title": "ASO Assets", "href": "/aso-assets"}

    if plan_item["section"] == "news":
        # 460-600 words crisp sourced news or policy explainer
        src_note = (
            sources[0]["title"]
            if sources
            else plan_item["primary_sources"][0]["title"]
        )
        rss_summary = (plan_item.get("news_summary") or "").strip()
        src_excerpt = (
            rss_summary[:260].rsplit(" ", 1)[0]
            if len(rss_summary) > 40
            else "official Google Play Console and Android developer release documentation"
        )
        faqs = [
            {
                "question": f"Who is affected by {kw} rules on Google Play?",
                "answer": "Policy enforcement depends on your Google Play Console account type (personal vs verified organization) and your app's declared permissions and target SDK configuration.",
            },
            {
                "question": "How can PlayLaunch help before I submit my app?",
                "answer": "PlayLaunch runs an upfront compliance audit, prepares ASO store assets, publishes via our established organization Play Console targeting 2–3 days, and transfers ownership in under 48 hours.",
            },
        ]
        body = f"""## TL;DR

Developers tracking **{kw}** should review the official guidance in [{src_note}]({plan_item['source_urls'][0]}) before submitting a new Android release or store metadata update. PlayLaunch breaks down what this guidance means for Android teams in India and globally—and how to prepare cleanly before entering Google Play review.

## What Official Documentation Specifies

Google Play's review workflow evaluates both technical signals compiled inside your Android App Bundle (`.aab`) and store listing disclosures configured in Play Console. Primary documentation around [{src_note}]({plan_item['source_urls'][0]}) covers developer setup, release hygiene, and review readiness ({src_excerpt}).

When policy guidance evolves around **{kw}**, teams frequently encounter avoidable friction for three reasons:

- **Account Scope Confusion**: Rules differ depending on account registration category. For example, Google Play's closed-testing gate of 12 opted-in testers for 14 continuous days applies specifically to personal developer accounts created after November 13, 2023, rather than verified organization accounts. Always confirm whether a rule applies to your exact Play Console account type before planning release dates.
- **Merged Manifest Drift**: Third-party SDK upgrades in Flutter, React Native, Expo, or native Gradle projects often introduce new permissions or SDK data-collection behaviors without obvious source-code edits.
- **Store Disclosure Mismatches**: Your Data Safety form, Privacy Policy URL, account deletion flow, and App Access credentials must reflect the exact behavior of the uploaded `.aab` binary.

## Practical Checklist for App Owners

Before uploading your next build or store update to Google Play, work through this focused four-step review:

1. Run a [pre-submission app audit](/app-audit) inspecting your merged `AndroidManifest.xml`, target API level, and third-party Gradle dependencies.
2. Align store visuals and metadata through structured [ASO asset design](/aso-assets) so screenshots accurately depict live in-app user journeys without exaggerated claims.
3. Verify your Privacy Policy page and account deletion URL return HTTP `200` cleanly over HTTPS and match your app name and entity details.
4. Confirm non-expiring demo login credentials are entered under App Access if any core feature sits behind phone OTP, email login, or paywall gates.
5. Map out [Play Store publishing](/play-store-publishing) alongside [Play Console ownership transfer](/app-ownership-transfer) if you want fast live distribution via an established organization account followed by clean transfer to your own developer console.

## How This Impacts Launch Timelines

Preparing technical compliance and store assets ahead of submission removes the back-and-forth review delays that stall marketing campaigns and demo milestones. At PlayLaunch, we audit every build first, prepare ASO store creatives, publish live in 2–3 days*, and coordinate official Play Console ownership transfer in under 48 hours* once your receiving account is active.

## Next Step: Launch Without Guessing

If you want a practical review of **{kw}** against your release `.aab`, message our team on WhatsApp for an under-30-minute scope and timeline call: [Book a launch audit on WhatsApp]({wa_link}). *Timelines depend on app readiness and Google review times.*

## Sources

{src_links_md}
"""
        return body, faqs

    if mode == "technical_guide":
        faqs = [
            {
                "question": f"What technical checks matter most for {kw}?",
                "answer": "Verify your signed Android App Bundle (.aab), Gradle targetSdk configuration, merged manifest permissions, Play App Signing enrollment, and Data Safety declarations matching bundled SDKs.",
            },
            {
                "question": "Does PlayLaunch preserve my upload key and package ID during ownership transfer?",
                "answer": "Yes. Official Google Play Console app transfers move the full app record, package identifier, Play App Signing state, and store listing to your receiving developer account.",
            },
        ]
        body = f"""## TL;DR

Getting **{kw}** right at the build and Gradle layer eliminates the most common technical rejections during Google Play review. This engineering playbook explains how native Kotlin/Java, Flutter, React Native, and no-code teams prepare a clean release `.aab`, audit merged permissions, verify SDK telemetry against Data Safety declarations, and coordinate [Play Store publishing](/play-store-publishing) with [Play Console ownership transfer](/app-ownership-transfer).

## 1. Release Bundle & Gradle Configuration Audit

Every new application submitted to Google Play must ship as a signed Android App Bundle (`.aab`) rather than a legacy APK. During a pre-submission [app audit](/app-audit), PlayLaunch inspects three core Gradle and bundle artifacts first:

- **SDK Targets (`compileSdk` and `targetSdk`)**: Confirm your module `build.gradle` or `build.gradle.kts` meets current Android Developers target API mandates for new app submissions and updates.
- **ABI & 64-bit Architecture**: Ensure any native C/C++ or engine `.so` libraries ship `arm64-v8a` slices so Play Console accepts the bundle without architecture warnings.
- **R8 Shrinking & Mapping Files**: Enable minification for production stability and verify your bundle retains R8/ProGuard `mapping.txt` symbol data so Android Vitals reports human-readable stack traces.
- **Version Discipline**: Ensure `versionCode` strictly increments across internal, closed, and production tracks, and validate `applicationId` formatting before initial upload since the package identifier cannot change after publication.

### Merged Manifest Inspection

Developers frequently assume their source `AndroidManifest.xml` contains only permissions typed explicitly in the app module. In practice, advertising SDKs, push-notification libraries, deep-link handlers, image pickers, and payment SDKs merge additional `<uses-permission>` declarations silently during Gradle builds.

Inspect the generated `manifest-merger-release-report.txt` file inside your Gradle outputs directory before signing your release bundle:

1. Flag any restricted permission (`READ_SMS`, `READ_CALL_LOG`, `ACCESS_BACKGROUND_LOCATION`, `MANAGE_EXTERNAL_STORAGE`, or broad `READ_MEDIA_*` scopes).
2. Confirm whether each permission supports a primary user-facing feature rather than passive analytics.
3. Strip unnecessary transitive permissions cleanly using `tools:node="remove"` where libraries work safely without them, then test the affected flows on a physical Android device.

## 2. Aligning Third-Party SDKs With Google Play Data Safety

A recurring rejection trigger around **{kw}** is inconsistency between Play Console Data Safety declarations and actual outbound network telemetry observed in compiled libraries. Google's review checks look at the real behavior of SDK dependencies compiled inside your `.aab`.

| Check Area | Common Engineering Oversights | Remediation Step |
| --- | --- | --- |
| Analytics & Crash SDKs | Collecting Advertising ID or device fingerprints undeclared | Match SDK vendor Play Data Safety guide |
| Authentication Flows | Phone/OTP walls without reviewer test credentials | Configure permanent demo user in Play Console |
| Account Deletion | In-app registration with email-only support deletion | Ship self-serve in-app + web deletion route |
| Storage & Media Access | Broad legacy storage permission on Android 13+ | Migrate to Android Photo Picker API |
| WebViews & Deep Links | Broken external redirects or missing TLS enforcement | Force HTTPS and test all outbound intent links |

Cross-reference related release checklists in [{internal_link_1['title']}]({internal_link_1['href']}) and [{internal_link_2['title']}]({internal_link_2['href']}) as part of your automated build verification workflow.

## 3. Store Assets, Metadata & Reviewer Access Readiness

Clean binary engineering is only half of a successful Google Play launch. Store reviewers also inspect listing presentation, content ratings, and onboarding accessibility:

- **App Access Instructions**: If reviewers encounter a phone OTP login, invite code, or paid subscription gate at launch, provide working non-expiring demo credentials and clear step-by-step login notes inside **App content -> App access**.
- **Privacy & Account Deletion URLs**: Verify your Privacy Policy URL loads over HTTPS (`200 OK`), clearly states the app name and responsible contact, and documents data retention alongside a live web account-deletion link when user accounts exist.
- **Cohesive ASO Creative Assets**: Pair clean engineering with [ASO asset design](/aso-assets): export a sharp `512x512` PNG app icon, build a crisp `1024x500` feature graphic, and prepare annotated vertical screenshots showing real app functionality rather than mocked or misleading placeholders.
- **Metadata Compliance**: Write an honest 30-character title, clear 80-character short description, and structured long description free from competitor names, unsupported ranking claims, or unrelated keyword lists.

## 4. Play App Signing & Ownership Transfer Mechanics

Modern Google Play releases rely on **Play App Signing**, where Google secures the production app-signing key while your CI pipeline signs uploads with a separate upload key. This architecture keeps release integrity intact across developer updates and simplifies official account-to-account transfers.

When coordinating an official [Play Console ownership transfer](/app-ownership-transfer):

- Confirm both the sending and receiving Google Play Console accounts are verified, active, and in good standing.
- Verify any linked API services (such as Firebase OAuth SHA-1 fingerprints, Play Integrity configuration, or Google Sign-In client IDs) match your Play App Signing certificate SHA-1 so authentication keeps working seamlessly post-transfer.
- Supply the receiving Developer Account ID and registration Transaction ID cleanly so Google can process the transfer within our target under-48-hour window*.

## 5. Pre-Submission Engineering Checklist

Before packaging your final `.aab` for release:

1. Build release variant cleanly (`./gradlew bundleRelease` or `flutter build appbundle --release`) and test on Android API levels 26 through latest `targetSdk`.
2. Check cold-start stability, memory spikes, and offline/slow-network error handling so reviewers never encounter blank white screens.
3. Audit every third-party SDK version against Google Play SDK Index notices for known policy violations or outdated libraries.
4. Confirm content rating questionnaire responses match user-generated content moderation, sharing, and location features inside your app.
5. Prepare your release notes and staged rollout plan clearly inside Play Console.

### Framework-Specific Build Flags to Double Check

- **Flutter Apps**: Run `flutter build appbundle --release --obfuscate --split-debug-info=build/app/outputs/symbols` and inspect `android/app/build.gradle` so `targetSdkVersion` matches Google Play's active API mandate. Verify `uses-permission` entries injected by `permission_handler`, `geolocator`, or `image_picker` plugins.
- **React Native & Expo (EAS)**: Configure `versionCode` auto-increment or explicit integer bumping in `eas.json` / `app.json`, ensure Hermes bytecode compilation passes cleanly, and confirm `expo-updates` or deep-link schemes do not declare unverified intent filters.
- **Native Kotlin / Jetpack Compose**: Enable `isShrinkResources = true` alongside `isMinifyEnabled = true` in your release `buildTypes`, add explicit ProGuard keep rules for Retrofit/Gson/Kotlinx Serialization DTO models, and verify release APK extraction from the `.aab` using `bundletool` before uploading.
- **No-Code Wrappers & WebViews**: Ensure native error fallback pages render gracefully when connectivity drops, disable `setAllowFileAccess` unless explicitly needed, and add genuine mobile navigation utilities so reviewers see clear native app value rather than a bare wrapper.

## Launch With PlayLaunch Engineering Support

PlayLaunch audits your technical bundle upfront, crafts conversion-ready ASO store creatives, publishes live via our established organization Play Console targeting 2–3 days*, and transfers complete app ownership to your own Google Play Console account in under 48 hours* once your receiving account is verified.

If your build is ready for technical review, message us for a sub-30-minute onboarding call: [Get technical launch help on WhatsApp]({wa_link}). *Timelines depend on app readiness and Google review times.*

## Sources

{src_links_md}
"""
        return body, faqs

    if mode == "bofu_commercial":
        faqs = [
            {
                "question": f"How does PlayLaunch deliver {kw} without risking my app ownership?",
                "answer": "We start with an upfront compliance audit, prepare ASO assets, launch through our established organization Play Console targeting 2–3 days, and initiate an official Play Console transfer so full ownership moves to your account in under 48 hours.",
            },
            {
                "question": "How long does the onboarding call take?",
                "answer": "Our initial scope and quote conversation on WhatsApp takes under 30 minutes so you get a clear timeline and asset plan the same day.",
            },
        ]
        body = f"""## TL;DR

If you are evaluating **{kw}**, rushing straight to upload without a structured pre-launch audit often triggers weeks of policy rejections—while relying on disconnected freelancers slows creative delivery and console handoff. PlayLaunch handles all four stages in sequence: upfront [app audit](/app-audit), [ASO asset design](/aso-assets), live [Google Play publishing](/play-store-publishing) targeting 2–3 days*, and complete [Play Console ownership transfer](/app-ownership-transfer) in under 48 hours*.

## Why Founders, Freelancers & Agencies Outsource Play Launches

Shipping Android software cleanly in Bengaluru, across India, and globally requires solving two distinct challenges on the exact same launch week: satisfying Google Play's technical and policy review, and presenting a store listing persuasive enough to convert organic and paid traffic.

Common bottlenecks teams face right before release day include:

- **Hidden SDK Policy Triggers**: Flutter, React Native, Expo, and no-code wrapper plugins frequently pull in ad-ID, background location, or storage permissions that collide with Google Play Data Safety rules.
- **Unpolished Store Creatives**: Uploading plain raw screen grabs with an unoptimized title or flat icon wastes impressions from launch ads, Product Hunt traffic, and Play Store search.
- **Client Handoff Friction**: Freelancers and agencies deliver finished apps on schedule, then lose weeks managing client developer console verification, test credentials, and store compliance forms.
- **Personal Account Testing Delays**: New personal Play Console accounts created after November 13, 2023 must satisfy Google's 12-tester, 14-day closed testing requirement before accessing production, whereas verified organization accounts follow business publishing workflows.

## PlayLaunch's 4-Step Publishing Workflow

Instead of guessing through Google Play Console settings or risking repeat review rejections, our launch workflow breaks execution into four verifiable milestones:

### Step 1: Pre-Submission App Audit (Day 0)

Every project begins with a focused under-30-minute WhatsApp discovery call to understand your app category, target regions, and timeline. Immediately after, our specialists run a thorough compliance and readiness audit on your `.aab` package:

- Target Android API level and 64-bit build verification.
- Merged `AndroidManifest.xml` sensitive permission check.
- Data Safety questionnaire mapping aligned with your SDK dependencies.
- Privacy Policy URL, account deletion route, and reviewer demo login testing.
- Crash, ANR, and onboarding flow inspection before submission.

### Step 2: ASO-Ready Store Assets (Day 1)

Once technical readiness is confirmed, our design and ASO team builds a complete Play Store storefront designed for click-through and install clarity:

- Crisp `512x512` store icon refinement with clear contrast across light and dark Play themes.
- Custom `1024x500` feature graphic and promo video thumbnail.
- Annotated vertical screenshot sequence framing core user benefits instead of plain UI captures.
- Android ASO-structured title, 80-character short description, and keyword-aligned long description written in plain, trustworthy English.

### Step 3: Live Publishing on Google Play (Days 2–3*)

With audit checks cleared and store creatives locked, we configure release tracks, country targeting, content rating disclosures, and reviewer test notes cleanly inside our established organization Play Console—targeting live availability on Google Play within 2–3 days*.

### Step 4: Ownership Transfer to Your Console (Under 48 Hours*)

Your app never stays locked inside someone else's account. Once your own Google Play Console account is active and verified, we submit Google Play's official developer-to-developer app transfer workflow so your unique package ID, live listing, ASO creatives, user ratings, and future `.aab` release control move completely into your console in under 48 hours*.

## Comparing Launch Paths

| Capability | DIY Submission | Typical Agency | PlayLaunch |
| --- | --- | --- | --- |
| Upfront Policy & Data Safety Audit | Manual docs | Often skipped | Included before submission |
| Custom ASO Screenshots & Banner | Extra design tools | Separate retainer | Built into Launch tiers |
| Established Org Console Speed | Account setup delays | Varies widely | Target 2–3 days* |
| Full Ownership Handoff | Self-managed | Sometimes retained | Official transfer under 48 hrs* |
| Onboarding Speed | Hours of reading | Days of proposals | Under 30-min WhatsApp call |

## What You Need to Share to Begin

Getting started takes less than half an hour. Have these essentials handy for our onboarding chat:

1. Your release Android App Bundle (`.aab`) or build access for our Day 0 audit.
2. App name, category, target countries, and support contact email.
3. Public Privacy Policy URL (we provide a compliance checklist if yours needs updates).
4. Working reviewer login credentials if your app includes a sign-in screen.
5. Your Play Console Account ID and registration Transaction ID when you are ready for ownership transfer.

### Security, Code Privacy & Full Ownership Commitment

Founders and agencies rightly ask how unpublished builds and intellectual property are protected before handing over release artifacts. Throughout every PlayLaunch engagement, your source repository, backend endpoints, branding assets, and user databases remain strictly yours. Build bundles and demo reviewer accounts are used solely to complete the pre-submission audit, configure store declarations, publish live on Google Play targeting 2–3 days*, and transfer complete app ownership directly into your own Play Console account in under 48 hours*.

For deeper preparation tips, explore [{internal_link_1['title']}]({internal_link_1['href']}) and [{internal_link_2['title']}]({internal_link_2['href']}).

## Packages Built Around Your Scope

Whether you already have store graphics finalized (`Starter`), want the full Audit + ASO + Publishing + Transfer pipeline (`Launch`), or manage multi-app client launches (`Premium`), we share transparent scope and tailored pricing right on our WhatsApp onboarding call—with zero hidden retainers.

### How Startups, Freelancers & Agencies Use PlayLaunch Differently

- **Early-Stage Startup Founders (India & Global)**: When investor demos, campus launches, or paid acquisition campaigns are days away, PlayLaunch prevents your engineering sprint from stalling inside Play Console forms. You share your `.aab`, confirm policy fixes on Day 0, approve crisp ASO screenshots on Day 1, go live in 2–3 days*, and transfer ownership once your company Play Console verification finishes.
- **Freelance Mobile Developers**: Instead of losing unbilled evenings troubleshooting client Play Console verification or rewriting rejected manifests, hand over a complete launch workflow—including store icon, feature graphic, annotated screenshots, and clean official transfer straight into your client's developer account.
- **Digital Product Agencies & Studios**: Standardize release quality across Flutter, React Native, and native Android client deliverables. PlayLaunch operates as a reliable launch partner handling pre-submission audits, ASO asset production, initial release tracking, and verifiable account-to-account transfer under 48 hours*.
- **No-Code & Rapid MVP Builders**: Apps built with FlutterFlow, Adalo, or low-code platforms frequently carry default template permissions or missing Data Safety documentation. Our Day 0 audit pinpoints exact adjustments before submitting to Google Play reviewers.

### Clear Timeline Transparency & Realistic Expectations

At PlayLaunch, speed comes from preparation rather than cutting compliance corners. Once your release `.aab` passes our Day 0 audit and your store creatives are finalized on Day 1, we submit cleanly through our established organization Play Console targeting live availability in 2–3 days*, followed by official Google Play Console app ownership transfer in under 48 hours* once your own receiving developer account is verified. Remember that actual review and transfer durations always depend on app readiness and Google Play review timelines.

## Ready to Finalize Your Launch Today?

Tap here to start your under-30-minute discovery call and receive a tailored quote: [Book on WhatsApp]({wa_link}). *Timelines depend on app readiness and Google review times.*

## Sources

{src_links_md}
"""
        return body, faqs

    if mode == "evergreen_aso":
        comm_sample = (
            community_questions[0]["title"]
            if community_questions
            else "How can I make Play Store screenshots convert better?"
        )
        faqs = [
            {
                "question": f"What creative assets belong in a strong {kw} rollout?",
                "answer": "Every new store listing benefits from a clean 512x512 icon, a 1024x500 feature graphic, 4-6 annotated vertical screenshots, and natural keyword placement across the title, short description, and long description.",
            },
            {
                "question": "Can PlayLaunch create ASO graphics and handle live publishing together?",
                "answer": "Yes. PlayLaunch audits your app first, builds your ASO visual and copy assets, publishes via our established organization Play Console targeting 2-3 days, and transfers ownership in under 48 hours.",
            },
        ]
        body = f"""## TL;DR

Strong **{kw}** turns search impressions into real Android installs while keeping your Play Console metadata completely compliant with Google Play Store rules. This guide breaks down icon contrast, `1024x500` feature graphic alignment, annotated screenshot storytelling, and search-structured descriptions so your app stands out on mobile search cards from day one.

## Why Store Presentation Decides Early Growth

Developer threads—such as founders asking *"{comm_sample}"*—often highlight a common imbalance: teams ship polished code yet launch with plain default icons and uncropped phone screen grabs. On Google Play mobile search, visitors compare three listings side by side in under three seconds.

Effective store positioning depends on four visual and textual signals working together:

- **Instant Category Recognition**: Your `512x512` icon must communicate your product domain cleanly at tiny 48dp thumbnail sizes without tiny unreadable label text.
- **Benefit-First Screenshot Hierarchy**: Screenshots 1, 2, and 3 carry almost all fold visibility on search cards. Framing clear user outcomes above crisp device crops outperforms raw screen dumps.
- **Cohesive Feature Graphic Framing**: Your `1024x500` banner bridges promo videos and store cards. Matching its accent palette to your screenshot sequence strengthens visual credibility.
- **Metadata Discipline**: Pairing brand identity with high-intent Android search terms inside the 30-character title and 80-character short description captures organic demand cleanly without keyword stuffing.

## Step-by-Step ASO Asset Production Workflow

Follow this practical workflow before finalizing your store listing inside Google Play Console.

### 1. Audit Visual Competition in Your Target Category

Before designing graphics, review top-ranking competitors across India and global English markets for **{kw}**:

1. Notice dominant color palettes so your store icon contrasts cleanly rather than blending into identical blue or gray rows.
2. Identify recurring feature terminology users actually search for when looking for a solution in your niche.
3. Map out five distinct screenshot frames covering: primary outcome, core interactive workflow, speed or automation proof, privacy/reliability signal, and onboarding simplicity.

### 2. Design Specifications That Pass Review First Time

Google Play rejects promotional assets that imitate system notifications, display misleading rating stars, or include deceptive download badges. Keep your [ASO asset design](/aso-assets) strictly accurate:

- **App Icon (`512x512` PNG)**: Export clean 32-bit PNG artwork with balanced padding so circular and squircle Android launchers mask edges gracefully.
- **Feature Graphic (`1024x500` PNG/JPEG)**: Keep crucial headlines and focal icons centered away from narrow outer margins where overlays can crop edges.
- **Annotated Screenshots**: Use crisp high-DPI captures of real working screens paired with legible 4–6 word headlines and comfortable line contrast.
- **Promo Video Thumbnail**: If linking an unlisted YouTube walkthrough, ensure the first 10 seconds demonstrate genuine in-app interaction cleanly.

### 3. Write Search-Friendly Play Store Copy Without Spam

Google Play's automated metadata checks penalize repetitive keyword lists, unverified comparative claims, and artificial ranking promises. Instead:

- **App Title (up to 30 chars)**: Combine your memorable app brand with one crisp descriptive noun phrase.
- **Short Description (up to 80 chars)**: State who the app helps and the main tangible outcome in plain language.
- **Full Description (up to 4,000 chars)**: Structure clear short paragraphs and feature bullets weaving secondary Android keywords naturally where readers benefit.

### 4. Structuring Your Screenshot Text Hierarchy

Most users scroll horizontally through your Play Store screenshot carousel for only a couple of seconds on mobile connections. Keep each frame instantly scannable:

- **Top Headline Strip**: Place a high-contrast 4-to-6-word action headline at the top of each screenshot canvas using large sans-serif type so it remains legible even at search-card thumbnail scale.
- **Focused UI Crop**: Show the actual working screen inside a clean device frame rather than shrinking an entire crowded dashboard onto a narrow vertical card.
- **Visual Consistency**: Repeat one consistent margin grid, corner radius, and light background canvas across all five to eight screenshots so the gallery feels intentional rather than assembled piecemeal.
- **Honest Feature Representation**: Depict only shipping functionality currently available inside the `.aab` build you submit to Google Play review.

### 5. Pair ASO Creatives With Pre-Submission Audit & Publishing

Even high-CTR store assets cannot go live if your `.aab` triggers a policy block. Combine your creative package with a thorough [pre-submission app audit](/app-audit), clean [Play Store publishing](/play-store-publishing) via our established organization Play Console targeting 2–3 days*, and complete [Play Console ownership transfer](/app-ownership-transfer) to your developer account in under 48 hours*.

## Cross-Linking Our Core Launch Resources

Continue exploring [{pillar['title']}]({pillar['target_url']}), [{internal_link_1['title']}]({internal_link_1['href']}), and [{internal_link_2['title']}]({internal_link_2['href']}) as you prepare your release checklist.

## ASO Mistakes to Avoid Before Launch

- Copying competitor trademarks or branded app names inside descriptions or screenshots.
- Inserting fake rating stars, exaggerated install claims, or "best #1 app" badges inside graphics.
- Using thin low-contrast fonts on screenshots that become illegible inside mobile Play Store search carousels.
- Leaving the feature graphic generic when your screenshots follow a completely different palette.
- Ignoring localization adjustments if targeting founders and mobile users across both India and global markets.

### Category-by-Category Visual Framing Examples

Adapting screenshot structure to your exact app category dramatically improves store clarity:

- **Fintech & Payments Apps**: Lead screenshot one with security and instant transfer clarity, screenshot two with clean balance or ledger visualization, and screenshot three with statement export or expense tracking—avoiding crowded raw numeric tables.
- **SaaS, AI & Productivity Utilities**: Highlight time saved per task on slide one, workflow automation or offline access on slide two, and cross-device sync reliability on slide three.
- **Health, Fitness & Habit Apps**: Showcase daily ring or streak progress visually on slide one, simple habit logging on slide two, and weekly progress summaries on slide three.
- **D2C Commerce & Delivery Apps**: Lead with clean product discovery, friction-free checkout cues, and real-time order status tracking rather than cluttered promo banners.
- **EdTech & Course Platforms**: Emphasize structured curriculum progression, offline lesson playback, and quiz feedback clarity across your opening three portrait cards.

Once live, use Google Play Console's built-in **Store listing experiments** to test new icon backgrounds or opening screenshot headlines cleanly over time without interrupting existing rankings.

### Measuring Post-Launch Conversion Gains Safely

Instead of guessing whether an updated feature graphic or annotated screenshot order works better, track Play Console's **Store listing acquisition** report alongside Play Store search conversion rates across key acquisition countries such as India, the United States, and the United Kingdom. Run one creative change per experiment window—such as testing benefit-first typography on screenshot one versus device-framed onboarding previews—and wait until Google Play Console reports statistical confidence before rolling the winning variant to 100 percent of store visitors. Combining disciplined ASO visuals with compliant release engineering creates steady, compounding organic installs over time.

## Get Custom Play Store ASO Assets From PlayLaunch

Need crisp store creatives, keyword-structured Play Store copy, an upfront build audit, live publishing in 2–3 days*, and full console ownership transfer in under 48 hours*? Book a quick under-30-minute onboarding call on WhatsApp: [Start on WhatsApp]({wa_link}). *Timelines depend on app readiness and Google review times.*

## Sources

{src_links_md}
"""
        return body, faqs

    # Evergreen compliance / account verification / publishing guide (1280+ words)
    comm_sample = (
        community_questions[1]["title"]
        if len(community_questions) > 1
        else community_questions[0]["title"]
        if community_questions
        else "How to prepare Play Console verification and policy compliance cleanly?"
    )
    faqs = [
        {
            "question": f"What is the most reliable way to handle {kw}?",
            "answer": "Verify your Google Play Console account status and organization vs personal requirements early, run a pre-submission audit on your .aab manifest and Data Safety declarations, and keep reviewer demo access working continuously.",
        },
        {
            "question": "Can PlayLaunch publish first and transfer complete ownership to my console?",
            "answer": "Yes. After auditing your app and designing ASO assets, we publish live through our established organization Play Console targeting 2-3 days and transfer ownership cleanly to your verified console in under 48 hours.",
        },
    ]
    body = f"""## TL;DR

Navigating **{kw}** requires verifying both your Google Play Console developer account readiness and your Android App Bundle compliance before clicking submit. This step-by-step operational guide covers developer identity verification, personal versus organization rules, Data Safety SDK audits, and how PlayLaunch pairs fast publishing with clean console ownership transfer.

## Why {title} Delays App Teams

Across indie developer forums in India and global engineering communities—where builders ask *"{comm_sample}"*—two realities stand out: Google Play increasingly enforces strict developer verification alongside stricter runtime and privacy checks inside `.aab` builds.

Understanding how account verification interacts with app review prevents last-minute surprises:

- **Developer Account Verification**: Google Play requires verified identity documentation, contact channels, and D-U-N-S organization verification for business accounts before production publishing unlocks cleanly.
- **Account Type Rules**: Google's documentation distinguishes personal accounts created after November 13, 2023—which require 12 opted-in testers running a closed test for 14 continuous days—from verified organization accounts.
- **Technical & Policy Hygiene**: Even with a verified developer console, a build will be rejected if Data Safety answers disagree with compiled third-party SDKs or if login walls lack reviewer credentials.

## Operational Playbook for {kw}

Work through these four operational stages so your launch progresses smoothly from build completion to public Google Play availability.

### Stage 1: Confirm Play Console Account Readiness Early

Do not wait until release week to inspect your Play Console dashboard status. Check:

1. Whether your account is registered as a Personal account or an Organization account matching legal entity records.
2. Whether identity, email, and phone verification checks show complete status inside Play Console Setup.
3. Whether Google Payments merchant or registration Transaction IDs are archived safely in case you later receive an official [app ownership transfer](/app-ownership-transfer).

### Stage 2: Audit Binary Permissions, SDKs & Data Safety

Run a structured [app audit](/app-audit) across every library compiled inside your `.aab` release:

- **Inspect Merged Manifests**: Verify no transitive plugin pulls in restricted SMS, call-log, background location, or broad media permissions unexpectedly.
- **Document Every SDK**: Map analytics, crash reporting, payment, and social sign-in libraries accurately inside your Data Safety form and public Privacy Policy.
- **Verify Account Deletion**: Ensure any app offering user sign-up provides straightforward account deletion inside the app and through an accessible web link.
- **Test Reviewer Access**: Provide non-expiring demo accounts under App Access so Google Play reviewers can evaluate gated features without live phone OTP verification.

### Stage 3: Pair Compliance With Clear Storefront Assets

Compliance opens the door, while structured [ASO asset design](/aso-assets) converts visitors once listed. Prepare a distinct `512x512` app icon, custom `1024x500` feature graphic, annotated screenshot sequence, and plain benefit-led descriptions tailored to Indian and global users alike. Double-check that your store title, Privacy Policy brand name, and in-app support email match cleanly so automated impersonation or misleading metadata flags never trigger during manual review.

### Stage 4: Prepare Reviewer Test Accounts & Account Deletion Flows

One of the fastest ways to turn a multi-week review delay into a clean first-pass approval is testing your onboarding experience through a Google Play reviewer's eyes before uploading:

- **Non-Expiring Demo Login**: If your app uses mobile OTP, email verification, or invite codes, provide a static reviewer credential set inside App Access that bypasses live SMS gateways cleanly.
- **Self-Serve Account Deletion**: Apps supporting account creation must offer both an in-app delete-account option and a public web-based deletion request URL linked directly inside Play Console Data Safety.
- **Empty-State Polish**: Confirm screens work cleanly on brand-new accounts with zero prior records rather than crashing on null lists or missing network retries.

### Stage 5: Publish Fast Without Long-Term Account Lock-In

When teams face tight marketing deadlines, investor demos, or agency client handoffs, [Play Store publishing](/play-store-publishing) through PlayLaunch bridges the gap cleanly:

- We audit your build upfront on Day 0 so obvious blockers get fixed immediately.
- We build ASO assets on Day 1 and configure store declarations carefully.
- We publish live via our established organization Play Console targeting 2–3 days*.
- Once your own Play Console account is ready and verified, we submit Google's official app transfer flow so 100% ownership moves to your account in under 48 hours*.

## Helpful PlayLaunch Resources

Dive deeper across our [{pillar['title']}]({pillar['target_url']}) hub as well as [{internal_link_1['title']}]({internal_link_1['href']}) and [{internal_link_2['title']}]({internal_link_2['href']}).

## Common Compliance Pitfalls to Skip

- Submitting apps using unverified personal developer accounts without factoring in the 14-day closed testing rule for accounts created after November 13, 2023.
- Relying on artificial ranking shortcuts or misleading metadata rather than accurate ASO and genuine compliance.
- Leaving Privacy Policy links pointing to generic template domains or password-protected Notion docs.
- Forgetting to re-check Data Safety disclosures after adding a new crash or analytics library.

### Regional Readiness: India & Global Distribution Nuances

Teams publishing from Bengaluru, Mumbai, Delhi NCR, or globally often ask how target markets affect Play Console compliance and release checks:

- **Financial, Loan & Health Categories**: Apps touching lending, payments, healthcare advice, or sensitive user records undergo heightened Play Console declaration checks. Prepare accurate entity details, clear terms links, and transparent permission rationale dialogs upfront.
- **Data Localization & Deletion Clarity**: Both global users and Indian app owners benefit from concise, human-readable privacy policies explaining precisely why each permission exists and offering a self-serve web account deletion URL for registered accounts.
- **Consistent Branding Across Storefront & App**: Ensure the app name, package brand identity, support email domain, and Privacy Policy title match cleanly so Google Play reviewers do not flag impersonation or misleading identity discrepancies.
- **Post-Transfer Release Continuity**: Once your app moves to your receiving Play Console account under official transfer procedures, store a secure backup of your upload keystore credentials, Google Payments Transaction ID, and Firebase/Play Integrity SHA-1 mappings so future updates ship smoothly.

### Preparing Clean Release Notes & Content Rating Declarations

Beyond binary manifests and privacy policies, Google Play reviewers check whether your declared age rating and release notes align honestly with every screen in your application. Answer the IARC Content Rating questionnaire conservatively whenever your app includes user-generated chat, web browser views, or third-party marketplace listings. Pair each version upload with plain release notes summarizing user-facing improvements rather than empty placeholder dots or repetitive promotional slogans, and keep your support email monitored continuously during the active review window so any follow-up verification request receives a prompt, accurate answer.

## Book Your 30-Minute Launch Call

Want PlayLaunch to audit your Android build, create ASO store assets, publish live in 2–3 days*, and transfer complete Play Console ownership in under 48 hours*? Talk directly on WhatsApp: [Book on WhatsApp]({wa_link}). *Timelines depend on app readiness and Google review times.*

## Sources

{src_links_md}
"""
    return body, faqs


def write_articles(
    config: dict[str, Any],
    plan: list[dict[str, Any]],
    research: dict[str, Any],
    dry_run: bool,
) -> list[dict[str, Any]]:
    print("[Stage 4: WRITING] Drafting source-grounded MDX articles...")
    today = datetime.now().date().isoformat()
    existing = list_existing_articles()
    existing_links = [
        {"title": a["title"], "href": f"/{a['section']}/{a['slug']}"}
        for a in existing[:6]
    ]
    whatsapp_digits = config["site"]["whatsapp_digits"]
    llm_ready = is_llm_configured()

    drafted: list[dict[str, Any]] = []

    for item in plan:
        sources_fetched = fetch_source_texts(item["source_urls"])
        source_context = "\n\n".join(
            f"SOURCE: {s['title']} ({s['url']})\n{s['text'][:2400]}"
            for s in sources_fetched
        )
        wa_link = _build_whatsapp_cta_link(item["title"], whatsapp_digits)

        word_bounds = config["limits"]["word_counts"].get(item["slot"], [1200, 2000])
        min_w, max_w = word_bounds[0], word_bounds[1]

        title = item["title"]
        description = (
            f"Guide to {item['primaryKeyword']}: Google Play audit steps, ASO tips, and Play Console handoff."
        )
        title, description = _clamp_meta(
            title,
            description,
            config["limits"]["meta_title_max"],
            config["limits"]["meta_description_max"],
        )

        body = ""
        faqs: list[dict[str, str]] = []
        used_llm = False

        if llm_ready:
            sys_prompt = (
                "You are a senior Android publishing strategist and technical editor for PlayLaunch (playlaunch.space). "
                "Write accurate, helpful, jargon-light English for founders in India and worldwide. "
                "NEVER invent stats, testimonials, client names, or case studies. "
                "NEVER promise guaranteed ranking, guaranteed approval, or bypassing Google review. "
                "Always state who a Google Play rule applies to based strictly on the provided source text. "
                "Paraphrase everything; at most one short quote (<15 words) per source with citation link."
            )
            user_prompt = f"""Write an MDX article body (WITHOUT YAML frontmatter) in JSON format with keys:
"title" (max 60 chars), "description" (max 155 chars), "faqs" (array of 2-3 {{"question","answer"}}), and "markdown" ({min_w}-{max_w} words).

Topic / Primary Keyword: {item['primaryKeyword']}
Section / Mode: {item['section']} / {item['mode']}
Suggested Title: {title}
Pillar Link: {item['pillar']['target_url']}
Internal links to weave in naturally (use 3-5): /app-audit, /aso-assets, /play-store-publishing, /app-ownership-transfer, {', '.join(l['href'] for l in existing_links[:3])}
Authoritative External Links to cite: {', '.join(item['source_urls'])}
WhatsApp CTA link to include naturally near end: {wa_link}
Timeline footnote when mentioning 2-3 days or <48 hrs: "Timelines depend on app readiness and Google review times."

Structure requirements for "markdown":
- Start with "## TL;DR"
- Use clear H2 (##) and H3 (###) headings, short paragraphs, practical steps/checklists, and a "## Sources" section at the end.
- Do NOT put an H1 (#) inside markdown (the page template renders H1 from frontmatter title).
- Include the primary keyword naturally in the first 100 words and in 1-2 H2s.

Retrieved Primary Source Context:
{source_context[:6500]}
"""
            raw_out = generate_text(sys_prompt, user_prompt)
            if raw_out:
                try:
                    # Extract JSON block if wrapped in markdown fences
                    cleaned = raw_out.strip()
                    m = re.search(r"\{[\s\S]*\}", cleaned)
                    parsed = json.loads(m.group(0) if m else cleaned)
                    if parsed.get("markdown"):
                        title, description = _clamp_meta(
                            parsed.get("title") or title,
                            parsed.get("description") or description,
                            config["limits"]["meta_title_max"],
                            config["limits"]["meta_description_max"],
                        )
                        body = str(parsed["markdown"]).strip()
                        faqs = parsed.get("faqs") or []
                        used_llm = True
                except Exception as exc:
                    print(f"  [WARN] LLM JSON parse fallback for '{item['slug']}': {exc}")

        if not body:
            if not dry_run and not llm_ready:
                raise RuntimeError("LLM is unconfigured in live mode.")
            body, faqs = _synthesize_dry_run_body(
                item,
                sources_fetched,
                research.get("community_questions", []),
                wa_link,
                existing_links,
            )

        frontmatter: dict[str, Any] = {
            "title": title,
            "description": description,
            "slug": item["slug"],
            "primaryKeyword": item["primaryKeyword"],
            "secondaryKeywords": item["secondaryKeywords"],
            "category": item["category"],
            "tags": item["tags"],
            "datePublished": today,
            "dateModified": today,
            "author": config["site"]["author_default"],
            "heroImage": f"/images/blog/{item['slug']}-960.webp",
            "imageCredit": "PlayLaunch Studio Graphic",
            "imageSourceUrl": f"{config['site']['url']}/{item['section']}/{item['slug']}",
            "pillar": item["pillar"]["id"],
            "sources": item["primary_sources"],
            "faqs": faqs,
        }

        drafted.append(
            {
                "slot": item["slot"],
                "section": item["section"],
                "mode": item["mode"],
                "slug": item["slug"],
                "frontmatter": frontmatter,
                "body": body,
                "fetched_sources": sources_fetched,
                "used_llm": used_llm,
                "pillar": item["pillar"],
            }
        )
        print(
            f"  [OK] Drafted ({item['section']}) '{title}' [{ 'LLM' if used_llm else 'dry-run synthesizer' }]"
        )

    return drafted
