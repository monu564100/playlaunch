import { SITE_URL } from "@/config/site";
import type { Metadata } from "next";

export type GuideSlug =
  | "publish-app-in-playstore"
  | "google-play-app-content-data-safety-walkthrough"
  | "google-play-closed-testing-to-production-walkthrough";

export interface GuideFigure {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
  diagramType?: "personal-vs-org" | "store-listing-specs" | "closed-test-flow";
}

export interface GuideAccordion {
  summary: string;
  tone?: "info" | "warning";
  points: string[];
}

export interface GuideStep {
  id: string;
  stepNumber: string;
  stageLabel: string;
  title: string;
  quickSummary: string;
  humanNote: string;
  youShouldSee: string;
  actionItems: string[];
  figures?: GuideFigure[];
  accordions?: GuideAccordion[];
  commandTabs?: Array<{
    framework: string;
    command: string;
    outputHint: string;
  }>;
  relatedLink?: { label: string; href: string };
}

export interface GuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface GuideConfig {
  slug: GuideSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  readTime: string;
  updatedDate: string;
  primaryKeyword: string;
  keywords: string[];
  heroImage: string;
  ogImage: string;
  checklistTitle: string;
  checklistItems: Array<{ id: string; label: string; hint: string }>;
  specTable?: {
    heading: string;
    headers: string[];
    rows: string[][];
  };
  steps: GuideStep[];
  comparisonCallout: {
    heading: string;
    summary: string;
    bullets: string[];
    whatsappText: string;
  };
  faqs: Array<{ question: string; answer: string }>;
  sources: GuideSource[];
}

