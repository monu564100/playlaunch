import { CATALOGUE_CATEGORIES, type ServiceCategory, type ServiceItem } from "@/config/catalogue";
import { FIX_RECORDS } from "@/config/seo/fixes";
import {
  CORE_FRAMEWORKS,
  DEPLOYMENT_STAGES,
  FRAMEWORK_RECORDS,
  type DeploymentStage,
  type FrameworkRecord,
} from "@/config/seo/frameworks";
import {
  LAUNCH_LOCATIONS,
  MATRIX_MARKETS,
  type LaunchLocationRecord,
} from "@/config/seo/countries";
import {
  INDUSTRY_RECORDS,
  MATRIX_VERTICALS,
  type IndustryAsoRecord,
} from "@/config/seo/industries";

export type ProgrammaticKind =
  | "solutions"
  | "play-store-fixes"
  | "deploy"
  | "launch-desk"
  | "aso-for"
  | "playbooks"
  | "markets";

export interface ProgrammaticPageData {
  kind: ProgrammaticKind;
  slug: string;
  path: string;
  hubPath: string;
  hubLabel: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  keywords: string[];
  whatsappMessage: string;
  quickFacts: Array<{ label: string; value: string }>;
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  codeBlock?: { label: string; snippet: string };
  checklistTitle: string;
  checklist: string[];
  narrativeHeading: string;
  narrativeParagraphs: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string; tag: string }>;
}

function slugHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function fitTitle(primary: string, brandSuffix = " | PlayLaunch"): string {
  const maxTotal = 58;
  const full = `${primary}${brandSuffix}`;
  if (full.length <= maxTotal) return full;
  if (primary.length <= maxTotal) return primary;
  const trimmed = primary.slice(0, maxTotal - 1).replace(/\s+\S*$/, "");
  return trimmed.length >= 25 ? trimmed : primary.slice(0, maxTotal);
}

function fitDesc(primary: string, fallbackTail?: string): string {
  const maxRaw = 146;
  const combined = fallbackTail ? `${primary} ${fallbackTail}` : primary;
  if (combined.length <= maxRaw) return combined;
  if (primary.length <= maxRaw && primary.length >= 110) return primary;
  const cut = combined.slice(0, maxRaw - 2).replace(/\s+\S*$/, "");
  return `${cut}.`;
}

export const PROTECTED_MARKET_SLUGS = new Set<string>([
  "fintech-payments-in-brazil",
  "fintech-payments-in-south-africa",
  "food-delivery-restaurant-in-egypt",
  "edtech-coaching-lms-in-vietnam",
  "ecommerce-store-in-india",
  "quick-commerce-grocery-in-india",
  "fintech-payments-in-india",
  "edtech-coaching-lms-in-india",
  "food-delivery-restaurant-in-india",
  "ai-chatbot-productivity-in-india",
  "fintech-payments-in-united-states",
  "ai-chatbot-productivity-in-united-states",
  "ecommerce-store-in-united-states",
  "fintech-payments-in-united-kingdom",
  "ecommerce-store-in-united-kingdom",
  "quick-commerce-grocery-in-uae",
  "ecommerce-store-in-uae",
  "fintech-payments-in-uae",
]);

export function isProgrammaticHubIndexable(kind: ProgrammaticKind): boolean {
  return kind !== "solutions";
}

export function isProgrammaticPageIndexable(
  kind: ProgrammaticKind,
  slug: string
): boolean {
  if (kind === "solutions") return false;
  if (kind === "markets") return PROTECTED_MARKET_SLUGS.has(slug);
  return true;
}

const CORE_FRAMEWORK_SLUGS = new Set(CORE_FRAMEWORKS.map((c) => c.slug));

