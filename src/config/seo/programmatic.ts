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

function fitTitle(primary: string, brandSuffix = " | PlayLaunch"): string {
  const maxTotal = 59;
  const full = `${primary}${brandSuffix}`;
  if (full.length <= maxTotal) return full;
  if (primary.length <= maxTotal) return primary;
  const trimmed = primary.slice(0, maxTotal - 1).replace(/\s+\S*$/, "");
  return trimmed.length >= 25 ? trimmed : primary.slice(0, maxTotal);
}

function fitDesc(primary: string, fallbackTail?: string): string {
  const combined = fallbackTail ? `${primary} ${fallbackTail}` : primary;
  if (combined.length <= 154) return combined;
  if (primary.length <= 154 && primary.length >= 115) return primary;
  const cut = combined.slice(0, 152).replace(/\s+\S*$/, "");
  return `${cut}.`;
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

  const siblings = [1, 2, 3, 4].map((offset) => {
    const pick = allItems[(idx + offset) % allItems.length];
    return {
      label: `${pick.item.name} (from ₹${pick.item.lowBudgetInr.toLocaleString("en-IN")})`,
      href: `/solutions/${pick.item.id}`,
      tag: pick.cat.shortTitle,
    };
  });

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
    quickFacts: [
      { label: "Low Budget Package", value: `${lowPrice}*` },
      { label: "Mid-Range Package", value: `${midPrice}*` },
      { label: "Target Turnaround", value: isExpressEligible ? "<1 Day* Express Ready" : "Scoped Sprint*" },
      { label: "Play Console Path", value: "Audit + Org Launch 2–3d*" },
    ],
    tableTitle: `Scope Comparison for ${item.name}`,
    tableHeaders: ["Deliverable", `Low Budget (${lowPrice})`, `Mid-Range (${midPrice})`, "Advanced / Custom"],
    tableRows: [
      ["UI & Store Branding", "Clean reusable UI layout", "Custom colors, brand kit & layouts", "Bespoke multi-role UX design"],
      ["User & Admin Roles", "1–2 standard roles", "Admin panel + extended roles", "Multi-vendor / multi-branch"],
      ["Integrations & Payments", "1–2 standard integrations (WhatsApp/Razorpay)", "Multiple gateways, OTP, Maps & push alerts", "Custom ERP/webhook workflows"],
      ["Play Store / Web Deployment", "Deployment assistance + APK/AAB ready", "API 36 audit + ASO store graphics included", "Dedicated Org Launch + <48h Transfer*"],
    ],
    checklistTitle: `${item.name} Google Play & Launch Readiness Checklist`,
    checklist: [
      `Target Play Category: ${rules.playCategory}`,
      rules.policyNote,
      rules.complianceFocus,
      item.note || "Keep Privacy Policy URL, account deletion route, and reviewer demo login active before uploading.",
    ],
    narrativeHeading: [
      `Shipping ${item.name} Faster Than Traditional Agencies`,
      `Production Stack & Rollout Speed for ${item.name}`,
      `Why Reusable ${category.shortTitle} Architecture Saves Weeks`,
      `From ${lowPrice} Prototype to Play Store Release`,
    ][idx % 4],
    narrativeParagraphs: [
      [
        `Most custom agencies spend 4–8 weeks rebuilding authentication, billing webhooks, and database tables for ${indefiniteArticle(item.name)} ${item.name.toLowerCase()}. PlayLaunch starts with hardened reusable modules across ${category.title}, letting founders preview real flows rapidly and ship scoped editions in under 1 day* when brand assets are ready.`,
        `Traditional freelance quotes stretch ${item.name.toLowerCase()} builds into slow multi-month retainers. By standardizing core ${category.shortTitle.toLowerCase()} screens, database indexes, and admin controls while leaving UI branding flexible (${midPrice} Mid-Range), PlayLaunch delivers predictable scope from day one.`,
        `Speed comes from modular discipline rather than cutting corners: each ${item.name.toLowerCase()} deployment runs through tested staging builds, role-based access rules, and clean API serialization so you can scale traffic across ${rules.playCategory} without rewriting the backend.`,
        `Whether validating an MVP at ${lowPrice} or commissioning a customized ${midPrice} release, teams launching ${indefiniteArticle(item.name)} ${item.name.toLowerCase()} benefit from standardized checkout/notification primitives and documented handover notes.`,
      ][idx % 4],
      [
        `When pairing your ${item.name.toLowerCase()} with an Android release, avoiding policy friction matters just as much as UI polish. Our pre-submission check trims excess manifest permissions, verifies Data Safety SDK declarations, and publishes via established Organization Play Console standing before ownership transfers to your account in under 48 hours*.`,
        `Google Play review teams closely scrutinize ${rules.playCategory} builds for broken guest flows, unverified payment rails, and API 36 targeting gaps. Combining build delivery with PlayLaunch's Day 0 App Audit and Day 1 ASO graphic kit keeps launch timelines tightly controlled (2–3 days* live target).`,
        `After staging approval, PlayLaunch handles Play App Signing verification, high-res 512px/1024px ASO assets, and Data Safety accuracy so your ${item.name.toLowerCase()} launches smoothly under our Organization Console before full Play Console transfer (<48 hours*).`,
        `Before touching production release tracks, we verify reviewer demo credentials, privacy links, and targetSdk 36 compatibility for ${item.name.toLowerCase()}. That end-to-end engineering + store workflow replaces fragmented freelancers with one accountable WhatsApp desk.`,
      ][idx % 4],
    ],
    faqs: [
      {
        question: `What is included in the ${lowPrice} Low Budget ${item.name} package?`,
        answer: `The ${lowPrice} Low Budget tier covers a tested reusable foundation, basic brand styling, 1–2 essential integrations, and core responsive UI with 1 revision round and 7-day support. Custom backend extensions, Google Play registration fees ($25), and domain/VPS charges are separate.`,
      },
      {
        question: `How quickly can ${item.name} go live on Google Play Store?`,
        answer: `Once your build clears PlayLaunch's Day 0 compliance audit and ASO assets are finalized on Day 1, compliant Android builds target live Google Play visibility in 2–3 days* with ownership transfer completed in under 48 hours* (*subject to app readiness and Google Play review timelines).`,
      },
    ],
    relatedLinks: [
      { label: `${category.title} Overview`, href: `/services/${category.slug}`, tag: "Category Hub" },
      { label: "App Audit Before Submission", href: "/app-audit", tag: "Step 01" },
      ...siblings,
    ],
  };
}