export const GUIDES_DATA: Record<GuideSlug, GuideConfig> = {
  "publish-app-in-playstore": {
    slug: "publish-app-in-playstore",
    metaTitle: "Publish App in Play Store (2027): Real Visual Blueprint",
    metaDescription:
      "Want to publish an app in Play Store without 3-week delays? Real Android Studio & Play Console screenshots, 9 humanized steps, API 36 rules & cited Google docs.",
    eyebrow: "Interactive Play Console Blueprint · 2027 Edition",
    h1: "How to Publish an App in Play Store: Step-by-Step Guide (2027)",
    subtitle:
      "Written by engineers who audit and ship Android builds every week. Follow our 9 real-world Play Console steps with official Android Developers visuals, honest friction warnings, and an interactive pre-flight checklist.",
    readTime: "16 min guide · Interactive",
    updatedDate: "2026-12-25",
    primaryKeyword: "publish app in playstore",
    keywords: [
      "publish app in playstore",
      "how to publish app on google play store step by step",
      "upload android app to google play console",
      "google play store publishing guide 2027",
      "google play console release checklist",
      "12 testers 14 days google play guide",
    ],
    heroImage: "/images/guides/publish-app-in-playstore-960.webp",
    ogImage: "/images/guides/publish-app-in-playstore-960.webp",
    checklistTitle: "Before You Open Play Console: 6-Item Readiness Check",
    checklistItems: [
      {
        id: "google-id",
        label: "Clean Google Account & $25 non-prepaid card",
        hint: "International Visa/Mastercard enabled (avoid previously banned devices/cards).",
      },
      {
        id: "id-docs",
        label: "Government ID or D-U-N-S Business Number",
        hint: "Personal needs photo ID + Android 10+ Play Console app scan; Org needs free D-U-N-S.",
      },
      {
        id: "signed-aab",
        label: "Release-signed .aab targeting Android 16 (API 36)",
        hint: "Raw APKs are rejected for new Play Store apps; must be signed .aab.",
      },
      {
        id: "store-kit",
        label: "512×512 icon, 1024×500 graphic & 2–8 screenshots",
        hint: "Real in-app screens with clear contrast (no fake OS banners or badge clutter).",
      },
      {
        id: "privacy-urls",
        label: "Live HTTPS Privacy Policy & Account Deletion URL",
        hint: "Must return 200 OK publicly without login walls—Play Store checks this automatically.",
      },
      {
        id: "demo-login",
        label: "Non-expiring reviewer test credentials",
        hint: "Required in App Content > App Access if your app opens on OTP, phone, or Google sign-in.",
      },
    ],
    specTable: {
      heading: "Play Store Visual Assets & Text Limits (Quick Cheat Sheet)",
      headers: ["Asset / Field", "Exact Limit / Size", "What Actually Converts Users"],
      rows: [
        [
          "App Name",
          "30 characters max",
          "Brand + 1 natural outcome keyword (never stuff spam commas).",
        ],
        [
          "Short Description",
          "80 characters max",
          "Shows above fold—lead with the core problem your app solves fast.",
        ],
        [
          "Full Description",
          "4,000 characters max",
          "Scannable bullet features + clear onboarding expectations; repeat main terms 2–3x naturally.",
        ],
        [
          "App Icon",
          "512 × 512 px PNG/WebP (32-bit, max 1 MB)",
          "Bold focal mark readable at 48dp on small Android launchers.",
        ],
        [
          "Feature Graphic",
          "1024 × 500 px JPEG/24-bit PNG (no alpha)",
          "Landscape hero banner shown atop Play Store search & promo video previews.",
        ],
        [
          "Phone Screenshots",
          "2 to 8 images (min 320 px, 16:9 or 9:16)",
          "Lead slots 1–3 with crisp annotated screens answering why someone should install.",
        ],
      ],
    },
    steps: [
      {
        id: "step-1-account",
        stepNumber: "01",
        stageLabel: "Stage 1 · Account & Verification",
        title: "Choose Personal vs Organization Console & Pay the $25 Fee",
        quickSummary:
          "Before paying Google's one-time US$25 registration fee at play.google.com/console/signup, pause and pick the right account class—because switching mid-launch isn't possible.",
        humanNote:
          "This is the fork where most solo founders accidentally add 3 weeks to their timeline. A Personal account created after Nov 13, 2023 must hold 12 closed testers continuously for 14 days before going public. Verified Organization accounts skip that tester wait cleanly, plus keep your home address off fintech/regulated listings—though Dun & Bradstreet D-U-N-S verification takes 1–4 weeks if you haven't set up a company yet.",
        youShouldSee:
          "Google Play Console prompts you to pick 'Yourself (Personal)' or 'An organization' followed by Google Payments Center checkout ($25 USD / ~₹2,150 INR one-time).",
        actionItems: [
          "Verify whether your category requires an Organization Console upfront: banking, lending, crypto, medical/health research, VPNs, and government tools generally must verify as an organization.",
          "In India and several emerging markets, ensure International E-Commerce transactions are switched ON inside your Visa or Mastercard app—RuPay and domestic-only cards quietly fail the $25 auth.",
          "Never use a Gmail, debit card, or developer phone previously tied to a terminated Play Console, or Google's automated risk systems can flag the fresh account immediately.",
        ],
        figures: [
          {
            src: "/images/guides/personal-vs-org-flow.svg",
            alt: "Comparison diagram showing Personal Play Console 14-day closed test vs Organization Play Console direct launch flow",
            width: 960,
            height: 380,
            caption:
              "Personal vs Organization Play Console launch tracks based on Google Play app testing & verification policies.",
            sourceLabel: "Google Play Console Help — Testing & Account Requirements",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/14151465",
            diagramType: "personal-vs-org",
          },
        ],
        accordions: [
          {
            summary: "If your $25 card payment fails or shows OR-CCSEH-05",
            tone: "warning",
            points: [
              "Enable international online spending in your mobile banking portal (common RBI check on Indian debit cards).",
              "Match the billing address on pay.google.com verbatim with your bank statement.",
              "Avoid virtual disposable cards—use a regular bank-issued Visa or Mastercard credit/debit card.",
            ],
          },
        ],
        relatedLink: {
          label: "Deep comparison: Personal vs Organization Play Console",
          href: "/blog/personal-vs-organization-play-console-account",
        },
      },
      {
        id: "step-2-verify",
        stepNumber: "02",
        stageLabel: "Stage 1 · Account & Verification",
        title: "Verify Identity, Phone OTP & Organization D-U-N-S Details",
        quickSummary:
          "Google locks release publishing until identity details, contact phone/email OTPs, and hardware checks clear cleanly under Developer Account details.",
        humanNote:
          "Here's a detail people miss: Google asks personal developers to verify with the official Play Console mobile companion app on an Android device as part of anti-fraud verification. Don't upload cropped webcam snaps under yellow indoor lighting—clear daytime phone photos of your passport or government ID matching your payments profile letter-for-letter get verified within 24–48 hours instead of stalling in manual review.",
        youShouldSee:
          "Green verified badges next to your contact email, phone number, identity status, and (for companies) your 9-digit D-U-N-S business profile.",
        actionItems: [
          "Personal accounts: Submit government photo ID matching your pay.google.com legal name verbatim, verify phone OTP, and complete Play Console app identity confirmation.",
          "Organization accounts: Retrieve your free 9-digit D-U-N-S number from Dun & Bradstreet first—ensure company legal name and street address match corporate registration documents word-for-word.",
          "Provide a dedicated support email and public phone if you plan to monetize or distribute in the EU/EEA (DSA trader requirements).",
        ],
        accordions: [
          {
            summary: "D-U-N-S mismatch warning (what freezes org verification)",
            tone: "info",
            points: [
              "Abbreviations like 'Pvt Ltd' vs 'Private Limited' or old office suites mismatching D&B records delay org checks.",
              "Never pay unofficial resellers $100+ for D-U-N-S registration—Dun & Bradstreet issues Google Play numbers free through official lookup portals.",
            ],
          },
        ],
      },
      {
        id: "step-3-create-app",
        stepNumber: "03",
        stageLabel: "Stage 1 · Account & Verification",
        title: "Create Your App Record Inside Play Console",
        quickSummary:
          "Click 'All apps > Create app', enter your initial title, default language, App vs Game classification, and Free vs Paid pricing model.",
        humanNote:
          "Think twice on one irreversible toggle right here: once you publish a Free app on Google Play, Google never allows switching that same package listing to a Paid download later (though you can still add In-App Purchases or Subscriptions afterward). If you intend to charge upfront per download, mark it Paid from Day 1 before any release goes live.",
        youShouldSee:
          "You land on your App Dashboard showing two structured setup groups ('Set up your app' and 'Release your app') with interactive task progress pills.",
        actionItems: [
          "Pick 'App' vs 'Game' carefully—Play Store categorizes ranking algorithms and store layout differently for each.",
          "Confirm Free vs Paid status before publishing your first release (Free -> Paid conversion is permanently blocked afterward).",
          "Accept both the Developer Program Policies and US Export Laws checkboxes at the bottom of the form.",
        ],
        accordions: [
          {
            summary: "Wait — where do you enter your Android package name (com.example.app)?",
            tone: "info",
            points: [
              "Play Console doesn't lock your applicationId on the Create App screen—Google binds your unique package name permanently the moment you upload your first .aab binary in a testing or production track.",
              "Never upload a placeholder test package ID you plan to discard; changing it later requires creating a brand-new app listing.",
            ],
          },
        ],
      },
      {
        id: "step-4-aab-signing",
        stepNumber: "04",
        stageLabel: "Stage 2 · Build & Store Listing",
        title: "Build & Sign Your Release App Bundle (.aab) Targeting API 36",
        quickSummary:
          "Compile a release-signed Android App Bundle (.aab) with targetSdk 36 (Android 16) and enrol cleanly with Google Play App Signing.",
        humanNote:
          "Most rejections we audit start right inside Gradle before Play Console is even opened. Forgetting to bump targetSdk to 36 (Android 16), leaving debug flags enabled, or exporting an .apk instead of an .aab stops uploads instantly. Always test a release minify/R8 build on a physical Android phone—R8 routinely strips reflection classes used by Razorpay, Stripe, or AdMob unless kept in proguard-rules.pro.",
        youShouldSee:
          "In Android Studio (Build > Generate Signed Bundle or APK), select 'Android App Bundle', create/select your upload .jks keystore, and keep 'Export encrypted key' available if requested.",
        actionItems: [
          "Set compileSdk = 36 and targetSdk = 36 in android/app/build.gradle(.kts) and verify edge-to-edge UI insets on Android 16 screens.",
          "Create an upload-keystore.jks with 25-year validity and store its passwords outside Git (use Play App Signing so Google safeguards the live distribution key).",
          "Double-check third-party native .so libraries support 16 KB page sizes alongside 64-bit ABIs (arm64-v8a).",
        ],
        commandTabs: [
          {
            framework: "Flutter",
            command: "flutter build appbundle --release",
            outputHint: "build/app/outputs/bundle/release/app-release.aab",
          },
          {
            framework: "React Native CLI",
            command: "cd android && ./gradlew bundleRelease",
            outputHint: "android/app/build/outputs/bundle/release/app-release.aab",
          },
          {
            framework: "Expo (EAS)",
            command: "eas build --platform android --profile production",
            outputHint: "Signed .aab hosted on EAS artifact dashboard",
          },
          {
            framework: "Kotlin / Android Studio",
            command: "./gradlew bundleRelease",
            outputHint: "app/build/outputs/bundle/release/app-release.aab",
          },
        ],
        figures: [
          {
            src: "/images/guides/android-studio-generate-bundle.webp",
            alt: "Android Studio Generate Signed Bundle or APK selector showing Android App Bundle option",
            width: 716,
            height: 195,
            caption:
              "Step 4a: Choose Android App Bundle (.aab) inside Android Studio's Generate Signed Bundle wizard.",
            sourceLabel: "Android Developers — Sign Your App (CC BY 4.0)",
            sourceUrl: "https://developer.android.com/studio/publish/app-signing",
          },
          {
            src: "/images/guides/android-studio-keystore-wizard.webp",
            alt: "Android Studio New Key Store creation window showing key store path, alias upload, and 25-year validity",
            width: 1044,
            height: 1040,
            caption:
              "Step 4b: Creating a fresh upload-keystore.jks with 25-year validity in Android Studio.",
            sourceLabel: "Android Developers — Sign Your App (CC BY 4.0)",
            sourceUrl: "https://developer.android.com/studio/publish/app-signing",
          },
          {
            src: "/images/guides/play-app-signing-diagram.webp",
            alt: "Official Google Play App Signing workflow from Developer Upload Key to Google App Signing Key to Users",
            width: 1468,
            height: 324,
            caption:
              "How Google Play App Signing separates your local upload key from the permanent production signing key.",
            sourceLabel: "Android Developers — Use Play App Signing (CC BY 4.0)",
            sourceUrl: "https://developer.android.com/studio/publish/app-signing",
          },
        ],
        accordions: [
          {
            summary: "Common .aab upload errors & quick fixes",
            tone: "warning",
            points: [
              "'You uploaded a debuggable APK/AAB': set debuggable = false in your release buildType.",
              "'Package name already exists': another console (or an old suspended account) owns that applicationId—never reuse a terminated account's package ID; create a clean new applicationId and keystore.",
              "'SHA1 / Upload key mismatch': verify you signed with the exact alias enrolled inside Setup > App integrity.",
            ],
          },
        ],
        relatedLink: {
          label: "Deep technical guide: Android AAB signing & targetSdk 36",
          href: "/tech/android-app-bundle-target-api-signing-guide",
        },
      },
      {
        id: "step-5-store-listing",
        stepNumber: "05",
        stageLabel: "Stage 2 · Build & Store Listing",
        title: "Design High-Conversion Store Listing & ASO Assets",
        quickSummary:
          "Under Grow > Store presence > Main store listing, fill in your App Name (30c), Short Description (80c), Full Description (4000c), 512×512 Icon, 1024×500 Feature Graphic, and 2–8 Screenshots.",
        humanNote:
          "Do not upload lazy uncropped phone screenshots with status-bar clutter or spam words like 'Best #1 Free Top App' in your title. Google's Metadata Policy rejects titles carrying rank claims, emojis, or misleading promotional tags. Worse, raw screenshots cut Play Store search conversion in half—clean annotated screens telling the user what your app does in 3 seconds double install rates.",
        youShouldSee:
          "Live preview counters showing 0/30 characters on App Name, 0/80 on Short Description, and green aspect-ratio checkmarks once your icon and 1024×500 banner upload cleanly.",
        actionItems: [
          "Write an 80-character short description that works as an elevator pitch using natural search phrasing.",
          "Upload an opaque 1024×500 JPEG or 24-bit PNG Feature Graphic (transparent PNGs fail or render black borders).",
          "Keep screenshots cleanly framed around real app UI—show onboarding, dashboard, and core action clearly.",
        ],
        figures: [
          {
            src: "/images/guides/store-listing-specs.svg",
            alt: "Play Store visual asset specification diagram showing 512x512 icon, 1024x500 feature graphic, and 1080x1920 screenshot framing",
            width: 960,
            height: 390,
            caption:
              "Exact Play Store visual framing ratios: 512×512 icon, 1024×500 banner, and portrait screenshots.",
            sourceLabel: "Google Play Console Help — Add preview assets",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/9866151",
            diagramType: "store-listing-specs",
          },
        ],
        relatedLink: {
          label: "Let PlayLaunch design conversion-ready ASO Store Assets",
          href: "/aso-assets",
        },
      },
      {
        id: "step-6-app-content",
        stepNumber: "06",
        stageLabel: "Stage 2 · Build & Store Listing",
        title: "Complete All Policy > App Content Declarations Accurately",
        quickSummary:
          "Work through every item under Policy and programs > App content: Privacy Policy, App Access (reviewer login), Ads/AD_ID, IARC Content Rating, Target Audience, and Data Safety.",
        humanNote:
          "This single screen triggers more preventable rejections than broken code. If your app has Firebase Analytics, AdMob, or Sentry bundled inside Gradle, marking 'No user data collected' inside Data Safety triggers an automated Metadata / Data Safety mismatch strike within 48 hours. Be boringly honest: list every SDK-collected device ID and provide a real working Delete Account web link.",
        youShouldSee:
          "The 'Need attention' tab inside Policy > App content drops to 0 items, with green completed ticks next to Privacy policy, App access, Ads, Content rating, and Data safety.",
        actionItems: [
          "App access: If any feature sits behind phone OTP, Google login, or email auth, supply non-expiring demo reviewer credentials (never expect reviewers to use personal SIM OTPs).",
          "Account deletion: Any app supporting account creation must link a public HTTPS web deletion page inside both the app and Data Safety.",
          "Inspect your merged manifest before answering Ads & Sensitive Permissions—hidden third-party libraries often inject com.google.android.gms.permission.AD_ID silently.",
        ],
        figures: [
          {
            src: "/images/guides/google-data-safety-1.webp",
            alt: "Official Google Play Store Data Safety preview on Android phone listing showing shared and collected data categories",
            width: 512,
            height: 288,
            caption:
              "How your Play Console Data Safety declaration appears publicly to Android users on Google Play.",
            sourceLabel: "Google Play Console Help — Data safety requirements",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/10787469",
          },
        ],
        accordions: [
          {
            summary: "Full section-by-section App Content & Data Safety checklist",
            tone: "info",
            points: [
              "Follow our dedicated visual walkthrough covering Privacy Policy URLs, IARC age questionnaires, Target Audience traps, and Data Safety SDK audits.",
            ],
          },
        ],
        relatedLink: {
          label: "Open visual walkthrough: App Content & Data Safety Form",
          href: "/guides/google-play-app-content-data-safety-walkthrough",
        },
      },
      {
        id: "step-7-closed-testing",
        stepNumber: "07",
        stageLabel: "Stage 3 · Testing & Production",
        title: "Run 14-Day Closed Testing (Personal Accounts Only)",
        quickSummary:
          "If your personal Play Console was created on or after November 13, 2023, release a Closed Testing build, opt in 12+ real testers continuously, and hold testing active for 14 full days.",
        humanNote:
          "Two bugs break nearly everyone's 14-day streak. First: Internal Testing does NOT count—it must be Closed Testing! Second: adding 12 emails inside Play Console doesn't start Day 1. Testers must literally tap your 'Join on Android' web/Play link, tap 'Become a tester', and keep the app installed cleanly across multiple days. We recommend 16–20 real testers so one uninstall never drops you under 12 and stalls the clock.",
        youShouldSee:
          "On Play Console Dashboard, the Closed Testing card ticks up daily toward '12 testers have been opted in for 14 days continuously'.",
        actionItems: [
          "Always recruit 16–20 testers on Android phones (never rely on 12 exact accounts with zero backup).",
          "Push at least one genuine version update (v1.0.1) during Days 5–10 fixing real UX or stability feedback—incremental releases on the same track never reset your 14-day clock.",
          "Using an Organization Console? Skip Steps 7–8 cleanly and release straight to Production.",
        ],
        figures: [
          {
            src: "/images/guides/closed-test-flow.svg",
            alt: "Diagram illustrating Google Play 12 opted-in closed testers over 14 continuous days leading to Production Access review",
            width: 960,
            height: 330,
            caption:
              "Opt-in sequence required on post-Nov 2023 personal Play Console accounts (Organization accounts bypass this loop).",
            sourceLabel: "Google Play Console Help — Closed testing mandate",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/14151465",
            diagramType: "closed-test-flow",
          },
        ],
        relatedLink: {
          label: "Deep walkthrough: Closed Testing -> Production Access & Managed Publishing",
          href: "/guides/google-play-closed-testing-to-production-walkthrough",
        },
      },
      {
        id: "step-8-production-access",
        stepNumber: "08",
        stageLabel: "Stage 3 · Testing & Production",
        title: "Unlock & Answer the 'Apply for Production' Questionnaire",
        quickSummary:
          "On Day 15+, once Play Console enables 'Apply for production', submit clear factual explanations of how testers used the app and what changes you shipped.",
        humanNote:
          "Finishing Day 14 only unlocks the Apply button—Google reviewers still deny vague one-line forms with 'More testing required' (forcing another 14-day wait). Write concrete 3–4 sentence answers referencing exact screens tested, real crash/UI bugs patched in v1.0.1, and your feedback channels.",
        youShouldSee:
          "Dashboard's Production eligibility card switches from disabled grey to clickable 'Apply for production', opening Google's 3-part readiness questionnaire.",
        actionItems: [
          "Describe real tester sourcing honestly (waitlist users, engineering peers, QA beta group).",
          "Quote concrete code improvements released during Closed Testing (not generic 'app looks great' fluff).",
          "Wait 1–7 days for Production Access approval before moving to Step 9.",
        ],
        relatedLink: {
          label: "See winning Production Access form answers & rejection fixes",
          href: "/blog/google-play-production-access-guide-apply-unlock",
        },
      },
      {
        id: "step-9-go-live",
        stepNumber: "09",
        stageLabel: "Stage 3 · Testing & Production",
        title: "Roll Out Production Release & Control Launch via Publishing Overview",
        quickSummary:
          "Open Test and release > Production > Create new release, select your verified .aab, pick countries, review errors/warnings, and submit via Publishing Overview.",
        humanNote:
          "Turn ON 'Managed publishing' inside Publishing Overview before sending your first release for review if you want to coordinate press releases, Ad campaigns, or Play Store launch day. When Managed Publishing is OFF, Google pushes your app public the instant review clears; when ON, changes hold in 'Ready to publish' until you hit 'Review and publish'.",
        youShouldSee:
          "Publishing overview displays 'Changes in review' (Production release + Main store listing assets) cleanly with zero blocking red error banners.",
        actionItems: [
          "Check Release > App bundle explorer / Pre-launch report first for Firebase Test Lab crashes on Android 13–16 devices.",
          "Pick target countries intentionally (all countries vs staged regions) before hitting Save > Go to publishing overview.",
          "Never push edits repeatedly while status sits 'In review'—each resubmission resets queue priority.",
        ],
        figures: [
          {
            src: "/images/guides/play-console-publishing-overview-1.webp",
            alt: "Official Google Play Console Publishing Overview screen showing Production staged rollout, Open testing, and Main store listing items in review",
            width: 1280,
            height: 655,
            caption:
              "Play Console Publishing Overview showing Production release & Main store listing changes queued for review.",
            sourceLabel: "Android Developers Blog — Play Console Publishing Overview",
            sourceUrl:
              "https://android-developers.googleblog.com/2020/10/optimize-your-app-publishing-process.html",
          },
          {
            src: "/images/guides/play-console-publishing-overview-2.webp",
            alt: "Official Google Play Console Managed Publishing interface showing 'Changes ready to publish' with the blue 'Review and publish' button",
            width: 1280,
            height: 756,
            caption:
              "Turning Managed Publishing ON holds approved updates in 'Changes ready to publish' until you press publish.",
            sourceLabel: "Android Developers Blog — Managed Publishing Guide",
            sourceUrl:
              "https://android-developers.googleblog.com/2020/10/optimize-your-app-publishing-process.html",
          },
        ],
        accordions: [
          {
            summary: "What happens immediately after your app goes live?",
            tone: "info",
            points: [
              "Search indexation takes 2–6 hours before your brand title surfaces cleanly in Play Store search.",
              "If launched via an agency or partner Org Console, initiate official Google Play Console App Ownership Transfer (under 48 hours*) into your verified account once ready.",
              "Monitor Android Vitals ANR/crash thresholds weekly so Play Store visibility stays boosted.",
            ],
          },
        ],
        relatedLink: {
          label: "Learn how Play Console App Ownership Transfer works (<48h*)",
          href: "/app-ownership-transfer",
        },
      },
    ],
    comparisonCallout: {
      heading: "Short on 3 Weeks? Let PlayLaunch Ship Your App in 2–3 Days*",
      summary:
        "Don't want your launch stalled by 14-day closed testing loops, D-U-N-S waiting lines, or silent Data Safety rejections? PlayLaunch runs your full audit, creates conversion ASO visuals, publishes through our established Organization Console in 2–3 days*, and transfers 100% ownership to your account in under 48 hours*.",
      bullets: [
        "Day 0: Deep AAB, permission, API 36 & Data Safety pre-submission audit",
        "Day 1: Conversion-focused 512px icon, 1024×500 banner & Play screenshots",
        "Days 2–3*: Published cleanly via PlayLaunch's established Organization Console",
        "<48 Hours*: Complete official app ownership transfer into your own Play Console",
      ],
      whatsappText:
        "Hi PlayLaunch! I checked your Play Store publishing guide and want to launch my app in 2–3 days* + ownership transfer. Can we talk for 30 mins?",
    },
    faqs: [
      {
        question: "How much does it cost to publish an app in Google Play Store?",
        answer:
          "Google charges a one-time US$25 developer console registration fee (~₹2,150 INR depending on FX). Unlike Apple App Store Connect ($99/year), there is no recurring annual renewal charge for hosting free apps.",
      },
      {
        question: "How long does it take to publish an app in Play Store in 2027?",
        answer:
          "On a new personal Play Console created on or after November 13, 2023, publishing realistically takes 18–30+ days because of the mandatory 14-day closed test with 12+ opted-in testers plus review queues. Verified Organization Consoles skip personal closed testing and typically go live within 2–7 days (PlayLaunch targets 2–3 days* live).",
      },
      {
        question: "Can I upload an .apk instead of an .aab file to Play Console?",
        answer:
          "No. Since August 2021, all new apps published to Google Play must be packaged and signed as an Android App Bundle (.aab).",
      },
      {
        question: "What Android target API level is required right now?",
        answer:
          "New apps and updates must target Android 16 (API level 36) cleanly (unless holding a documented temporary extension inside Play Console).",
      },
      {
        question: "Can I publish an app on Play Store without waiting 14 days for 12 testers?",
        answer:
          "Verified Organization accounts backed by a Dun & Bradstreet D-U-N-S number are exempt from the personal 14-day closed-testing prerequisite. PlayLaunch also publishes compliant apps via our established Organization Console in 2–3 days* and transfers full ownership to yours in <48 hours*.",
      },
      {
        question: "Can I reuse the same package name if an older Play Console account was terminated?",
        answer:
          "No. Once an applicationId is registered on Play Console, it remains permanently tied to that entity even if terminated, and reusing old package strings or keystores risks Associated Account termination. Run a clean compliance audit and register a fresh applicationId and keystore instead.",
      },
    ],
    sources: [
      {
        title: "Create and set up your app — Play Console Help",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/9859152",
      },
      {
        title: "App testing requirements for new personal developer accounts",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/14151465",
      },
      {
        title: "Verify your Play Console developer account (Personal vs Organization)",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/13628312",
      },
      {
        title: "Prepare and roll out a release",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/9859348",
      },
      {
        title: "Add preview assets to showcase your app",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/9866151",
      },
      {
        title: "Provide information for Google Play's Data safety section",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/10787469",
      },
      {
        title: "Understanding Google Play's app account deletion requirements",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/13327111",
      },
      {
        title: "Sign your app & Use Play App Signing",
        publisher: "Android Developers",
        url: "https://developer.android.com/studio/publish/app-signing",
      },
      {
        title: "Meet Google Play's target API level requirement",
        publisher: "Android Developers",
        url: "https://developer.android.com/google/play/requirements/target-sdk",
      },
      {
        title: "Optimize your app publishing process (Publishing overview & Managed publishing)",
        publisher: "Android Developers Blog",
        url: "https://android-developers.googleblog.com/2020/10/optimize-your-app-publishing-process.html",
      },
      {
        title: "Transfer apps to a different developer account",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/6230247",
      },
    ],
  },

  "google-play-app-content-data-safety-walkthrough": {
    slug: "google-play-app-content-data-safety-walkthrough",
    metaTitle: "Play Console App Content & Data Safety Walkthrough (2027)",
    metaDescription:
      "Clear every Google Play App Content check cleanly: Data Safety SDK disclosures, Privacy Policy, Account Deletion link, IARC rating & Reviewer App Access.",
    eyebrow: "Play Console Policy Walkthrough · Step 6 Deep-Dive",
    h1: "Play Console App Content & Data Safety Walkthrough (2027)",
    subtitle:
      "Step-by-step field manual for passing every compliance gate inside Policy and programs > App content without Data Safety strikes or login-wall rejections.",
    readTime: "10 min guide",
    updatedDate: "2026-12-25",
    primaryKeyword: "google play app content data safety walkthrough",
    keywords: [
      "google play app content declarations",
      "play console data safety walkthrough",
      "account deletion link play console",
      "app access reviewer credentials google play",
    ],
    heroImage: "/images/guides/google-play-app-content-data-safety-walkthrough-960.webp",
    ogImage: "/images/guides/google-play-app-content-data-safety-walkthrough-960.webp",
    checklistTitle: "App Content Pre-Flight Checklist (Zero Rejections)",
    checklistItems: [
      {
        id: "privacy-200",
        label: "Public HTTPS Privacy Policy returning HTTP 200 OK",
        hint: "Must name your app/company and disclose every SDK collecting telemetry.",
      },
      {
        id: "delete-url",
        label: "Working Web & In-App Account Deletion URL (if accounts exist)",
        hint: "Users must be able to purge account data even after uninstalling the app.",
      },
      {
        id: "demo-account",
        label: "Test reviewer credentials configured inside App Access",
        hint: "Include dummy OTP / demo email + password so reviewers inspect gated screens.",
      },
      {
        id: "sdk-audit",
        label: "Firebase, AdMob, Stripe & Crashlytics mapped inside Data Safety",
        hint: "Disclose AD_ID and device diagnostic logs honestly.",
      },
    ],
    steps: [
      {
        id: "privacy-and-access",
        stepNumber: "01",
        stageLabel: "App Content · Access & Privacy",
        title: "Privacy Policy, Delete Account Link & Reviewer App Access",
        quickSummary:
          "Configure your public Privacy Policy URL and complete App Access before touching track releases—broken login gates trigger automatic rejections.",
        humanNote:
          "Reviewers reject builds daily because the tester opened a phone OTP login wall with zero test instructions inside App Access. Always give Google a non-expiring demo login (or bypass test OTP like 123456 on a dedicated reviewer number) and document it clearly inside Play Console.",
        youShouldSee:
          "Both 'Privacy policy' and 'App access' move into Completed status with active green checkmarks inside Policy > App content.",
        actionItems: [
          "Ensure your Privacy Policy explicitly matches the app name shown on Play Store—never upload a generic copied website footer.",
          "If users sign up via Google, Apple, Email, or Supabase Auth, deploy a clean /delete-account webpage AND in-app Delete button.",
          "Test your own reviewer credentials on an incognito device cleanly before clicking Save.",
        ],
        accordions: [
          {
            summary: "Why 'In-App Purchase or Login Restricted' rejections trigger",
            tone: "warning",
            points: [
              "Providing a test account without balance/subscription rights when features are paywalled causes incomplete review denials.",
              "Demo numbers or OTPs that expire after 24 hours fail when Google review takes 48–72 hours.",
            ],
          },
        ],
        relatedLink: {
          label: "Fix missing Delete Account routes & Supabase Data Safety",
          href: "/tech/publish-supabase-ai-built-android-app-google-play",
        },
      },
      {
        id: "data-safety-sdk",
        stepNumber: "02",
        stageLabel: "App Content · Data Safety",
        title: "Complete the 5-Part Data Safety Form & AD_ID Declaration",
        quickSummary:
          "Inspect your merged APK/AAB dependencies before filling out Collection vs Sharing, Encryption in transit, and Third-Party Advertising IDs.",
        humanNote:
          "Google scans your compiled .aab against your Data Safety form automatically. Even if your own backend server collects nothing, libraries like Google AdMob, Firebase Analytics, OneSignal, or Sentry collect Advertising IDs, IP telemetry, or Crash logs—meaning checking 'Does your app collect data? = No' gets flagged fast.",
        youShouldSee:
          "Data Safety completes all 5 questionnaire screens and previews a live Play Store badge summarizing encryption, deletion support, and SDK categories.",
        actionItems: [
          "Declare Device or other IDs whenever Google AdMob, Meta SDK, or Analytics packages exist in Gradle.",
          "Confirm 'Is all user data encrypted in transit?' = Yes ONLY when all endpoints use HTTPS/TLS (clear http:// calls inside network_security_config trigger mismatches).",
          "Align your Ads declaration with whether AD_ID exists in your merged AndroidManifest.xml.",
        ],
        figures: [
          {
            src: "/images/guides/google-data-safety-2.webp",
            alt: "Official Google Play Store Data Safety detail card showing encryption in transit, deletion support, and rating badge",
            width: 239,
            height: 512,
            caption:
              "Official Play Store Data Safety summary badge rendered once encryption & deletion options verify.",
            sourceLabel: "Google Play Console Help — Data safety section",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/10787469",
          },
          {
            src: "/images/guides/google-data-safety-3.webp",
            alt: "Official Google Play Store mobile UI example illustrating Data Safety details inside an app listing",
            width: 239,
            height: 512,
            caption:
              "How transparent Data Safety disclosures increase user install confidence alongside app reviews.",
            sourceLabel: "Google Play Console Help — Data safety overview",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/10787469",
          },
        ],
      },
      {
        id: "ratings-audience",
        stepNumber: "03",
        stageLabel: "App Content · Age & Sensitive Categories",
        title: "IARC Content Ratings, Target Audience & Financial/Health Checks",
        quickSummary:
          "Submit accurate IARC questionnaire responses, match Target Audience ages honestly, and upload regulatory documentation if serving fintech, loans, or medical utilities.",
        humanNote:
          "Do NOT select Ages under 13 (Families) unless your app is genuinely made for kids—doing so subjects your build to strict Google Play Families Policy restrictions prohibiting standard ad SDKs and common analytics plugins.",
        youShouldSee:
          "Age rating certificates generated automatically from IARC (e.g., 3+, Teen, 18+) plus clear status on Financial Features and Government App declarations.",
        actionItems: [
          "Adult/general consumer apps: select 18+ or 13+ appropriately rather than clicking 'Under 13' accidentally.",
          "Personal loans, payments, or crypto: upload valid country licensing or regulatory declarations inside Financial features.",
          "News apps: complete the News Publisher ownership declaration so store metadata doesn't stall review.",
        ],
        relatedLink: {
          label: "Back to main 9-step guide: Publish App in Play Store",
          href: "/guides/publish-app-in-playstore",
        },
      },
    ],
    comparisonCallout: {
      heading: "Let PlayLaunch Audit Your App Content & Data Safety on Day 0",
      summary:
        "Unsure which SDKs hide sensitive permissions or Data Safety flags inside your build? We audit your manifest, verify privacy links, handle ASO creatives, and publish cleanly in 2–3 days* with <48h* console transfer.",
      bullets: [
        "Merged manifest & dependency SDK disclosure inspection",
        "Account deletion & reviewer demo flow verification",
        "Org Console release in 2–3 days* + <48h* transfer",
      ],
      whatsappText:
        "Hi PlayLaunch! I need help auditing my App Content, Data Safety form, and getting live on Google Play in 2–3 days*.",
    },
    faqs: [
      {
        question: "Do I need a Privacy Policy even if my Android app collects zero data?",
        answer:
          "You must provide a valid Privacy Policy if your app handles personal or sensitive user data, targets children under Play Families rules, or ships third-party SDKs—and practically PlayLaunch recommends an active clean HTTPS Privacy Policy on every app to avoid automated flags.",
      },
      {
        question: "How long does Data Safety account deletion verification take?",
        answer:
          "Once submitted inside App Content, changes queue for standard Google Play review cleanly alongside store updates (typically 24 hours to 7 days depending on account history).",
      },
    ],
    sources: [
      {
        title: "Provide information for Google Play's Data safety section",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/10787469",
      },
      {
        title: "Understanding Google Play's app account deletion requirements",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/13327111",
      },
      {
        title: "Prepare your app for review (App access & Privacy Policy)",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/9859455",
      },
    ],
  },

  "google-play-closed-testing-to-production-walkthrough": {
    slug: "google-play-closed-testing-to-production-walkthrough",
    metaTitle: "Closed Testing to Production Access: Play Console Guide",
    metaDescription:
      "Clear Google Play's 12 testers / 14 days rule, unlock Apply for Production, pass Google's questionnaire & use Managed Publishing cleanly in 2027.",
    eyebrow: "Testing & Production Walkthrough · Steps 7–9 Deep-Dive",
    h1: "Closed Testing to Production Access: Step-by-Step Guide (2027)",
    subtitle:
      "Practical field notes on turning Closed Testing opt-ins into an approved Production rollout—without suffering 'More testing required' 14-day resets.",
    readTime: "9 min guide",
    updatedDate: "2026-12-25",
    primaryKeyword: "google play closed testing to production",
    keywords: [
      "google play closed testing to production",
      "apply for production google play console",
      "more testing required production access fix",
      "managed publishing google play console",
    ],
    heroImage: "/images/guides/google-play-closed-testing-to-production-walkthrough-960.webp",
    ogImage: "/images/guides/google-play-closed-testing-to-production-walkthrough-960.webp",
    checklistTitle: "Production Access Readiness Checklist",
    checklistItems: [
      {
        id: "closed-track-only",
        label: "Uploaded to Closed Testing track (NOT Internal Testing)",
        hint: "Internal test installs never count toward the 12-tester / 14-day requirement.",
      },
      {
        id: "buffer-16-20",
        label: "16–20 real testers tapped 'Become a tester' via Play Store",
        hint: "Provides a safe buffer if 2–3 testers drop out or switch devices.",
      },
      {
        id: "multi-day-opens",
        label: "Multi-day engagement + v1.0.1 update shipped during test",
        hint: "Shows Google genuine bug-fixing feedback instead of idle Day-1 installs.",
      },
      {
        id: "detailed-form",
        label: "Specific engineering answers written for the 3-part form",
        hint: "Avoid copy-paste AI sentences—cite real screens and version improvements.",
      },
    ],
    steps: [
      {
        id: "closed-test-setup",
        stepNumber: "01",
        stageLabel: "Testing Track Setup",
        title: "Create a Closed Test Track & Capture Real Opt-Ins",
        quickSummary:
          "Under Test and release > Testing > Closed testing, add tester emails cleanly, publish the closed release for review first, and share the Play opt-in link only after status goes Available.",
        humanNote:
          "Uploading an .aab and pasting 15 emails isn't Day 1. Your Closed Testing track first goes through an initial Google policy review (1–4 days). Only when testers open the 'Join on Android' link AFTER approval and tap 'Become a tester' does Google's consecutive 14-day counter start moving.",
        youShouldSee:
          "Closed testing track moves from 'In review' to 'Available to selected testers' and Dashboard counts 12+ opted-in devices.",
        actionItems: [
          "Ensure each tester signs into Google Play Store with the EXACT Gmail address added to your email list.",
          "Collect a private feedback email/form and reply to issues by shipping at least one higher versionCode update.",
          "Run PlayLaunch's interactive 12-Testers Readiness Checker if your counter pauses.",
        ],
        figures: [
          {
            src: "/images/guides/closed-test-flow.svg",
            alt: "Diagram tracing personal Closed Testing email setup, Play Store opt-in, 14-day active streak, and Production review",
            width: 960,
            height: 330,
            caption:
              "Why Closed Testing takes 16–23+ days end-to-end on post-Nov 2023 personal accounts.",
            sourceLabel: "Google Play Console Help — Testing requirements",
            sourceUrl:
              "https://support.google.com/googleplay/android-developer/answer/14151465",
            diagramType: "closed-test-flow",
          },
        ],
        relatedLink: {
          label: "Use our free 12-Testers Readiness Checker tool",
          href: "/tools/12-testers-readiness-checker",
        },
      },
      {
        id: "production-form",
        stepNumber: "02",
        stageLabel: "Production Eligibility",
        title: "Submit Specific Evidence When 'Apply for Production' Unlocks",
        quickSummary:
          "Complete Google's 3-section Production Access form citing tester onboarding, real bug fixes pushed in Closed Testing, and crash/UX stability metrics.",
        humanNote:
          "Google rejects generic 'All 12 testers loved the app, zero crashes' answers on sight. Explain real friction you discovered—like fixing tablet/notch padding, trimming startup delay, or clarifying onboarding instructions—with specific build version numbers.",
        youShouldSee:
          "Dashboard replaces the 14-day progress bar with 'Production access application submitted — in review'.",
        actionItems: [
          "List concrete multi-day test behaviors across login, core features, and permissions.",
          "Reference at least one incremented release (.aab versionCode N+1) pushed after tester feedback.",
          "Keep Closed Testing active until your Production approval email lands.",
        ],
        relatedLink: {
          label: "Read full Production Access application prompt templates",
          href: "/blog/google-play-production-access-guide-apply-unlock",
        },
      },
      {
        id: "production-release",
        stepNumber: "03",
        stageLabel: "Live Store Launch",
        title: "Send to Production & Manage Launch Timing via Publishing Overview",
        quickSummary:
          "Create your first Production release, review release warnings, and control the exact public go-live moment using Managed Publishing.",
        humanNote:
          "With Managed Publishing toggled ON, you never wake up surprised that an update went public before your announcement or backend migration deployed—approved changes sit ready until you tap 'Review and publish'.",
        youShouldSee:
          "'Changes ready to publish' banner atop Publishing overview with an active blue 'Review and publish' CTA.",
        actionItems: [
          "Promote your tested Closed bundle directly to Production ('Promote release') or upload your finalized production .aab.",
          "Inspect Pre-launch report crash graphs one final time.",
          "Verify countries & pricing before clicking Send for review.",
        ],
        figures: [
          {
            src: "/images/guides/play-console-publishing-overview-2.webp",
            alt: "Official Google Play Console Publishing Overview screen showing Managed Publishing turned ON and Review and publish button",
            width: 1280,
            height: 756,
            caption:
              "Play Console Publishing Overview holding approved Production updates in 'Changes ready to publish' cleanly.",
            sourceLabel: "Android Developers Blog — Managed Publishing",
            sourceUrl:
              "https://android-developers.googleblog.com/2020/10/optimize-your-app-publishing-process.html",
          },
        ],
      },
    ],
    comparisonCallout: {
      heading: "Skip Waiting 14+ Days? Launch on Organization Console in 2–3 Days*",
      summary:
        "If waiting on 12 closed testers and multiple Production Access reviews stalls your startup launch, PlayLaunch audits your app first, builds your ASO graphics, launches live via our established Organization Console in 2–3 days*, and transfers complete ownership to yours in <48 hours*.",
      bullets: [
        "No 14-day personal tester wait needed on established Org Consoles",
        "Pre-submission audit eliminates avoidable policy & Data Safety rejections",
        "Full official Play Console ownership transfer in under 48 hours*",
      ],
      whatsappText:
        "Hi PlayLaunch! Instead of waiting 14+ days for Closed Testing, I want to launch my app via your Organization Console in 2–3 days* + ownership transfer.",
    },
    faqs: [
      {
        question: "Why is my 'Apply for production' button still greyed out after 14 days?",
        answer:
          "Almost always because active opted-in tester counts dipped below 12 for one or more days (when someone uninstalled or never clicked 'Become a tester'), or testing occurred inside Internal Testing rather than Closed Testing.",
      },
      {
        question: "Does releasing a bug-fix build during Closed Testing reset the 14-day clock?",
        answer:
          "No—pushing higher versionCode builds to the same Closed Testing track does NOT reset Day 1 and actually improves Production Access approval odds.",
      },
    ],
    sources: [
      {
        title: "App testing requirements for new personal developer accounts",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/14151465",
      },
      {
        title: "Set up an open, closed, or internal test",
        publisher: "Google Play Console Help",
        url: "https://support.google.com/googleplay/android-developer/answer/9845334",
      },
      {
        title: "Optimize your app publishing process (Publishing overview)",
        publisher: "Android Developers Blog",
        url: "https://android-developers.googleblog.com/2020/10/optimize-your-app-publishing-process.html",
      },
    ],
  },
};

export function buildGuideMetadata(slug: GuideSlug): Metadata {
  const g = GUIDES_DATA[slug];
  const canonicalUrl = `${SITE_URL}/guides/${g.slug}`;

  return {
    title: g.metaTitle,
    description: g.metaDescription,
    keywords: g.keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        en: canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: "PlayLaunch",
      title: g.metaTitle,
      description: g.metaDescription,
      locale: "en_IN",
      images: [
        {
          url: `${SITE_URL}${g.ogImage}`,
          width: 1200,
          height: 630,
          alt: g.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: g.metaTitle,
      description: g.metaDescription,
      images: [`${SITE_URL}${g.ogImage}`],
    },
  };
}