function indefiniteArticle(phrase: string): "a" | "an" {
  const trimmed = phrase.trim().replace(/^["'`(]+/, "");
  const firstWord = trimmed.split(/[\s\-/]+/)[0]?.toLowerCase() ?? "";
  if (/^(uni|use|uti|uri|euro)/.test(firstWord)) return "a";
  if (/^[aeiou]/i.test(firstWord)) return "an";
  return "a";
}

function withAppNoun(name: string): string {
  const trimmed = name.trim();
  if (/\b(app|apps|wrapper|mvp|builder)$/i.test(trimmed)) return trimmed;
  return `${trimmed} App`;
}

function getPlayRulesForCategory(category: ServiceCategory): {
  playCategory: string;
  policyNote: string;
  complianceFocus: string;
} {
  if (category.track === "websites") {
    return {
      playCategory: "Web + Android Wrapper / PWA Eligible",
      policyNote:
        "Can run standalone as a responsive web product or pair with a compliant TWA/WebView Android container passing Minimum Functionality.",
      complianceFocus:
        "HTTPS SSL, Privacy Policy link, cookie/analytics disclosures, and fast Core Web Vitals LCP.",
    };
  }
  if (category.track === "ai") {
    return {
      playCategory: "Productivity & AI Tools (Play Store)",
      policyNote:
        "Digital AI token packs and Pro unlocks inside Android apps must route through Google Play Billing alongside AI output safety reporting.",
      complianceFocus:
        "UGC AI flagging button, transparent API usage disclosures, Privacy Policy, and Data Safety.",
    };
  }
  if (category.slug.includes("ecommerce") || category.slug.includes("food-grocery")) {
    return {
      playCategory: "Shopping / Food & Drink (Physical Commerce)",
      policyNote:
        "Physical deliveries and tangible cart orders qualify for Razorpay/UPI/Stripe checkouts cleanly without Play Billing fee rules.",
      complianceFocus:
        "Clear address pin permissions, Data Safety checkout encryption, and working reviewer demo account.",
    };
  }
  return {
    playCategory: "Business / Utility / Vertical Mobile App",
    policyNote:
      "Ships with Android 16 (API 36) signed .aab packaging, custom ASO screenshots, Data Safety audit, and Organization Play Console review.",
    complianceFocus:
      "Narrow manifest permissions, in-app + web account deletion links, and zero Pre-Launch crashes.",
  };
}

function buildSolutionRecord(item: ServiceItem, category: ServiceCategory, idx: number, allItems: Array<{ item: ServiceItem; cat: ServiceCategory }>): ProgrammaticPageData {
  const rules = getPlayRulesForCategory(category);
  const lowPrice = `₹${item.lowBudgetInr.toLocaleString("en-IN")}`;
  const midPrice = `₹${item.midRangeInr.toLocaleString("en-IN")}`;
  const isExpressEligible = category.track === "websites" || category.track === "mobile-apps";

  const title = fitTitle(`${item.name} Development (${lowPrice}+)`);
  const desc = fitDesc(
    `Launch your ${item.name.toLowerCase()} with Low Budget setup from ${lowPrice} or custom Mid-Range builds from ${midPrice}.`,
    `Includes audit, deployment & Play Store readiness.`
  );

  const siblings = [1, 2, 3].map((offset) => {
    const pick = allItems[(idx + offset * 7) % allItems.length];
    return {
      label: `${pick.item.name} (from ₹${pick.item.lowBudgetInr.toLocaleString("en-IN")})`,
      href: `/solutions/${pick.item.id}`,
      tag: pick.cat.shortTitle,
    };
  });

  const catHighlight = category.highlights[idx % category.highlights.length];
  const altHighlight = category.highlights[(idx + 1) % category.highlights.length];
  const spreadRatio = (item.midRangeInr / Math.max(1, item.lowBudgetInr)).toFixed(1);

  const solutionHeadersList = [
    ["Workstream", `Template Tier (${lowPrice})`, `Custom Tier (${midPrice})`, "Enterprise / Bespoke"],
    ["Module Scope", `Starter Edition (${lowPrice})`, `Growth Build (${midPrice})`, "Multi-Tenant Scope"],
    ["Delivery Area", `Express Setup (${lowPrice})`, `Branded Suite (${midPrice})`, "Custom Engineering"],
    ["Architecture Layer", `Base Build (${lowPrice})`, `Full Stack (${midPrice})`, "Dedicated Cluster"],
  ];

  const uiCells = [
    [`Pre-validated ${item.name} screen flows`, `Custom typography, palette & ${category.shortTitle} branding`, "Design-system Figma handoff & role-scoped views"],
    [`Tested ${category.shortTitle} responsive kit`, `Tailored home/detail cards for ${item.name}`, "Multi-brand white-label UI theming"],
    [`Standard mobile-first ${item.name} UI`, `Branded splash, icon & ${altHighlight}`, "Accessible custom interactive workflows"],
    [`Production starter screens for ${item.name}`, `Custom ${category.shortTitle.toLowerCase()} layout polish`, "Complex multi-role dashboard layouts"],
  ];

  const backendCells = [
    ["1–2 core user flows on shared schema", `Admin panel + ${catHighlight}`, "Microservice permissions & custom audit logs"],
    ["Streamlined single-role workflow", `Extended admin & ${item.note || altHighlight}`, "Branch-level RBAC + isolated worker queues"],
    ["Core CRUD & enquiry routing", `Operational console covering ${catHighlight}`, "High-volume API gateway + SLA telemetry"],
    ["Essential database tables & auth", `Customized workflow for ${item.name} (${spreadRatio}x tier scope)`, "Multi-warehouse / multi-vendor orchestration"],
  ];

  const integrationCells = [
    ["WhatsApp lead routing + SSL setup", "UPI/Razorpay/Stripe checkout, OTP & push alerts", "Custom ERP, webhook & logistics sync"],
    ["Essential email/WhatsApp hooks", `Integrated payments + ${altHighlight}`, "Third-party GST/accounting & BI pipelines"],
    ["Foundational notifications & REST API", "Payment gateway + Maps + analytics telemetry", "Bespoke hardware/POS & partner APIs"],
    ["Core auth & enquiry triggers", `Multi-channel alerts + ${catHighlight}`, "Dedicated AI/LLM metered worker endpoints"],
  ];

  const launchCells = [
    ["Deployable bundle / live domain setup", "API 36 pre-audit + 512px/1024px ASO visuals", "Org Play Console go-live (2–3d*) & <48h* transfer"],
    [`Clean ${rules.playCategory} build package`, "Data Safety check + annotated Play screenshots", "Managed store submission + verified console transfer"],
    ["Signed .aab or production web deployment", `${category.shortTitle} store compliance + metadata pack`, "Full-cycle audit, launch & ownership handover"],
    ["Production build + basic release checks", `2027 adaptive review readiness + ASO kit`, "Dedicated release desk + <48h* Play Console transfer"],
  ];

  const quickFactVariants = [
    [
      { label: `${item.name} Starter`, value: `${lowPrice}*` },
      { label: `${category.shortTitle} Mid Tier`, value: `${midPrice}*` },
      { label: "Build Velocity", value: isExpressEligible ? "2–4d* Express Build" : "Sprint Estimate*" },
      { label: "Play Shelf Track", value: rules.playCategory.split("/")[0].trim() },
    ],
    [
      { label: "Entry Investment", value: `From ${lowPrice}*` },
      { label: "Custom Brand Build", value: `${midPrice}*` },
      { label: "Turnaround Model", value: isExpressEligible ? "Express Prebuilt*" : "Custom Multi-Module*" },
      { label: "Console Strategy", value: "Org Launch 2–3d* + Transfer" },
    ],
    [
      { label: "Template Baseline", value: `${lowPrice}* INR` },
      { label: "Full Admin Edition", value: `${midPrice}* INR` },
      { label: "Target Delivery", value: isExpressEligible ? "Fast-Track Express*" : "Scoped Milestone*" },
      { label: "Audit & Store Ready", value: "API 36 + ASO Included" },
    ],
  ];

  return {
    kind: "solutions",
    slug: item.id,
    path: `/solutions/${item.id}`,
    hubPath: "/solutions",
    hubLabel: "Solutions Catalogue",
    eyebrow: `${category.code} · ${category.shortTitle}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `${item.name} Development & Google Play Launch (${lowPrice} Onwards)`,
    intro: `${category.tagline} Build and deploy a production-ready ${item.name.toLowerCase()} using tested reusable foundations starting at ${lowPrice} (Low Budget) or ${midPrice} (Mid-Range), paired seamlessly with PlayLaunch's App Audit, ASO creatives, and 2–3 day* Play Store launch workflow.`,
    keywords: [
      `${item.name.toLowerCase()} development India`,
      `${item.name.toLowerCase()} cost ${lowPrice}`,
      `build ${item.name.toLowerCase()} for Google Play`,
      category.shortTitle.toLowerCase(),
    ],
    whatsappMessage: `Hi PlayLaunch! I want a quote for ${item.name} (${lowPrice}–${midPrice} scope) and Play Store launch assistance.`,
    quickFacts: quickFactVariants[idx % quickFactVariants.length],
    tableTitle: `Scope Matrix for ${item.name} (${category.shortTitle})`,
    tableHeaders: solutionHeadersList[idx % solutionHeadersList.length],
    tableRows: [
      ["Interface & Branding", ...uiCells[idx % uiCells.length]],
      ["Backend & Roles", ...backendCells[idx % backendCells.length]],
      ["Payments & APIs", ...integrationCells[idx % integrationCells.length]],
      ["Release & Compliance", ...launchCells[idx % launchCells.length]],
    ],
    checklistTitle: `${item.name}: Build & Store Verification Steps`,
    checklist: [
      `${category.shortTitle} highlight: ${catHighlight}`,
      `Store track classification: ${rules.playCategory} — ${rules.policyNote}`,
      `Mandatory technical gate: ${rules.complianceFocus}`,
      item.note
        ? `Solution note for ${item.name}: ${item.note}`
        : `Verify HTTPS Privacy Policy URL, account deletion route, and reviewer demo login for ${item.name}.`,
    ],
    narrativeHeading: [
      `Shipping ${item.name} Faster Than Traditional Agencies`,
      `Production Stack & Rollout Speed for ${item.name}`,
      `Why Reusable ${category.shortTitle} Architecture Saves Weeks`,
      `From ${lowPrice} Prototype to Play Store Release`,
      `Balancing ${lowPrice} Cost Discipline With ${midPrice} Scalability`,
      `End-to-End Delivery for ${item.name} Builds`,
    ][idx % 6],
    narrativeParagraphs: [
      [
        `Most custom agencies spend 4–8 weeks rebuilding authentication, billing webhooks, and database tables for ${indefiniteArticle(item.name)} ${item.name.toLowerCase()}. PlayLaunch starts with hardened reusable modules across ${category.title}, incorporating ${catHighlight.toLowerCase()} so founders preview real flows quickly and ship scoped editions cleanly when brand assets are ready.`,
        `Traditional freelance quotes stretch ${item.name.toLowerCase()} builds into slow multi-month retainers. By standardizing core ${category.shortTitle.toLowerCase()} screens, database indexes, and admin controls while keeping visual branding flexible (${midPrice} Mid-Range), PlayLaunch preserves transparent pricing without sacrificing clean architecture.`,
        `Speed comes from modular discipline rather than cutting corners: each ${item.name.toLowerCase()} deployment pairs ${altHighlight.toLowerCase()} with tested API serialization so you can scale traffic under ${rules.playCategory} cleanly.`,
        `Whether validating an early concept at ${lowPrice} or commissioning a customized ${midPrice} release for ${item.name.toLowerCase()}, teams gain tested UI flows, predictable revision rounds, and structured source/store handover documentation.`,
        `Inside our ${category.title} track, ${item.name.toLowerCase()} projects share battle-tested state management and validation schemas while customizing surface branding, business logic, and payment rails around ${catHighlight.toLowerCase()}.`,
        `Instead of debugging boilerplate CRUD screens from scratch, teams launching ${indefiniteArticle(item.name)} ${item.name.toLowerCase()} start from ${lowPrice} modular foundations—unlocking rapid staging previews and clean upgrade headroom to ${midPrice} custom controls.`,
      ][idx % 6],
      [
        `When pairing your ${item.name.toLowerCase()} with an Android release, avoiding policy friction matters just as much as UI polish. Our pre-submission check trims excess manifest permissions, verifies Data Safety SDK declarations, and publishes via established Organization Play Console standing before ownership transfers to your account in under 48 hours*.`,
        `Google Play review teams scrutinize ${rules.playCategory} builds closely for broken guest flows, unverified payment rails, and API 36 targeting gaps. Combining ${item.name.toLowerCase()} delivery with PlayLaunch's Day 0 App Audit and Day 1 ASO graphic kit keeps launch timelines tightly controlled (2–3 days* live target).`,
        `After staging approval, PlayLaunch handles Play App Signing verification, 512px/1024px ASO assets plus foldable previews, and Data Safety accuracy so your ${item.name.toLowerCase()} launches smoothly via our Organization Console before full Play Console handover.`,
        `Before touching production release tracks, we verify reviewer demo credentials, live privacy links, and targetSdk 36 compatibility for ${item.name.toLowerCase()}. That combined engineering + store workflow replaces fragmented freelancers with one accountable WhatsApp desk.`,
        `Notice also what ${category.disclaimer || "Play Console rules"} require for production apps: separating physical orders from digital entitlements, locking upload keystores cleanly, and documenting account deletion upfront so review passes without multi-week churn.`,
        `If your personal Play Console account is newly registered and blocked by 12-tester 14-day closed testing rules, publishing through PlayLaunch's established Organization Console keeps your ${item.name.toLowerCase()} go-live schedule intact while your destination console completes verification.`,
      ][idx % 6],
    ],
    faqs: [
      [
        {
          question: `What separates the ${lowPrice} Low Budget tier from the ${midPrice} Mid-Range ${item.name}?`,
          answer: `At ${lowPrice}, ${item.name} uses our pre-validated layout and core workflows (1 revision round, 7-day support). Stepping up to ${midPrice} adds custom UI branding, ${catHighlight.toLowerCase()}, extended admin capabilities, 2 revision rounds, and 30-day support.`,
        },
        {
          question: `How quickly can ${item.name} go live on Google Play Store?`,
          answer: `Once staging is approved and Day 0 compliance + Day 1 ASO graphics are finalized, compliant builds target live Play Store publication in 2–3 days* via Organization Console followed by <48h* ownership transfer (*subject to app readiness and Google review queues).`,
        },
      ],
      [
        {
          question: `Are third-party costs (Play Console $25 fee, hosting, APIs) included inside ${lowPrice}?`,
          answer: `No—Google's one-time $25 developer registration fee, custom domain/VPS hosting, paid third-party plugins, and consumption-based AI or SMS/OTP credits remain separate so there are zero hidden markups.`,
        },
        {
          question: `Do I retain ownership of my ${item.name} listing and codebase?`,
          answer: `Yes. You own your domain, source deliverables per agreed tier, and once your receiving Play Console is verified, PlayLaunch transfers complete app ownership (package ID, ratings, downloads) officially to you in under 48 hours*.`,
        },
      ],
    ][idx % 2],
    relatedLinks: [
      { label: `${category.title} Category Pricing`, href: `/services/${category.slug}`, tag: "Category Hub" },
      { label: "2027 Google Play Publishing Guide", href: "/blog/publish-app-on-google-play-2027-guide", tag: "2027 Guide" },
      { label: "Pre-Submission App Audit", href: "/app-audit", tag: "Audit" },
      ...siblings,
    ],
  };
}

function buildFixDiagnosticSnippet(fix: (typeof FIX_RECORDS)[number]): {
  label: string;
  snippet: string;
} {
  const flag = fix.codeOrManifestFlag.toLowerCase();
  if (/permission|android\.|uses-sdk|uses-feature|cleartext|exported|foreground|location|sms|call_log|storage|alarm|query_all/.test(flag)) {
    return {
      label: `Inspect Merged Manifest & Apply Fix for ${fix.codeOrManifestFlag}`,
      snippet: `# 1. Inspect the merged AndroidManifest inside your release .aab\nbundletool dump manifest --bundle=app-release.aab | findstr /I "${fix.codeOrManifestFlag.replace(/"/g, "")}"\n\n# 2. Required engineering fix:\n${fix.fixSnippet}`,
    };
  }
  if (/api |16 kb|64-bit|arm64|keystore|signing|versioncode|package|applicationid|agp|ndk|il2cpp|billing/.test(flag)) {
    return {
      label: `Verify Release Bundle & Gradle Configuration (${fix.codeOrManifestFlag})`,
      snippet: `# 1. Validate bundle ABI / SDK alignment locally before Play upload\n./gradlew clean bundleRelease --info\nbundletool validate --bundle=app/build/outputs/bundle/release/app-release.aab\n\n# 2. Required build change:\n${fix.fixSnippet}`,
    };
  }
  return {
    label: `Play Console Audit & Remediation Blueprint (${fix.consolePath})`,
    snippet: `Play Console Path : ${fix.consolePath}\nBlocking Trigger  : ${fix.codeOrManifestFlag}\nVerified Fix Plan : ${fix.fixSnippet}`,
  };
}

function buildFixRecord(fix: (typeof FIX_RECORDS)[number], idx: number): ProgrammaticPageData {
  const title = fitTitle(`Fix: ${fix.title} | Play Console`);
  const desc = fitDesc(
    `Resolve ${fix.title} under Google Play ${fix.policyArea}. Inspect ${fix.codeOrManifestFlag} inside ${fix.consolePath} and deploy compliant updates.`
  );
  const h = slugHash(fix.slug);

  const siblings = [1, 2, 3].map((o) => {
    const s = FIX_RECORDS[(idx + o * 5) % FIX_RECORDS.length];
    return { label: s.title, href: `/play-store-fixes/${s.slug}`, tag: s.policyArea };
  });

  const eyebrows = [
    `Policy Audit · ${fix.policyArea}`,
    `Play Console Fix · ${fix.policyArea}`,
    `Rejection Runbook · ${fix.codeOrManifestFlag}`,
    `Compliance Engineering · ${fix.policyArea}`,
  ];

  const intros = [
    `${fix.trigger} Below is the exact Play Console screen (${fix.consolePath}), build diagnostic command, and step-by-step engineering remediation to clear ${fix.title} without hurting account standing.`,
    `Google Play automated scanners and policy reviewers flag ${fix.title} whenever ${fix.codeOrManifestFlag} fails parity checks inside ${fix.consolePath}. ${fix.trigger}`,
    `Encountering ${fix.title} under ${fix.policyArea} stalls releases if you only bump versionCode without correcting ${fix.codeOrManifestFlag}. ${fix.trigger} Use the audited checklist below to resolve it cleanly on the next upload.`,
    `${fix.metaAngle} Typically caused when ${fix.trigger.charAt(0).toLowerCase()}${fix.trigger.slice(1)} Inspect ${fix.consolePath} alongside your merged release bundle using the exact fix sequence below.`,
  ];

  const quickFactsVariants = [
    [
      { label: "Policy Domain", value: fix.policyArea },
      { label: "Play Console Screen", value: fix.consolePath },
      { label: "Technical Trigger", value: fix.codeOrManifestFlag },
      { label: "Day 0 Audit Action", value: "Bundle + Declaration Check" },
    ],
    [
      { label: "Rejection Area", value: fix.policyArea },
      { label: "Audit Path", value: fix.consolePath },
      { label: "Flagged Signal", value: fix.codeOrManifestFlag },
      { label: "Turnaround Target", value: "Day 0 Fix -> 2–3d* Live" },
    ],
    [
      { label: "Compliance Scope", value: fix.policyArea },
      { label: "Dashboard Target", value: fix.consolePath },
      { label: "Artifact Under Review", value: fix.codeOrManifestFlag },
      { label: "Post-Launch Path", value: "<48h* Ownership Transfer" },
    ],
  ];

  const tableHeaderSets = [
    ["Inspection Layer", "Blocking Signal", "Compliant Remediation"],
    ["Audit Gate", "Reviewer / Scanner Flag", "Engineering & Console Fix"],
    ["Diagnostic Step", "Root Policy Conflict", "Verified Release Resolution"],
    ["Verification Axis", "Rejected Build Behavior", "Approved Play Store State"],
  ];

  const consoleNeedsDataSafetyWalkthrough =
    /data safety|privacy|deletion|ads|admob|login|access|financial|loan|health|families|permission|location|foreground|storage|sms/i.test(
      `${fix.policyArea} ${fix.consolePath} ${fix.codeOrManifestFlag}`
    );

  const walkthroughLink = consoleNeedsDataSafetyWalkthrough
    ? {
        label: "Visual Walkthrough: App Content & Data Safety Forms",
        href: "/guides/google-play-app-content-data-safety-walkthrough",
        tag: "Visual Guide",
      }
    : {
        label: "Visual Walkthrough: Closed Testing to Production Access",
        href: "/guides/google-play-closed-testing-to-production-walkthrough",
        tag: "Visual Guide",
      };

  const narrativeParagraphs = [
    [
      `When Google Play issues a warning or rejection citing ${fix.title}, the violation rarely comes from application business logic alone. Under ${fix.policyArea}, automated Play Protect checks inspect the merged manifest of every active release track while human reviewers verify runtime screens against your declarations inside ${fix.consolePath}.`,
      `Even if your source XML or app screens look clean locally, transitive Gradle libraries frequently inject ${fix.codeOrManifestFlag}, SDK telemetry endpoints, or stale declared permissions into the compiled bundle. If an older closed-test, internal-test, or paused open-test track still hosts a non-compliant build, reviewers can re-flag the entire package during resubmission.`,
      `${fix.metaAngle} During PlayLaunch's Day 0 Pre-Submission Audit, engineers run bundletool inspection against your release .aab, apply the verified fix ("${fix.fixSnippet}"), produce compliant ASO graphics on Day 1, and publish cleanly from our established Organization Play Console in 2–3 days* with full ownership transfer in under 48 hours*.`,
    ],
    [
      `Re-uploading an identical build with an incremented versionCode after hitting ${fix.title} increases the risk of escalating account enforcement under ${fix.policyArea}. Play Console expects verifiable technical alignment between what ships inside ${fix.codeOrManifestFlag} and every questionnaire submitted at ${fix.consolePath}.`,
      `Start by reproducing the exact review trigger identified in your rejection notice: ${fix.trigger} Next, strip unused SDK manifest entries via tools:node="remove" or adopt OS-scoped Jetpack alternatives, update your demo credentials or Privacy Policy disclosures cleanly, and supersede old test tracks cleanly.`,
      `Need fast, compliant launch execution without multi-week trial and error? Book a <30-minute call on WhatsApp (+91 87896 01387): we audit ${fix.codeOrManifestFlag} upfront on Day 0, fix policy mismatches before Google review, publish live via our Organization Console in 2–3 days*, and transfer ownership to your Console in <48 hours*.`,
    ],
    [
      `Developers tackling ${fix.title} often discover a hidden mismatch between third-party plugins (Flutter pub, React Native NPM, Capacitor, or Unity packages) and what Google Play reviewers actually experience in ${fix.consolePath}. Resolving ${fix.codeOrManifestFlag} permanently requires auditing both code artifacts and Play Console Store Listing / App Content disclosures together.`,
      `Specifically for ${fix.policyArea}, focus on the primary remediation target: ${fix.fixSnippet} Once applied locally, inspect the generated Android App Bundle explorer warnings and Pre-Launch Report device screenshots before triggering Play Console review again.`,
      `${fix.metaAngle} Whether you need a single pre-launch compliance audit or done-for-you 2–3 day* publishing + <48-hour* ownership transfer on Google Play, PlayLaunch verifies ${fix.codeOrManifestFlag} end-to-end before a single bundle hits Google's review queue.`,
    ],
  ][h % 3];

  const faqs = [
    {
      question: `Why does ${fix.title} return even after changing my app code?`,
      answer: `Two common culprits cause repeat rejections around ${fix.codeOrManifestFlag}: (1) a transitive third-party dependency re-merges the attribute at build time unless removed via tools:node="remove" or SDK swap, or (2) an older internal/closed/open testing track still holds a stale .aab carrying the flagged configuration.`,
    },
    {
      question: `Where inside Play Console do I update disclosures for ${fix.title}?`,
      answer: `Navigate directly to ${fix.consolePath} and verify your declaration text, prominent disclosure video links (if required), and active test track bundles match what your compiled .aab actually runs.`,
    },
    {
      question: `Does publishing through PlayLaunch's Organization Console skip ${fix.policyArea} checks?`,
      answer: `No. Google Play enforces ${fix.policyArea} and build checks identically across Personal and Organization Play Console accounts. PlayLaunch resolves ${fix.title} upfront during our Day 0 Pre-Submission App Audit so your build passes cleanly without shortcuts or policy violations.`,
    },
    {
      question: `How fast can PlayLaunch audit ${fix.codeOrManifestFlag} and get my app live?`,
      answer: `We inspect your bundle and Play Console declarations on Day 0 during/right after a <30-minute WhatsApp onboarding call, prepare ASO graphics on Day 1, publish live in 2–3 days* (depending on app readiness and Google review), and complete full Play Console ownership transfer in under 48 hours*.`,
    },
  ];

  return {
    kind: "play-store-fixes",
    slug: fix.slug,
    path: `/play-store-fixes/${fix.slug}`,
    hubPath: "/play-store-fixes",
    hubLabel: "Play Store Error & Rejection Fixes",
    eyebrow: eyebrows[h % eyebrows.length],
    seoTitle: title,
    seoDescription: desc,
    h1: `How to Fix ${fix.title} on Google Play`,
    intro: intros[h % intros.length],
    keywords: [
      fix.title.toLowerCase(),
      fix.codeOrManifestFlag.toLowerCase(),
      `fix google play ${fix.policyArea.toLowerCase()}`,
      "play store app audit",
      "google play rejection fix",
    ],
    whatsappMessage: `Hi PlayLaunch! My app hit "${fix.title}". Can we audit and resolve this on a 30-min WhatsApp call?`,
    quickFacts: quickFactsVariants[h % quickFactsVariants.length],
    tableTitle: `Root-Cause Diagnostic: ${fix.title}`,
    tableHeaders: tableHeaderSets[h % tableHeaderSets.length],
    tableRows: [
      ["Trigger Condition", fix.trigger, fix.fixSnippet],
      ["Merged Build Artifact", `Inspect ${fix.codeOrManifestFlag} in compiled .aab`, fix.auditChecks[0]],
      ["Play Console Section", fix.consolePath, fix.auditChecks[1] ?? "Align Console disclosures verbatim with live app screens"],
      ["Stale Track Cleanup", "Active closed/internal tracks still serving legacy .aab", "Promote cleaned release bundle & supersede flagged test tracks cleanly"],
      ["Pre-Submission Prevention", fix.metaAngle, fix.preventionSteps[0]],
    ],
    codeBlock: buildFixDiagnosticSnippet(fix),
    checklistTitle: `Engineering & Console Verification for ${fix.title}`,
    checklist: [...fix.auditChecks, ...fix.preventionSteps.slice(0, 2)],
    narrativeHeading: `Preventing Repeat Rejections Around ${fix.policyArea}`,
    narrativeParagraphs,
    faqs,
    relatedLinks: [
      { label: "Primary Compliance Guide", href: fix.relatedGuide, tag: "Deep Guide" },
      walkthroughLink,
      { label: "Step-by-Step Play Store Publishing Blueprint", href: "/guides/publish-app-in-playstore", tag: "Core Guide" },
      { label: "Day 0 Pre-Launch App Audit Service", href: "/app-audit", tag: "Service" },
      ...siblings,
    ],
  };
}

function buildFrameworkRecord(fw: FrameworkRecord, idx: number): ProgrammaticPageData {
  const title = fitTitle(`Publish ${fw.name} App on Google Play | 2026`);
  const desc = fitDesc(
    `Deploy your ${fw.name} (${fw.language}) app bundle cleanly: build with '${fw.buildCommand}', satisfy API 36 rules, and launch live in 2-3 days*.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const s = FRAMEWORK_RECORDS[(idx + o) % FRAMEWORK_RECORDS.length];
    return { label: `Deploy ${s.name} to Google Play`, href: `/deploy/${s.slug}`, tag: s.ecosystem };
  });

  const fwAppNoun = withAppNoun(fw.name);
  const fwArticle = indefiniteArticle(fwAppNoun);
  const fwNameArticle = indefiniteArticle(fw.name);
  const hasCorePlaybooks = CORE_FRAMEWORK_SLUGS.has(fw.slug);

  return {
    kind: "deploy",
    slug: fw.slug,
    path: `/deploy/${fw.slug}`,
    hubPath: "/deploy",
    hubLabel: "Framework Deployment Guides",
    eyebrow: `${fw.ecosystem} · ${fw.language}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `How to Deploy & Publish ${fwArticle} ${fwAppNoun} on Google Play`,
    intro: `Shipping ${fwNameArticle} ${fw.name} (${fw.language}) project onto Google Play requires building a signed release Android App Bundle (.aab), matching Android 16 (API 36) compliance rules, and avoiding stack-specific permission leaks.`,
    keywords: [
      `publish ${fw.name.toLowerCase()} app google play`,
      `${fw.name.toLowerCase()} play store deployment`,
      `${fw.name.toLowerCase()} target api 36 aab`,
      "android app launch service",
    ],
    whatsappMessage: `Hi PlayLaunch! I built an app with ${fw.name} and want to audit and publish it on Google Play.`,
    quickFacts: [
      { label: "Stack Ecosystem", value: fw.ecosystem },
      { label: "Primary Tooling", value: fw.language },
      { label: "Artifact Output", value: fw.outputPath },
      { label: "Org Launch Window", value: "2–3 Days* + <48h* Transfer" },
    ],
    tableTitle: `${fw.name} Release & Play Console Matrix`,
    tableHeaders: ["Release Stage", "Stack Requirement", "Common Pitfall to Audit"],
    tableRows: [
      ["Release Build Command", fw.buildCommand, "Shipping unminified debug bundles or missing release ABI targets"],
      ["Keystore Signing", fw.signingHint, "Losing offline upload keys before enrolling Play App Signing"],
      ["API 36 Compatibility", fw.api36Notes, fw.commonRejections[0]],
    ],
    codeBlock: {
      label: `${fw.name} Production Release Build Command`,
      snippet: fw.buildCommand,
    },
    checklistTitle: `Common ${fw.name} Rejections & Pre-Flight Fixes`,
    checklist: [...fw.commonRejections, ...fw.checklist],
    narrativeHeading: [
      `Getting Your ${fw.name} Build Past Closed Testing & Review Fast`,
      `Release Readiness & Compliance for ${fw.name} Developers`,
      `Avoiding ${fw.ecosystem} Rejections Before Uploading to Play Console`,
    ][idx % 3],
    narrativeParagraphs: [
      [
        `${fw.name} developers frequently finish core features smoothly only to get stalled inside Google Play by SDK telemetry mismatches inside Data Safety, edge-to-edge UI overlap under API 36, or 14-day personal closed-testing bottlenecks.`,
        `Across ${fw.ecosystem} submissions audited by PlayLaunch, typical failures stem from unconfigured upload keys (${fw.signingHint}) or bundled third-party dependencies requesting permissions absent from user-facing flows in ${fw.outputPath}.`,
        `Shipping ${fwNameArticle} ${fw.name} production build requires verifying both binary compliance (${fw.api36Notes}) and store listing accuracy so Play Protect and human reviewers approve the first release track cleanly.`,
      ][idx % 3],
      [
        `With PlayLaunch, you hand over your ${fw.name} release \`.aab\` (or repo access) after a <30-min WhatsApp call. We run Day 0 technical compliance auditing, design store ASO icons/banners/screenshots on Day 1, publish live from our established Organization Play Console targeting 2–3 days* (Google review can take up to 7+ days), and transfer ownership typically in under 48 hours* once Google processes it.`,
        `Instead of spending weeks debugging ${fw.commonRejections[0]} alone, our engineers inspect your ${fw.language} manifest and build Gradle settings upfront, pair the bundle with custom store creatives, and guide complete Play Console ownership handover once live.`,
        `PlayLaunch bridges the final mile between \`${fw.buildCommand}\` and an approved public listing: full policy screening, ASO conversion assets, verified Organization Console publishing (2–3 days* target), and <48-hour official app transfer to your account.`,
      ][idx % 3],
    ],
    faqs: [
      {
        question: `Does Google Play accept ${fw.name} builds cleanly?`,
        answer: `Yes—provided the final signed `.concat(
          "`.aab` targets Android 16 (API 36), clears Minimum Functionality and crash checks, and discloses any bundled framework SDKs inside Data Safety."
        ),
      },
      {
        question: `Can PlayLaunch publish my ${fw.name} app without 14-day personal closed testing?`,
        answer: `Under official Play Console rules, verified organization developer consoles follow corporate verification rather than new personal accounts' 12-tester closed-test rule. PlayLaunch launches compliant ${fw.name} apps through our established Organization Console in 2–3 days* and transfers ownership cleanly afterward.`,
      },
    ],
    relatedLinks: [
      ...(fw.slug === "lovable-pwa-to-play"
        ? [{ label: "Lovable App Testing & Play Launch Guide", href: "/blog/lovable-app-testing", tag: "Lovable QA" }]
        : fw.slug === "shopify-store-to-android"
          ? [{ label: "Shopify to Android App Integration Guide", href: "/blog/shopify-to-android-app", tag: "Shopify App" }]
          : []),
      hasCorePlaybooks
        ? { label: `${fw.name} API 36 Playbook`, href: `/playbooks/${fw.slug}-target-api-36`, tag: "Deep Playbook" }
        : { label: "Fix Target API 36 Blocks", href: "/play-store-fixes/target-api-36-upgrade-blocked", tag: "API 36 Fix" },
      hasCorePlaybooks
        ? { label: `${fw.name} Data Safety Guide`, href: `/playbooks/${fw.slug}-data-safety-sdk-audit`, tag: "Data Safety" }
        : { label: "Data Safety Audit Fix", href: "/play-store-fixes/data-safety-form-mismatch", tag: "Policy Fix" },
      ...siblings,
    ],
  };
}

function buildLocationRecord(loc: LaunchLocationRecord, idx: number): ProgrammaticPageData {
  const shortName = loc.name.split("(")[0].trim();
  const title = fitTitle(`Publish Android App in ${shortName} | PlayLaunch`);
  const desc = fitDesc(
    `Google Play launch desk in ${shortName} (${loc.currency}): fix $25 card issues, skip 14d blocks via org console, go live 2-3d* & transfer.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const s = LAUNCH_LOCATIONS[(idx + o) % LAUNCH_LOCATIONS.length];
    return { label: `${s.name.split("(")[0].trim()} Launch Desk`, href: `/launch-desk/${s.slug}`, tag: s.currency };
  });

  const lh = slugHash(loc.slug);
  const introVariants = [
    `Launching an Android product from ${loc.name} brings specific operational hurdles around ${loc.currency} billing setup, Google Payments $25 registration acceptance, and ${loc.dunsAuthority} corporate checks before Google Play approval.`,
    `Developers and agencies in ${loc.name} often hit launch delays outside engineering—ranging from ${loc.paymentRailNote.split(".")[0]} to multi-week ${loc.dunsAuthority} verification and closed-testing queues.`,
    `PlayLaunch supports software teams across ${loc.name} (${loc.countryGroup}) with pre-submission compliance audits, studio ASO graphics, target 2–3 day* publishing through an established Organization Console, and post-review ownership transfer.`,
  ];

  const locationHeaders = [
    ["Launch Dimension", `${shortName} Context`, "PlayLaunch Workflow"],
    ["Release Gate", `${loc.countryGroup} Requirement`, "Managed Safeguard"],
    ["Operational Check", `${shortName} (${loc.currency}) Setup`, "Audit & Handover Path"],
  ];

  const quickFactsVariants = [
    [
      { label: "Billing Currency", value: loc.currency },
      { label: "Corporate Registry", value: loc.dunsAuthority.split(" ")[0] },
      { label: "Session Window", value: loc.timezoneOffsetNote.split("—")[0].trim() },
      { label: "Release + Transfer", value: "2–3d* Live / <48h* Review*" },
    ],
    [
      { label: "Local Market", value: shortName },
      { label: "D-U-N-S Entity Path", value: loc.dunsAuthority.split("(")[0].trim().slice(0, 24) },
      { label: "Kickoff Call", value: "Under 30 Mins (WhatsApp)" },
      { label: "Transfer Scope", value: "100% Package + Users" },
    ],
  ];

  return {
    kind: "launch-desk",
    slug: loc.slug,
    path: `/launch-desk/${loc.slug}`,
    hubPath: "/launch-desk",
    hubLabel: "Global Country & City Launch Desks",
    eyebrow: `${loc.countryGroup} · ${loc.currency}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `Publish Your App on Google Play from ${loc.name}`,
    intro: introVariants[lh % introVariants.length],
    keywords: [
      `publish app on google play ${shortName.toLowerCase()}`,
      `google play developer account ${shortName.toLowerCase()}`,
      `play store publishing service ${shortName.toLowerCase()}`,
      `app ownership transfer ${shortName.toLowerCase()}`,
    ],
    whatsappMessage: `Hi PlayLaunch! I am launching an app from ${shortName} and want a quick 30-min call.`,
    quickFacts: quickFactsVariants[lh % quickFactsVariants.length],
    tableTitle: `Play Console Ecosystem Reality in ${shortName}`,
    tableHeaders: locationHeaders[lh % locationHeaders.length],
    tableRows: [
      ["Google Payments ($25 Fee)", loc.paymentRailNote, "Audit compatibility upfront or launch first via PlayLaunch Org Console"],
      ["Organization D-U-N-S Setup", loc.dunsAuthority, "Target 2–3 days* live on our established console without waiting 30+ days for D-U-N-S"],
      ["Merchant & Payout Rails", loc.merchantNote, "Separate external physical-goods payments from Play Billing digital unlocks cleanly"],
      ["Regional Compliance Audit", loc.complianceFocus, "Day 0 AAB + permission + Data Safety review eliminates preventable policy holds"],
    ],
    checklistTitle: `${shortName} Developer Play Store Readiness Checklist`,
    checklist: [
      `Payment verification readiness in ${shortName}: ${loc.paymentRailNote}`,
      `Regional policy watchout: ${loc.complianceFocus}`,
      `Entity alignment for transfer: verify details match ${loc.dunsAuthority}`,
      `Kickoff logistics (${loc.countryGroup}): ${loc.timezoneOffsetNote}`,
      "Prepare active HTTPS Privacy Policy, in-app account deletion flow, targetSdk 36 compliance, and live reviewer test credentials.",
    ],
    narrativeHeading: [
      `Fast-Tracking ${shortName} Startups, Freelancers & Studios`,
      `Shipping Compliant Android Releases from ${shortName} Without Console Bottlenecks`,
      `How ${shortName} Developers Avoid 14-Day Closed Testing & Card Declines`,
    ][lh % 3],
    narrativeParagraphs: [
      [
        `Founders building in ${loc.name} regularly encounter non-coding bottlenecks before their first Play Store install: international card declines during the one-time $25 signup, lengthy ${loc.dunsAuthority} corporate cross-checks, and personal console locks requiring 12 testers opted in for 14 days.`,
        `Across ${shortName} (${loc.countryGroup}), engineering teams frequently finish clean Android App Bundles on schedule only to get stalled by ${loc.complianceFocus} or inconsistent ${loc.paymentRailNote} setup rules during Play Console review.`,
        `With mobile growth accelerating across ${loc.name}, losing three to four weeks in closed-testing churn or rejected Data Safety questionnaires delays user acquisition and client handoffs unnecessarily.`,
      ][lh % 3],
      [
        `On the store presentation side, weak screenshots and unaligned metadata depress browse-to-install conversion across competitive ${loc.currency} app categories. PlayLaunch runs a thorough Day 0 technical audit covering merged permissions, Data Safety accuracy, crash/ANR stability, and ${loc.merchantNote}.`,
        `PlayLaunch eliminates guesswork through a four-stage sprint: audit your binary on Day 0, produce a custom 512px icon, 1024×500 banner, screenshot set, and keyword copy on Day 1, and target live publishing via our established Organization Console in 2–3 days* (Google review can take up to 7+ days).`,
        `Rather than relying on risky third-party tester farms or rushed template uploads, our engineering team prepares reviewer demo notes, optimizes local Play Store ASO copy for ${shortName} users, and monitors store review through publication.`,
      ][(lh + 1) % 3],
      `Once your app is live and your destination Play Console account in ${shortName} completes Google identity verification, we coordinate official Play Console App Transfer (support.google.com/googleplay/android-developer/answer/6230247). Package name, install base, ratings, reviews, and signing continuity move to your console—typically within 48 hours* once Google processes the transfer.`,
    ],
    faqs: [
      {
        question: `Can developers in ${shortName} receive full ownership of the live Play Store app later?`,
        answer: `Yes. As long as your destination Play Console account in ${shortName} completes Google's standard verification and transfer prerequisites (answer/6230247), PlayLaunch transfers package ID, ratings, and installs—typically within 48 hours* once Google processes the request.`,
      },
      {
        question: `How does ${loc.dunsAuthority} affect ${shortName} startups launching on Google Play?`,
        answer: `Dun & Bradstreet syncing for ${shortName} entities can take weeks and delay Organization verification. Launching through PlayLaunch's established Organization Console first avoids the 14-day personal 12-tester wait, targeting 2–3 days* after audit while your console verifies.`,
      },
      {
        question: `What payment methods and starting rates apply for ${shortName} founders?`,
        answer: `Message +91 87896 01387 on WhatsApp for transparent USD or INR quotes tailored to ${shortName} startups and agencies—plus optional ready-to-launch websites from ₹999 and Android app builds from ₹4,999 (typically 2–4 days* express delivery).`,
      },
    ],
    relatedLinks: [
      { label: "Compare: Testers Community vs PlayLaunch", href: "/compare/testerscommunity-vs-playlaunch", tag: "Compare" },
      { label: "Official Play Console Ownership Transfer", href: "/app-ownership-transfer", tag: "Transfer" },
      { label: "Google Play Review Time Expectations", href: "/blog/how-long-does-google-play-review-take", tag: "Review Time" },
      ...siblings,
    ],
  };
}

function buildIndustryRecord(ind: IndustryAsoRecord, idx: number): ProgrammaticPageData {
  const title = fitTitle(`ASO & Launch Guide for ${ind.name}`);
  const desc = fitDesc(
    `Play Store ASO checklist & launch guide for ${ind.name} (${ind.playCategory}): high-converting screenshots, permissions & keyword formulas.`
  );
  const h = slugHash(ind.slug);

  const siblings = [1, 2, 3].map((o) => {
    const s = INDUSTRY_RECORDS[(idx + o * 3) % INDUSTRY_RECORDS.length];
    return { label: `ASO for ${s.name}`, href: `/aso-for/${s.slug}`, tag: s.playCategory };
  });

  const eyebrows = [
    `Play Store Category · ${ind.playCategory}`,
    `ASO & Compliance Kit · ${ind.playCategory}`,
    `Category Conversion Blueprint · ${ind.name}`,
  ];

  const intros = [
    `Ranking ${ind.name} apps inside Google Play's "${ind.playCategory}" shelf demands crisp metadata ("${ind.titleFormula}") without keyword-stuffing penalties, high-trust 1080p screenshots, and clean declarations for ${ind.sensitiveFlags[0]}.`,
    `Winning installs for ${ind.name} means passing ${ind.playCategory} review scrutiny while turning search impressions around "${ind.asoKeywords[0]}" into taps. Use the verified listing template, 5-frame screenshot storyboard, and policy watchout below.`,
    `Users comparing ${ind.name} apps on Google Play make tap decisions in under three seconds by scanning your 512px icon, "${ind.screenshotStoryboards[0]}" lead graphic, and 80-character hook ("${ind.shortDescTemplate}").`,
  ];

  const tableHeaderSets = [
    ["Listing Element", "Recommended Pattern / Rule", "Review Compliance Standard"],
    ["Storefront Component", `${ind.name} Spec`, "Play Store Policy & ASO Rule"],
    ["Creative / Metadata Field", "Conversion Blueprint", "Reviewer Verification Note"],
  ];

  const quickFactsVariants = [
    [
      { label: "Play Console Category", value: ind.playCategory },
      { label: "Primary Review Watch", value: ind.sensitiveFlags[0] ?? "Data Safety Parity" },
      { label: "Lead Target Keyword", value: ind.asoKeywords[0] ?? ind.playCategory },
      { label: "Creative Turnaround", value: "Day 1 Full ASO Kit" },
    ],
    [
      { label: "Storefront Shelf", value: ind.playCategory },
      { label: "Metadata Cap", value: "30c Title / 80c Short Desc" },
      { label: "Compliance Gate", value: ind.sensitiveFlags[0] ?? "Policy Check" },
      { label: "Launch + Transfer", value: "2–3d* Live / <48h* Transfer" },
    ],
  ];

  const narrativeParagraphs = [
    [
      `Launching a ${ind.name} product in Google Play's "${ind.playCategory}" shelf with raw, unannotated device captures or vague copy wastes valuable high-intent impressions. Searches like "${ind.asoKeywords.slice(0, 2).join('" and "')}" trigger direct store-card comparisons where viewers read your 512×512 icon, first two screenshots ("${ind.screenshotStoryboards.slice(0, 2).join('" + "')}"), and 80-character short description simultaneously.`,
      `On the review side, ${ind.name} builds face targeted scrutiny around ${ind.sensitiveFlags.join(" and ")}. Google Play reviewers cross-check runtime permissions, Data Safety disclosures, and checkout/verification behavior closely: ${ind.policyWatchout}`,
      `PlayLaunch pairs visual creative conversion design directly with compliance engineering. On Day 0 we audit ${ind.sensitiveFlags[0]}, target API 36 builds, and demo credentials; on Day 1 we design your icon, 1024×500 feature banner, and annotated screenshot storyboard; and within 2–3 days* we publish via our Organization Console followed by <48-hour* ownership transfer to yours.`,
    ],
    [
      `Most new Android teams targeting "${ind.asoKeywords[0]}" either stuff prohibited superlatives ("Best", "#1", "Official") into their 30-character Play Store title or leave their short description too generic to win taps. Following "${ind.titleFormula}" keeps your title readable while locking your primary vertical keyword upfront cleanly.`,
      `Before pushing ${ind.name} live, verify every declared workflow across your ${ind.playCategory} listing and release .aab together. Remember the golden rule for this category: ${ind.policyWatchout}`,
      `Whether you need only a conversion-ready ASO kit and policy pre-audit or end-to-end launch execution in 2–3 days* + full Play Console ownership transfer under 48 hours*, message +91 87896 01387 on WhatsApp for a quick <30-minute scope call.`,
    ],
  ][h % 2];

  return {
    kind: "aso-for",
    slug: ind.slug,
    path: `/aso-for/${ind.slug}`,
    hubPath: "/aso-for",
    hubLabel: "Industry ASO Blueprints",
    eyebrow: eyebrows[h % eyebrows.length],
    seoTitle: title,
    seoDescription: desc,
    h1: `Google Play ASO & Launch Blueprint for ${ind.name}`,
    intro: intros[h % intros.length],
    keywords: [
      `ASO for ${ind.name.toLowerCase()}`,
      ...ind.asoKeywords,
      `${ind.playCategory.toLowerCase()} play store listing optimization`,
      "play store aso services",
    ],
    whatsappMessage: `Hi PlayLaunch! I want ASO assets and Play Store publishing for my ${ind.name} app.`,
    quickFacts: quickFactsVariants[h % quickFactsVariants.length],
    tableTitle: `Conversion Architecture for ${ind.name}`,
    tableHeaders: tableHeaderSets[h % tableHeaderSets.length],
    tableRows: [
      ["App Title (30c)", ind.titleFormula, "Zero unattributed claims ('#1', 'Best') or competitor trademark misuse"],
      ["Short Description (80c)", ind.shortDescTemplate, `Pairs core user benefit with "${ind.asoKeywords[0]}" search intent`],
      ["Sensitive Declarations", ind.sensitiveFlags.join(" · "), ind.policyWatchout],
      ["Visual First Fold (Frames 1–2)", `${ind.screenshotStoryboards[0]} · ${ind.screenshotStoryboards[1]}`, "High-contrast 1080×1920 annotated frames readable at thumbnail scale"],
      ["Target Search Keywords", ind.asoKeywords.join(", "), "Natural semantic integration inside 1,500–2,500 character structured description"],
    ],
    checklistTitle: `5-Frame Screenshot Storyboard & Policy Check for ${ind.name}`,
    checklist: [...ind.screenshotStoryboards, ind.policyWatchout],
    narrativeHeading: `Converting ${ind.playCategory} Search Traffic Into High-Retention Installs`,
    narrativeParagraphs,
    faqs: [
      {
        question: `What special Play Console policy risk affects ${ind.name} most often?`,
        answer: `${ind.policyWatchout} Always verify ${ind.sensitiveFlags.join(" and ")} inside your release bundle and App Content forms before submission.`,
      },
      {
        question: `How should I structure the App Title & Short Description for ${ind.name}?`,
        answer: `Keep your App Title within Google Play's strict 30-character cap using a pattern like "${ind.titleFormula}" without superlatives or emoji spam, then target high-intent terms like "${ind.asoKeywords.slice(0, 2).join('" / "')}" inside your 80-character Short Description.`,
      },
      {
        question: `What visual screenshots convert best for ${ind.playCategory} users on Google Play?`,
        answer: `Lead your first two visible frames with "${ind.screenshotStoryboards[0]}" and "${ind.screenshotStoryboards[1]}" in bold readable captions, backed by clean UI frames covering ${ind.screenshotStoryboards.slice(2).join(", ")}.`,
      },
      {
        question: "Does PlayLaunch build the custom ASO icons, feature graphic, and publish + transfer the app?",
        answer: `Yes. On Day 0 we audit ${ind.name} compliance (${ind.sensitiveFlags[0]}), on Day 1 we design your 512px icon, 1024×500 feature banner, screenshots, and listing copy, and we launch live in 2–3 days* followed by <48h* Play Console ownership transfer.`,
      },
    ],
    relatedLinks: [
      { label: "Play Store ASO Assets Service", href: "/aso-assets", tag: "ASO Kit" },
      { label: "Complete Publish App in Play Store Guide", href: "/guides/publish-app-in-playstore", tag: "Visual Guide" },
      { label: "App Content & Data Safety Walkthrough", href: "/guides/google-play-app-content-data-safety-walkthrough", tag: "Compliance" },
      { label: "15-Point ASO Pre-Launch Checklist", href: "/blog/play-store-aso-checklist", tag: "Blog Guide" },
      ...siblings,
    ],
  };
}

const SHORT_FW_LABELS: Record<string, string> = {
  "twa-bubblewrap-pwa": "TWA Bubblewrap",
  "kotlin-webview-wrapper": "Kotlin WebView",
  "shopify-store-to-android": "Shopify Android",
  "woocommerce-android-app": "WooCommerce App",
  "html5-wordpress-webview": "WordPress WebView",
  "kotlin-jetpack-compose": "Kotlin Compose",
  "react-native-cli": "React Native CLI",
  "dotnet-maui": ".NET MAUI",
};

function buildPlaybookPair(fw: FrameworkRecord, stage: DeploymentStage, pairIdx: number, allPairs: Array<{ fw: FrameworkRecord; stage: DeploymentStage }>): ProgrammaticPageData {
  const slug = `${fw.slug}-${stage.slug}`;
  const fwLabel = `${fw.name}: ${stage.name}`.length > 54 && SHORT_FW_LABELS[fw.slug]
    ? SHORT_FW_LABELS[fw.slug]
    : fw.name;
  const title = fitTitle(`${fwLabel}: ${stage.name}`);
  const desc = fitDesc(
    `Fix ${stage.name} on ${fwLabel}: satisfy ${stage.consoleArea}, prevent Play rejections & ship via ${fw.buildCommand.split(" ").slice(0, 3).join(" ")}.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const p = allPairs[(pairIdx + o * 7) % allPairs.length];
    return { label: `${p.fw.name}: ${p.stage.name}`, href: `/playbooks/${p.fw.slug}-${p.stage.slug}`, tag: p.fw.ecosystem };
  });

  const h = slugHash(fw.slug + ":" + stage.slug);
  const fwChecklistAlt = fw.checklist[h % fw.checklist.length];
  const fwRejectionSecondary = fw.commonRejections[(h + 1) % fw.commonRejections.length];
  const playbookHeaders = [
    ["Execution Gate", `${fw.name} Build Spec`, "Google Play Review Check"],
    ["Release Stage", "Stack Artifact & Signing", "Policy Compliance Rule"],
    ["Audit Layer", `${fw.ecosystem} Implementation`, "Console Requirement"],
    ["Checkpoint", "Developer Action", "Store Policy Standard"],
    ["Verification Axis", `${fw.language} Deliverable`, "Review Clearance"],
  ];
  const playbookFacts = [
    [
      { label: "Stack Track", value: fw.name },
      { label: "Stage Focus", value: stage.name },
      { label: "Console Section", value: stage.consoleArea },
      { label: "Org Launch Path", value: "2–3d* Live / <48h* Transfer" },
    ],
    [
      { label: "Target Tooling", value: fw.language },
      { label: "Build Command", value: fw.buildCommand.split(" ")[0] + " release" },
      { label: "Review Gate", value: stage.consoleArea.split(">").pop()?.trim() ?? stage.consoleArea },
      { label: "Transfer Ready", value: "Under 48h* Post-Launch" },
    ],
    [
      { label: "Framework Stack", value: `${fw.name} (${fw.ecosystem})` },
      { label: "Artifact Spec", value: fw.outputPath.split("/").pop() ?? fw.outputPath },
      { label: "Checklist Focus", value: stage.slug.replace(/-/g, " ") },
      { label: "Console Standing", value: "Verified Organization Track" },
    ],
  ];

  const guideForStage =
    stage.slug.includes("production-access")
      ? { label: "Google Play Production Access Guide (2027)", href: "/blog/google-play-production-access-guide-apply-unlock", tag: "Production" }
      : stage.slug.includes("closed-testing")
        ? { label: "2027 14-Day 12-Testers Guide", href: "/blog/how-to-complete-14-days-12-testers-play-store-2027", tag: "Closed Test" }
        : stage.slug.includes("ownership")
          ? { label: "Play Console App Transfer Guide", href: "/blog/transfer-app-between-play-console-accounts", tag: "Transfer" }
          : { label: "2027 Play Publishing Checklist", href: "/blog/publish-app-on-google-play-2027-guide", tag: "2027 Guide" };

  return {
    kind: "playbooks",
    slug,
    path: `/playbooks/${slug}`,
    hubPath: "/playbooks",
    hubLabel: "Framework × Play Console Playbooks",
    eyebrow: `${fw.name} · ${stage.consoleArea}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `${fw.name} Guide: ${stage.name} for Google Play`,
    intro: `${stage.summary} Specifically for ${fw.name} (${fw.ecosystem}) builds generated via '${fw.buildCommand}', follow this verified Play Console execution checklist to keep submissions rejection-free.`,
    keywords: [
      `${fw.name.toLowerCase()} ${stage.name.toLowerCase()}`,
      `google play ${fw.name.toLowerCase()} ${stage.slug.replace(/-/g, " ")}`,
      fw.ecosystem.toLowerCase(),
      stage.consoleArea.toLowerCase(),
    ],
    whatsappMessage: `Hi PlayLaunch! I need help with "${stage.name}" on my ${fw.name} Android app.`,
    quickFacts: playbookFacts[h % playbookFacts.length],
    tableTitle: `${fw.name} Checkpoints: ${stage.name}`,
    tableHeaders: playbookHeaders[h % playbookHeaders.length],
    tableRows: [
      ["Artifact & Signing", `${fw.buildCommand} -> ${fw.outputPath}`, fw.signingHint],
      ["API & Policy Gate", fw.api36Notes, stage.actionSteps[0]],
      ["Stage Failure Trap", fw.commonRejections[h % fw.commonRejections.length], stage.criticalPitfall],
      ["Secondary Watchout", fwRejectionSecondary, stage.actionSteps[stage.actionSteps.length - 1]],
    ],
    codeBlock: {
      label: `${fw.name} Build & Signing Verification (${stage.slug})`,
      snippet: `${fw.buildCommand}\n# Artifact: ${fw.outputPath}\n# ${fw.signingHint}\n# Check: ${fwChecklistAlt}`,
    },
    checklistTitle: `${stage.name} Runbook (${fw.name})`,
    checklist: [
      stage.actionSteps[0],
      `Verify ${fw.language} output artifact at ${fw.outputPath}`,
      stage.actionSteps[1] ?? fw.api36Notes,
      `Audit stack pitfall: ${fwRejectionSecondary}`,
      fwChecklistAlt,
    ],
    narrativeHeading: [
      `Solving ${stage.name} Friction in ${fw.name} Projects`,
      `How ${fw.name} Teams Clear ${stage.consoleArea} Reviews`,
      `Production Playbook: ${fw.name} × ${stage.name}`,
      `Pre-Submission QA for ${stage.name} (${fw.ecosystem})`,
      `Eliminating ${fw.name} Hold Risks Around ${stage.name}`,
      `Shipping Compliant ${fw.language} Builds Through ${stage.consoleArea}`,
    ][h % 6],
    narrativeParagraphs: [
      [
        `${stage.criticalPitfall} Across real ${fw.name} submissions audited at PlayLaunch, missing this check inside ${stage.consoleArea} adds unnecessary 3–14 day review loops, especially when ${fwRejectionSecondary.toLowerCase()} slips into production bundles.`,
        `When preparing ${indefiniteArticle(fw.name)} ${fw.name} release bundle (\`${fw.outputPath}\`), teams routinely overlook how ${stage.name.toLowerCase()} interacts with ${fw.api36Notes} inside ${stage.consoleArea}. Auditing the merged manifest upfront stops avoidable rejection resets.`,
        `Google Play automated scanners inspect ${fw.language} artifacts specifically for ${fw.commonRejections[h % fw.commonRejections.length]}. Resolving this inside ${stage.consoleArea} alongside \`${stage.actionSteps[0]}\` protects release velocity.`,
        `Following ${fw.signingHint} while verifying ${fwChecklistAlt.toLowerCase()} keeps ${fw.name} updates compliant across Android 13–16 devices and adaptive April 2027 store rules alike.`,
        `In ${fw.ecosystem} workflows, teams commonly compile clean staging builds yet trip at ${stage.consoleArea} over ${stage.criticalPitfall.toLowerCase()} Reviewing ${fw.outputPath} before submission saves an entire review cycle.`,
        `Combining \`${fw.buildCommand}\` discipline with strict ${stage.consoleArea} verification ensures your ${fw.name} app avoids warnings around ${fw.commonRejections[0].toLowerCase()} on first submission.`,
      ][h % 6],
      [
        `PlayLaunch pairs Day 0 technical inspection (${fw.outputPath} signing, permissions & Data Safety parity) with Day 1 ASO visuals, live publishing in 2–3 days* via our established Organization Console, and complete ownership transfer in under 48 hours*.`,
        `Prefer hands-off delivery? Share your ${fw.name} build during a <30-minute WhatsApp review: engineers clear ${stage.consoleArea} blockers before upload, polish store screenshots, launch cleanly in 2–3 days*, and transfer app ownership to your Play Console in <48 hours*.`,
        `Our engineers resolve ${fw.ecosystem} submission bottlenecks daily—catching hidden dependency permissions, testing API 36 / adaptive constraints, and guiding clean ownership handoff once your verified Google Play Console is ready.`,
        `Instead of losing weeks iterating blindly on ${stage.name} notices, run your ${fw.name} bundle through PlayLaunch's pre-submission audit, ship via Organization Play Console standing, and take full custody post-launch.`,
        `For founders stuck on personal closed testing queues while fixing ${stage.name}, our verified Organization Console workflow clears review cleanly targeting 2–3 days* without cutting compliance corners.`,
        `From verifying \`${fw.signingHint.slice(0, 56)}\` to finalizing ${stage.actionSteps[1] ?? "store declarations"}, PlayLaunch handles technical sign-off and store publishing under one transparent sprint.`,
      ][h % 6],
    ],
    faqs: [
      [
        {
          question: `What breaks most often during ${stage.name} on ${fw.name} apps?`,
          answer: `${stage.criticalPitfall} On ${fw.name} (${fw.language}) builds specifically, check for ${fw.commonRejections[h % fw.commonRejections.length].toLowerCase()}.`,
        },
        {
          question: `Does PlayLaunch audit ${fw.outputPath} builds before uploading to Play Console?`,
          answer: `Yes. Every engagement starts with a Day 0 binary, manifest, and Data Safety inspection targeting ${stage.consoleArea}, followed by Day 1 ASO graphics and 2–3 day* Org Console launch.`,
        },
      ],
      [
        {
          question: `How does ${fw.name} handle API 36 and signing requirements for ${stage.name}?`,
          answer: `${fw.api36Notes} Keep upload key custody aligned with ${fw.signingHint}`,
        },
        {
          question: `Can you publish my ${fw.name} app first and transfer ownership once my console is ready?`,
          answer: `Yes—compliant ${fw.name} apps publish live via our verified Organization Console (target 2–3 days* after audit; Google review can take up to 7+ days) and transfer package ID, ratings & downloads typically within 48 hours* once Google processes it.`,
        },
      ],
    ][h % 2],
    relatedLinks: [
      ...(fw.slug === "lovable-pwa-to-play"
        ? [{ label: "Lovable App Testing & Play Launch Guide", href: "/blog/lovable-app-testing", tag: "Lovable QA" }]
        : fw.slug === "shopify-store-to-android"
          ? [{ label: "Shopify to Android App Guide", href: "/blog/shopify-to-android-app", tag: "Shopify App" }]
          : ["unity-android-game", "godot-android-export"].includes(fw.slug)
            ? [{ label: "Publish a Game on Google Play Store", href: "/blog/how-to-publish-a-game-on-google-play-store", tag: "Game Launch" }]
            : []),
      { label: `All ${fw.name} Deployment Rules`, href: `/deploy/${fw.slug}`, tag: fw.name },
      guideForStage,
      { label: "App Audit Before Submission", href: "/app-audit", tag: "Audit" },
      ...siblings,
    ],
  };
}

function buildMarketPair(
  loc: LaunchLocationRecord,
  ind: IndustryAsoRecord,
  pairIdx: number,
  allPairs: Array<{ loc: LaunchLocationRecord; ind: IndustryAsoRecord }>
): ProgrammaticPageData {
  const shortLoc = loc.name.split("(")[0].trim();
  const slug = `${ind.slug}-in-${loc.slug}`;
  const title = fitTitle(`Launch ${ind.name.split("&")[0].trim()} App in ${shortLoc}`);
  const desc = fitDesc(
    `Publish your ${ind.name.toLowerCase()} app in ${shortLoc} (${loc.currency}): handle ${ind.playCategory} declarations, ${loc.dunsAuthority.split(" ")[0]} entity checks & go live in 2-3 days*.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const p = allPairs[(pairIdx + o * 11) % allPairs.length];
    return {
      label: `${p.ind.name.split("&")[0].trim()} in ${p.loc.name.split("(")[0].trim()}`,
      href: `/markets/${p.ind.slug}-in-${p.loc.slug}`,
      tag: p.loc.currency,
    };
  });

  const mh = slugHash(slug);
  const kwFocus = ind.asoKeywords[mh % ind.asoKeywords.length];
  const kwAlt = ind.asoKeywords[(mh + 1) % ind.asoKeywords.length];
  const flagPrimary = ind.sensitiveFlags[mh % ind.sensitiveFlags.length];
  const storyLead = ind.screenshotStoryboards[mh % ind.screenshotStoryboards.length];

  const marketHeaders = [
    ["GTM Dimension", `${shortLoc} Execution`, `${ind.playCategory} Rulebook`],
    ["Compliance Axis", `${shortLoc} Console Context`, "Vertical Store Requirement"],
    ["Launch Checkpoint", `${loc.countryGroup} Banking & Entity`, `${ind.name.split("&")[0].trim()} Spec`],
    ["Review Layer", `${loc.currency} Setup`, "ASO & Policy Priority"],
    ["Operational Area", `Local ${shortLoc} Rules`, `${ind.playCategory} Standard`],
  ];

  const marketFacts = [
    [
      { label: "Region Desk", value: `${shortLoc} (${loc.countryGroup})` },
      { label: "Store Category", value: ind.playCategory },
      { label: "Merchant Settlement", value: loc.currency },
      { label: "Managed Launch", value: "2–3d* Live / <48h* Transfer" },
    ],
    [
      { label: "Target Economy", value: shortLoc },
      { label: "Primary ASO Term", value: kwFocus },
      { label: "Billing Rail", value: loc.currency },
      { label: "Audit + Store Kit", value: "Day 0 Audit · Day 1 ASO" },
    ],
    [
      { label: `${shortLoc} Hub`, value: loc.countryGroup },
      { label: "Category Shelf", value: ind.playCategory },
      { label: "Headline Keyword", value: kwAlt },
      { label: "Ownership Handoff", value: "Under 48h* Post-Verify" },
    ],
  ];

  return {
    kind: "markets",
    slug,
    path: `/markets/${slug}`,
    hubPath: "/markets",
    hubLabel: "Country × Industry Launch Guides",
    eyebrow: `${shortLoc} (${loc.currency}) · ${ind.playCategory}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `Publish & Scale ${ind.name} Apps in ${shortLoc}`,
    intro: `Launching ${ind.name} apps across ${loc.name} pairs category-specific Play Store requirements (${flagPrimary}) with regional Play Console rules (${loc.paymentRailNote.split(".")[0]} and ${loc.dunsAuthority}).`,
    keywords: [
      `publish ${ind.name.toLowerCase()} app ${shortNameSafe(shortLoc)}`,
      `${ind.asoKeywords[0]} ${shortNameSafe(shortLoc)}`,
      `google play ${ind.playCategory.toLowerCase()} ${shortNameSafe(shortLoc)}`,
    ],
    whatsappMessage: `Hi PlayLaunch! I want to launch my ${ind.name} app in ${shortLoc} and book a 30-min call.`,
    quickFacts: marketFacts[mh % marketFacts.length],
    tableTitle: `Compliance & GTM Matrix: ${ind.name} (${shortLoc})`,
    tableHeaders: marketHeaders[mh % marketHeaders.length],
    tableRows: [
      ["Entity & D-U-N-S", loc.dunsAuthority, `Mandatory ${ind.playCategory} declarations`],
      ["Payments & $25 Setup", loc.paymentRailNote, ind.sensitiveFlags.join(" · ")],
      ["Regulatory Watch", loc.complianceFocus, ind.policyWatchout],
      ["Metadata & Payouts", loc.merchantNote, `Title Pattern: "${ind.titleFormula}" | Keywords: ${kwFocus}, ${kwAlt}`],
    ],
    checklistTitle: `${ind.name} Launch Checklist (${shortLoc})`,
    checklist: [
      `${shortLoc} banking/compliance: ${loc.complianceFocus}`,
      `${ind.playCategory} store guard: ${ind.policyWatchout}`,
      `Lead Visual Frame (${storyLead}): ${ind.shortDescTemplate}`,
      `Onboarding & overlap (${loc.countryGroup}): ${loc.timezoneOffsetNote}`,
    ],
    narrativeHeading: [
      `Why ${ind.name} Founders in ${shortLoc} Choose Org Console Launches`,
      `Launching Compliant ${ind.name} Releases Across ${shortLoc} (${loc.currency})`,
      `Beating Play Console Bottlenecks for ${ind.name} in ${shortLoc}`,
      `Regional Go-to-Market: ${ind.playCategory} Apps in ${shortLoc}`,
      `Conversion & Policy Hygiene for ${shortLoc} ${ind.name.split("&")[0].trim()} Apps`,
      `Scaling "${kwFocus}" Rankings Across ${shortLoc}`,
    ][mh % 6],
    narrativeParagraphs: [
      [
        `${ind.playCategory} apps targeting ${shortLoc} (${loc.currency}) frequently trigger extra Play Console verification requests around ${flagPrimary}. Running 14-day closed testing strictly on a new personal account often stalls momentum right before customer onboarding.`,
        `In ${shortLoc}, builders shipping ${ind.name.toLowerCase()} software navigate both ${loc.dunsAuthority} verification checks and strict ${ind.playCategory} policy enforcement (${ind.policyWatchout}). Preparing clean store assets matching "${ind.titleFormula}" avoids costly metadata bounces.`,
        `Deploying ${ind.name.toLowerCase()} solutions across ${loc.name} demands accurate Data Safety forms covering ${flagPrimary}, resilient payment routing (${loc.paymentRailNote.split(".")[0]}), and visual screenshots anchored on "${storyLead}".`,
        `Across ${shortLoc} teams launching inside ${ind.playCategory}, the biggest launch blocker combines unverified console standing with undeclared permissions. Aligning regional review timing (${loc.timezoneOffsetNote}) and merchant notes (${loc.merchantNote}) keeps rollouts predictable.`,
        `Capturing organic search demand for "${kwFocus}" and "${kwAlt}" in ${shortLoc} starts with tight 80-character short descriptions ("${ind.shortDescTemplate}") paired cleanly with verified compliance around ${flagPrimary}.`,
        `Whether publishing an original ${ind.name.toLowerCase()} release or migrating from closed testing queues in ${loc.countryGroup}, resolving ${ind.policyWatchout.toLowerCase()} on Day 0 protects long-term account standing.`,
      ][mh % 6],
      [
        `PlayLaunch handles end-to-end execution for ${shortLoc} founders: Day 0 App Audit inspecting ${ind.playCategory} permissions and local disclosures, Day 1 ASO creative production, live publishing in 2–3 days*, and complete ownership transfer in under 48 hours*.`,
        `With PlayLaunch, ${shortLoc} developers go live without waiting weeks on ${loc.dunsAuthority.split(" ")[0]} entity synchronization alone. Our Organization Console launches compliant ${ind.name.toLowerCase()} builds targeting 2–3 days* alongside bespoke screenshots ("${storyLead}").`,
        `Pairing pre-launch binary auditing with conversion copywriting for "${kwFocus}", PlayLaunch gives ${shortLoc} studios a fast, transparent path onto Google Play—plus optional ready templates starting from ₹4,999* if you also need build delivery.`,
        `Schedule an under-30-minute WhatsApp session (+91 87896 01387) to verify your ${ind.name.toLowerCase()} build for ${shortLoc}. We check policy compliance on Day 0, produce store visuals on Day 1, publish live in 2–3 days*, and transfer ownership in <48 hours*.`,
        `Once your local ${loc.currency} business profile clears Play Console registration, Google's official App Transfer moves your live package URL, user installs, and reviews straight to your console seamlessly.`,
        `Instead of juggling separate ASO designers and compliance fixers across ${shortLoc}, PlayLaunch combines manifest auditing, store creatives, and managed publishing under a single milestone quote.`,
      ][mh % 6],
    ],
    faqs: [
      [
        {
          question: `Does PlayLaunch also build ready-to-launch ${ind.name.toLowerCase()} apps for ${shortLoc}?`,
          answer: `Yes! Browse our 200+ Website, SaaS & Mobile App Catalogue starting at ₹999 (websites) and ₹4,999 (mobile apps), plus Express templates and full Play Store launch support.`,
        },
        {
          question: `How does ${loc.dunsAuthority.split(" ")[0]} verification affect launches in ${shortLoc}?`,
          answer: `${loc.dunsAuthority} verification can take weeks; publishing initially through PlayLaunch's established Organization Console targets go-live in 2–3 days* before transferring to your verified account in <48h*.`,
        },
      ],
      [
        {
          question: `What Play Store policy triggers hit ${ind.name} apps in ${shortLoc} most often?`,
          answer: `${ind.policyWatchout} Also ensure merchant setup follows local ${loc.currency} rules (${loc.merchantNote}).`,
        },
        {
          question: `Which keywords and ASO visuals work best for ${shortLoc} users searching "${kwFocus}"?`,
          answer: `Lead Screenshots 1–3 with "${storyLead}", structure titles cleanly around "${ind.titleFormula}", and avoid spam keywords in the 80-character short description.`,
        },
      ],
    ][mh % 2],
    relatedLinks: [
      { label: `${shortLoc} Developer Desk`, href: `/launch-desk/${loc.slug}`, tag: loc.currency },
      { label: `${ind.name} ASO Guide`, href: `/aso-for/${ind.slug}`, tag: ind.playCategory },
      { label: "2027 Publishing Cost Guide", href: "/blog/google-play-store-publishing-cost-2027-india", tag: "Pricing" },
      ...siblings,
    ],
  };
}

function shortNameSafe(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
}

interface Catalog {
  byKind: Record<ProgrammaticKind, ProgrammaticPageData[]>;
  byKey: Map<string, ProgrammaticPageData>;
  all: ProgrammaticPageData[];
}

let _cachedCatalog: Catalog | null = null;

export function getProgrammaticCatalog(): Catalog {
  if (_cachedCatalog) return _cachedCatalog;

  const allItems: Array<{ item: ServiceItem; cat: ServiceCategory }> = [];
  for (const cat of CATALOGUE_CATEGORIES) {
    for (const item of cat.items) {
      allItems.push({ item, cat });
    }
  }

  const solutions = allItems.map((entry, idx) =>
    buildSolutionRecord(entry.item, entry.cat, idx, allItems)
  );
  const fixes = FIX_RECORDS.map((f, idx) => buildFixRecord(f, idx));
  const deploy = FRAMEWORK_RECORDS.map((fw, idx) => buildFrameworkRecord(fw, idx));
  const launchDesk = LAUNCH_LOCATIONS.map((loc, idx) => buildLocationRecord(loc, idx));
  const asoFor = INDUSTRY_RECORDS.map((ind, idx) => buildIndustryRecord(ind, idx));

  const playbookPairs: Array<{ fw: FrameworkRecord; stage: DeploymentStage }> = [];
  for (const fw of CORE_FRAMEWORKS) {
    for (const stage of DEPLOYMENT_STAGES) {
      playbookPairs.push({ fw, stage });
    }
  }
  const playbooks = playbookPairs.map((p, idx) =>
    buildPlaybookPair(p.fw, p.stage, idx, playbookPairs)
  );

  const marketPairs: Array<{ loc: LaunchLocationRecord; ind: IndustryAsoRecord }> = [];
  for (const loc of MATRIX_MARKETS) {
    for (const ind of MATRIX_VERTICALS) {
      marketPairs.push({ loc, ind });
    }
  }
  const markets = marketPairs.map((p, idx) =>
    buildMarketPair(p.loc, p.ind, idx, marketPairs)
  );

  const byKind: Record<ProgrammaticKind, ProgrammaticPageData[]> = {
    solutions,
    "play-store-fixes": fixes,
    deploy,
    "launch-desk": launchDesk,
    "aso-for": asoFor,
    playbooks,
    markets,
  };

  const all = [
    ...solutions,
    ...fixes,
    ...deploy,
    ...launchDesk,
    ...asoFor,
    ...playbooks,
    ...markets,
  ];
  const byKey = new Map<string, ProgrammaticPageData>();
  for (const rec of all) {
    byKey.set(`${rec.kind}:${rec.slug}`, rec);
  }

  _cachedCatalog = { byKind, byKey, all };
  return _cachedCatalog;
}

export function getProgrammaticPage(
  kind: ProgrammaticKind,
  slug: string
): ProgrammaticPageData | undefined {
  return getProgrammaticCatalog().byKey.get(`${kind}:${slug}`);
}

export function getProgrammaticSlugs(kind: ProgrammaticKind): Array<{ slug: string }> {
  return getProgrammaticCatalog().byKind[kind].map((p) => ({ slug: p.slug }));
}