function buildFixRecord(fix: (typeof FIX_RECORDS)[number], idx: number): ProgrammaticPageData {
  const title = fitTitle(`Fix: ${fix.title} | Play Console`);
  const desc = fitDesc(
    `Resolve ${fix.title} under Google Play ${fix.policyArea}. Inspect ${fix.codeOrManifestFlag} inside ${fix.consolePath} and deploy compliant updates.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const s = FIX_RECORDS[(idx + o) % FIX_RECORDS.length];
    return { label: s.title, href: `/play-store-fixes/${s.slug}`, tag: s.policyArea };
  });

  return {
    kind: "play-store-fixes",
    slug: fix.slug,
    path: `/play-store-fixes/${fix.slug}`,
    hubPath: "/play-store-fixes",
    hubLabel: "Play Store Error & Rejection Fixes",
    eyebrow: `Policy Audit · ${fix.policyArea}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `How to Fix ${fix.title} on Google Play`,
    intro: `${fix.trigger} Below is the exact Play Console path (${fix.consolePath}), root technical remediation, and pre-submission audit checklist to resolve ${fix.title} quickly.`,
    keywords: [
      fix.title.toLowerCase(),
      fix.codeOrManifestFlag.toLowerCase(),
      `fix google play ${fix.policyArea.toLowerCase()}`,
      "play store app audit",
    ],
    whatsappMessage: `Hi PlayLaunch! My app hit "${fix.title}". Can we audit and resolve this on a 30-min WhatsApp call?`,
    quickFacts: [
      { label: "Policy Category", value: fix.policyArea },
      { label: "Console Location", value: fix.consolePath },
      { label: "Primary Trigger Flag", value: fix.codeOrManifestFlag },
      { label: "Audit Turnaround", value: "Day 0 Check + Fix Plan" },
    ],
    tableTitle: `Root-Cause Diagnostic: ${fix.title}`,
    tableHeaders: ["Inspection Layer", "Blocking Signal", "Compliant Remediation"],
    tableRows: [
      ["Trigger Condition", fix.trigger, fix.fixSnippet],
      ["Play Console Section", fix.consolePath, "Keep policy questionnaires synchronized verbatim with runtime APK/AAB behavior"],
      ["Build Verification", `Inspect ${fix.codeOrManifestFlag}`, "Bump versionCode cleanly & test Internal/Pre-Launch before submission"],
    ],
    codeBlock: {
      label: "Recommended Engineering Fix Summary",
      snippet: fix.fixSnippet,
    },
    checklistTitle: "PlayLaunch Engineering Audit Verification",
    checklist: [...fix.auditChecks, ...fix.preventionSteps.slice(0, 2)],
    narrativeHeading: `Preventing Repeat Rejections Around ${fix.policyArea}`,
    narrativeParagraphs: [
      `Repeated rejections tied to ${fix.codeOrManifestFlag} hurt developer account trust scores and stretch launch dates out by weeks. Many third-party SDK updates silently merge manifest declarations, background services, or network calls inside generated builds even when app developers never added them directly.`,
      `During PlayLaunch's Day 0 Pre-Submission Audit, engineers decompile your merged release bundle metadata, remove disallowed or unverified attributes, prepare compliant store graphics and copy, and handle Organization Play Console publishing in 2–3 days* followed by <48h* ownership transfer.`,
    ],
    faqs: [
      {
        question: `Can a build rejected for ${fix.title} still go live cleanly?`,
        answer: `Yes—provided you eliminate the exact root trigger (${fix.codeOrManifestFlag}) inside your manifest, dependencies, or Console declarations rather than blindly changing versionCode alone.`,
      },
      {
        question: "Does PlayLaunch fix policy rejections before uploading to Play Store?",
        answer: `Yes. Every app goes through an upfront Day 0 audit covering permissions, Data Safety, target API 36, and crashes so we diagnose ${fix.title} before submission.`,
      },
    ],
    relatedLinks: [
      { label: "Primary Compliance Guide", href: fix.relatedGuide, tag: "Guide" },
      { label: "Pre-Launch App Audit Service", href: "/app-audit", tag: "Service" },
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
        `With PlayLaunch, you hand over your ${fw.name} release \`.aab\` (or repo access) after a <30-min WhatsApp call. We run Day 0 technical compliance auditing, design store ASO icons/banners/screenshots on Day 1, publish live from our established Organization Play Console targeting 2–3 days*, and transfer ownership in under 48 hours*.`,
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
    `Google Play launch desk for ${loc.name} (${loc.currency}): solve $25 fee payments (${loc.paymentRailNote.slice(0, 42)}), D-U-N-S, and go live in 2-3 days*.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const s = LAUNCH_LOCATIONS[(idx + o) % LAUNCH_LOCATIONS.length];
    return { label: `${s.name.split("(")[0].trim()} Launch Desk`, href: `/launch-desk/${s.slug}`, tag: s.currency };
  });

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
    intro: `Launching an Android product from ${loc.name} involves handling ${loc.currency} billing nuances, international Google Payments $25 registration checks, ${loc.dunsAuthority}, and local policy expectations cleanly.`,
    keywords: [
      `publish app on google play ${shortName.toLowerCase()}`,
      `google play developer account ${shortName.toLowerCase()}`,
      `play store publishing service ${shortName.toLowerCase()}`,
      `app ownership transfer ${shortName.toLowerCase()}`,
    ],
    whatsappMessage: `Hi PlayLaunch! I am launching an app from ${shortName} and want a quick 30-min call.`,
    quickFacts: [
      { label: "Local Currency", value: loc.currency },
      { label: "D-U-N-S Corporate Registry", value: loc.dunsAuthority.split(" ")[0] },
      { label: "Timezone Coverage", value: loc.timezoneOffsetNote.split("—")[0].trim() },
      { label: "Launch + Transfer", value: "2–3d* Live / <48h* Transfer" },
    ],
    tableTitle: `Play Console Ecosystem Reality in ${shortName}`,
    tableHeaders: ["Launch Dimension", `Status in ${shortName}`, "PlayLaunch Solution"],
    tableRows: [
      ["Google Payments ($25 Fee)", loc.paymentRailNote, "We verify registration compatibility upfront during onboarding"],
      ["Organization D-U-N-S Setup", loc.dunsAuthority, "Launch immediately via PlayLaunch Org Console instead of 30-day D-U-N-S waits"],
      ["Merchant Payouts", loc.merchantNote, "Configure external commerce or Play Billing compliance safely"],
      ["Regional Compliance", loc.complianceFocus, "Day 0 Pre-Launch Policy Audit catches local financial/privacy risks"],
    ],
    checklistTitle: `${shortName} Developer Play Store Readiness Checklist`,
    checklist: [
      loc.paymentRailNote,
      loc.complianceFocus,
      loc.timezoneOffsetNote,
      "Align Privacy Policy, in-app account deletion, and verified demo login credentials before submission.",
    ],
    narrativeHeading: `Fast-Tracking ${shortName} Startups, Freelancers & Studios`,
    narrativeParagraphs: [
      `Android builders across ${loc.name} run into recurring friction outside code: virtual FX card rejections during $25 Play Console signup, up to 30-day Dun & Bradstreet entity delays against ${loc.dunsAuthority}, and strict regulatory flags around financial, health, or data collection apps.`,
      `Instead of losing 3–4 weeks to closed-testing drops or verification stalls, PlayLaunch audits your `.concat(
        "`.aab` on Day 0, designs high-conversion store graphics on Day 1, publishes cleanly in 2–3 days* from our established Organization Console, and transfers full ownership once your local receiving Play Console is ready in under 48 hours*."
      ),
    ],
    faqs: [
      {
        question: `Can developers in ${shortName} receive full ownership of the live Play Store app later?`,
        answer: `Yes. As long as your destination Play Console account in ${shortName} completes Google's standard identity verification and transfer checks (answer/6230247), PlayLaunch transfers full package ID, ratings, and install history in under 48 hours*.`,
      },
      {
        question: `What payment methods work with PlayLaunch from ${shortName}?`,
        answer: `Message +91 87896 01387 on WhatsApp for transparent USD or INR-equivalent scope quotes suited to international agencies, startups, and freelancers.`,
      },
    ],
    relatedLinks: [
      { label: "Compare: Testers Community vs PlayLaunch", href: "/compare/testerscommunity-vs-playlaunch", tag: "Compare" },
      { label: "App Ownership Transfer Service", href: "/app-ownership-transfer", tag: "<48h Transfer" },
      ...siblings,
    ],
  };
}

function buildIndustryRecord(ind: IndustryAsoRecord, idx: number): ProgrammaticPageData {
  const title = fitTitle(`ASO & Launch Guide for ${ind.name}`);
  const desc = fitDesc(
    `Play Store ASO checklist & launch guide for ${ind.name} (${ind.playCategory}): high-converting screenshots, permissions & keyword formulas.`
  );

  const siblings = [1, 2, 3].map((o) => {
    const s = INDUSTRY_RECORDS[(idx + o) % INDUSTRY_RECORDS.length];
    return { label: `ASO for ${s.name}`, href: `/aso-for/${s.slug}`, tag: s.playCategory };
  });

  return {
    kind: "aso-for",
    slug: ind.slug,
    path: `/aso-for/${ind.slug}`,
    hubPath: "/aso-for",
    hubLabel: "Industry ASO Blueprints",
    eyebrow: `Play Store Category · ${ind.playCategory}`,
    seoTitle: title,
    seoDescription: desc,
    h1: `Google Play ASO & Launch Blueprint for ${ind.name}`,
    intro: `Ranking ${ind.name} apps inside Google Play's "${ind.playCategory}" shelf demands crisp metadata without keyword-stuffing penalties, high-trust 1080p screenshots, and clean declarations for sensitive features.`,
    keywords: [
      `ASO for ${ind.name.toLowerCase()}`,
      ...ind.asoKeywords,
      `${ind.playCategory.toLowerCase()} play store listing optimization`,
    ],
    whatsappMessage: `Hi PlayLaunch! I want ASO assets and Play Store publishing for my ${ind.name} app.`,
    quickFacts: [
      { label: "Play Console Category", value: ind.playCategory },
      { label: "App Title Budget", value: "30 Characters Max" },
      { label: "Short Description", value: "80 Characters Max" },
      { label: "Creative Turnaround", value: "Day 1 Full ASO Kit" },
    ],
    tableTitle: `Conversion Architecture for ${ind.name}`,
    tableHeaders: ["Listing Element", "Recommended Pattern / Rule", "Review Compliance Standard"],
    tableRows: [
      ["App Title (30c)", ind.titleFormula, "Zero unattributed claims ('#1', 'Best') or competitor trademark misuse"],
      ["Short Description (80c)", ind.shortDescTemplate, "Pairs core user benefit with highest-volume search intent"],
      ["Sensitive Declarations", ind.sensitiveFlags.join(" · "), ind.policyWatchout],
      ["Target Keywords", ind.asoKeywords.join(", "), "Natural semantic integration inside 1,500–2,500 character long copy"],
    ],
    checklistTitle: `5-Frame Screenshot Storyboard for ${ind.name}`,
    checklist: [...ind.screenshotStoryboards, ind.policyWatchout],
    narrativeHeading: `Converting Play Store Search Traffic Into High-Retention Installs`,
    narrativeParagraphs: [
      `Publishing into Google Play's ${ind.playCategory} category with generic raw phone captures wastes 40–60% of organic search impressions. Users deciding in under 3 seconds scan your 512px icon, first two portrait screenshots, and 80-character short description simultaneously.`,
      `PlayLaunch pairs visual creative conversion design directly with compliance auditing. On Day 0 we check ${ind.sensitiveFlags[0]}, permissions, and demo credentials; on Day 1 we produce your custom store assets; and on Days 2–3* we launch via our Organization Console and hand over complete ownership in under 48 hours*.`,
    ],
    faqs: [
      {
        question: `What special Play Console policy risk affects ${ind.name} most often?`,
        answer: ind.policyWatchout,
      },
      {
        question: "Does PlayLaunch create custom icons, feature graphics, and screenshots for my app?",
        answer: "Yes. Every Launch and Premium engagement delivers a 512x512 icon, 1024x500 feature banner, annotated phone screenshots, and ASO copy tailored cleanly to your product.",
      },
    ],
    relatedLinks: [
      { label: "Play Store ASO Assets Service", href: "/aso-assets", tag: "ASO Kit" },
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
};

function buildPlaybookPair(fw: FrameworkRecord, stage: DeploymentStage, pairIdx: number, allPairs: Array<{ fw: FrameworkRecord; stage: DeploymentStage }>): ProgrammaticPageData {
  const slug = `${fw.slug}-${stage.slug}`;
  const fwLabel = `${fw.name}: ${stage.name}`.length > 56 && SHORT_FW_LABELS[fw.slug]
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
    quickFacts: [
      { label: "Framework", value: fw.name },
      { label: "Deployment Stage", value: stage.name },
      { label: "Play Console Area", value: stage.consoleArea },
      { label: "Target Launch", value: "2–3 Days* + <48h* Transfer" },
    ],
    tableTitle: `${fw.name} Technical Integration: ${stage.name}`,
    tableHeaders: ["Checkpoint", "Framework Output / Tooling", "Google Play Enforcement Standard"],
    tableRows: [
      ["Build Pipeline", `${fw.buildCommand} -> ${fw.outputPath}`, stage.consoleArea],
      ["Signing & API Policy", fw.api36Notes, stage.actionSteps[0]],
      ["Primary Rejection Risk", fw.commonRejections[pairIdx % fw.commonRejections.length], stage.criticalPitfall],
    ],
    codeBlock: {
      label: `${fw.name} Build & Signing Verification`,
      snippet: `${fw.buildCommand}\n# Artifact: ${fw.outputPath}\n# ${fw.signingHint}`,
    },
    checklistTitle: `Step-by-Step Execution (${fw.name} + ${stage.name})`,
    checklist: [...stage.actionSteps, fw.checklist[0], fw.checklist[2]],
    narrativeHeading: [
      `Solving ${stage.name} Friction in ${fw.name} Projects`,
      `How ${fw.name} Teams Clear ${stage.consoleArea} Reviews`,
      `Production Playbook: ${fw.name} × ${stage.name}`,
      `Pre-Submission QA for ${stage.name} (${fw.ecosystem})`,
    ][pairIdx % 4],
    narrativeParagraphs: [
      [
        `${stage.criticalPitfall} Across real ${fw.name} submissions audited at PlayLaunch, missing this check inside ${stage.consoleArea} adds unnecessary 3–14 day review loops.`,
        `When preparing ${indefiniteArticle(fw.name)} ${fw.name} release bundle (\`${fw.outputPath}\`), teams routinely overlook how ${stage.name.toLowerCase()} interacts with ${fw.api36Notes} inside ${stage.consoleArea}.`,
        `Play Store automated scanners inspect ${fw.language} artifacts specifically for ${fw.commonRejections[pairIdx % fw.commonRejections.length]}. Resolving this inside ${stage.consoleArea} upfront protects your release velocity.`,
        `Following ${fw.signingHint} while executing \`${stage.actionSteps[0]}\` keeps ${fw.name} updates compliant across Android 13–16 test tracks and production rollouts alike.`,
      ][pairIdx % 4],
      [
        `PlayLaunch eliminates that guesswork in a single flow: book an under-30-minute WhatsApp review, let our engineers audit your ${fw.name} bundle cleanly against Android 16 (API 36) and Data Safety rules, craft full ASO assets, launch in 2–3 days* via our verified Organization Play Console, and transfer full ownership to you in under 48 hours*.`,
        `Prefer hands-off execution? Send your ${fw.name} build to PlayLaunch: we run a Day 0 policy & manifest check targeting ${stage.consoleArea}, polish store screenshots and copy on Day 1, publish live via our Organization account in 2–3 days*, and transfer full app rights to your console in under 48 hours*.`,
        `Our launch team pairs deep ${fw.ecosystem} build diagnostics with store listing conversion design. Once ${stage.name} passes internal QA, we publish live on Google Play within 2–3 days* and execute an official Play Console app transfer in <48 hours*.`,
        `Skip slow back-and-forth rejection emails over ${stage.name}. In a 30-minute WhatsApp session we review your ${fw.outputPath} readiness, resolve ${fw.commonRejections[0].toLowerCase()}, publish under established Organization standing, and transfer ownership cleanly.`,
      ][pairIdx % 4],
    ],
    faqs: [
      {
        question: `What breaks most often during ${stage.name} on ${fw.name} apps?`,
        answer: `${stage.criticalPitfall} Additionally, ${fw.commonRejections[0].toLowerCase()}.`,
      },
      {
        question: `Can PlayLaunch handle ${stage.name} and launch my ${fw.name} app for me?`,
        answer: `Yes—we run a full Day 0 technical audit on your ${fw.name} build, resolve blockers upfront, publish via established Organization standing in 2–3 days*, and transfer ownership in <48h*.`,
      },
    ],
    relatedLinks: [
      { label: `All ${fw.name} Deployment Rules`, href: `/deploy/${fw.slug}`, tag: fw.name },
      { label: "App Audit Before Submission", href: "/app-audit", tag: "Service" },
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
    intro: `Launching ${ind.name} apps across ${loc.name} pairs category-specific Play Store requirements (${ind.sensitiveFlags[0]}) with regional Play Console rules (${loc.paymentRailNote.split(".")[0]} and ${loc.dunsAuthority}).`,
    keywords: [
      `publish ${ind.name.toLowerCase()} app ${shortNameSafe(shortLoc)}`,
      `${ind.asoKeywords[0]} ${shortNameSafe(shortLoc)}`,
      `google play ${ind.playCategory.toLowerCase()} ${shortNameSafe(shortLoc)}`,
    ],
    whatsappMessage: `Hi PlayLaunch! I want to launch my ${ind.name} app in ${shortLoc} and book a 30-min call.`,
    quickFacts: [
      { label: "Target Market", value: shortLoc },
      { label: "Play Store Shelf", value: ind.playCategory },
      { label: "Local Currency / Rail", value: loc.currency },
      { label: "Launch + Transfer", value: "2–3 Days* / <48h*" },
    ],
    tableTitle: `Compliance & GTM Matrix: ${ind.name} (${shortLoc})`,
    tableHeaders: ["Requirement Layer", `${shortLoc} Market Reality`, "Play Store Category Spec"],
    tableRows: [
      ["Verification & Entity", loc.dunsAuthority, `Mandatory ${ind.playCategory} disclosures`],
      ["Payments & Fee Setup", loc.paymentRailNote, ind.sensitiveFlags.join(" · ")],
      ["Regulatory / Policy Watch", loc.complianceFocus, ind.policyWatchout],
      ["Store Metadata & ASO", loc.merchantNote, `Title Formula: "${ind.titleFormula}"`],
    ],
    checklistTitle: `${ind.name} Pre-Launch Checklist for ${shortLoc}`,
    checklist: [
      loc.complianceFocus,
      ind.policyWatchout,
      `Optimize screenshots following: ${ind.screenshotStoryboards.slice(0, 3).join(" -> ")}`,
      loc.timezoneOffsetNote,
    ],
    narrativeHeading: [
      `Why ${ind.name} Founders in ${shortLoc} Choose Org Console Launches`,
      `Launching Compliant ${ind.name} Releases Across ${shortLoc} (${loc.currency})`,
      `Beating Play Console Bottlenecks for ${ind.name} in ${shortLoc}`,
      `Regional Go-to-Market: ${ind.playCategory} Apps in ${shortLoc}`,
    ][pairIdx % 4],
    narrativeParagraphs: [
      [
        `${ind.playCategory} apps targeting ${shortLoc} (${loc.currency}) frequently trigger extra Play Console verification requests around ${ind.sensitiveFlags[0]}. Running 14-day closed testing strictly on a new personal account often stalls momentum before launch.`,
        `In ${shortLoc}, builders shipping ${ind.name.toLowerCase()} software face both ${loc.dunsAuthority} verification steps and strict ${ind.playCategory} policy enforcement (${ind.policyWatchout}). Preparing localized metadata like "${ind.titleFormula}" early avoids metadata rejections.`,
        `Deploying ${ind.name.toLowerCase()} solutions for ${loc.name} users demands clear Data Safety declarations for ${ind.sensitiveFlags[0]}, tested checkout flows (${loc.paymentRailNote.split(".")[0]}), and screenshots highlighting ${ind.asoKeywords[0]}.`,
        `Across ${shortLoc} startups launching inside ${ind.playCategory}, the biggest delay comes from unverified console accounts combined with undeclared permissions. Coordinating review timing (${loc.timezoneOffsetNote}) and store compliance together keeps releases predictable.`,
      ][pairIdx % 4],
      [
        `PlayLaunch handles end-to-end execution for ${shortLoc} builders: Day 0 App Audit checking both ${ind.playCategory} SDK permissions and local disclosures, Day 1 ASO creative production, live publishing in 2–3 days*, and complete official ownership transfer in under 48 hours*.`,
        `With PlayLaunch, ${shortLoc} teams go live without wrestling ${loc.dunsAuthority.split(" ")[0]} queues alone. Our Organization Console launches compliant ${ind.name.toLowerCase()} builds targeting 2–3 days* with bespoke ASO visuals (${ind.screenshotStoryboards[0]}) and full ownership transfer afterward.`,
        `From pre-launch binary auditing to ASO copywriting around "${ind.asoKeywords[0]}", PlayLaunch gives ${shortLoc} developers a faster, transparent path onto Google Play—plus optional ready-to-deploy templates starting at ₹4,999* if you are still building.`,
        `Book a <30-min WhatsApp session (+91 87896 01387) to review your ${ind.name.toLowerCase()} build for ${shortLoc}. We verify policy readiness on Day 0, produce store assets on Day 1, publish live in 2–3 days*, and hand over full Play Console control in <48 hours*.`,
      ][pairIdx % 4],
    ],
    faqs: [
      {
        question: `Does PlayLaunch also build ready-to-launch ${ind.name.toLowerCase()} apps for ${shortLoc}?`,
        answer: `Yes! Browse our 200+ Website, SaaS & Mobile App Catalogue starting at ₹999 (websites) and ₹4,999 (mobile apps), with <1-day* express options for scoped ready templates alongside Play Store launch support.`,
      },
      {
        question: `How does ${loc.dunsAuthority.split(" ")[0]} entity setup affect app launches in ${shortLoc}?`,
        answer: `${loc.dunsAuthority} verification can take weeks; publishing initially through PlayLaunch's established Organization Console keeps your go-live on track in 2–3 days* before transferring to your verified account in <48h*.`,
      },
    ],
    relatedLinks: [
      { label: `${shortLoc} Developer Desk`, href: `/launch-desk/${loc.slug}`, tag: loc.currency },
      { label: `${ind.name} ASO Guide`, href: `/aso-for/${ind.slug}`, tag: ind.playCategory },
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
