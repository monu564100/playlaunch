import { SITE_URL } from "@/config/site";

export interface RegionConfig {
  slug: string;
  countryName: string;
  countryCode: string;
  hreflang: string;
  cityFocus: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  heroImage: string;
  ogImage: string;
  keywords: string[];
  localContext: {
    heading: string;
    summary: string;
    points: Array<{ title: string; detail: string }>;
  };
  pricingSummary: Array<{
    tier: string;
    usdEstimate: string;
    inrReference: string;
    includes: string;
  }>;
  faqs: Array<{ question: string; answer: string }>;
  whatsappMessage: string;
}

export const REGION_CONFIGS: RegionConfig[] = [
  {
    slug: "publish-app-nigeria",
    countryName: "Nigeria",
    countryCode: "NG",
    hreflang: "en-NG",
    cityFocus: "Lagos & Abuja",
    seoTitle: "Publish App on Google Play Nigeria (<48h) | PlayLaunch",
    seoDescription:
      "Launch Android apps on Google Play from Nigeria in 2–3 days*. Audit, ASO assets, org publishing & <48h console transfer. Transparent USD pricing.",
    h1: "Publish Your App on Google Play from Nigeria in 2–3 Days*",
    eyebrow: "Nigeria · Lagos & Abuja Android Launch Desk",
    intro:
      "Skip the 14-day personal tester wait and international card registration headaches. PlayLaunch audits your build for CBN/fintech policy readiness, crafts ASO assets, launches live in 2–3 days*, and transfers complete Play Console ownership to your account in under 48 hours*.",
    heroImage: "/images/regions/publish-app-nigeria-960.webp",
    ogImage: "/og/publish-app-nigeria.png",
    keywords: [
      "publish app on Google Play Nigeria",
      "Google Play developer account Nigeria",
      "Play Store publishing service Lagos",
      "transfer app to Play Console Nigeria",
      "Android app launch agency Nigeria",
    ],
    localContext: {
      heading: "Built for Nigerian Founders, Fintech Builders & Agencies",
      summary:
        "Google Play officially supports Nigerian developer registration ($25) and USD wire merchant payouts, yet real launches stall on local card FX caps, fintech/lending compliance proofs, and 12-tester personal account blocks.",
      points: [
        {
          title: "No 14-Day Personal Tester Bottleneck",
          detail:
            "New individual Play Console accounts created after Nov 13, 2023 must hold 12 testers for 14 days. Our verified organization console launches live cleanly in 2–3 days* before transferring to yours.",
        },
        {
          title: "Fintech, Lending & Permission Audits",
          detail:
            "Nigerian payment and financial apps face strict Play Console licensing and Data Safety scrutiny. We audit merged manifests, SMS/call-log alternatives, and CBN disclosures upfront.",
        },
        {
          title: "Dual USD & INR-Benchmarked Scope",
          detail:
            "Get clear project pricing quoted upfront on WhatsApp with flexible USD / international settlement options—plus clean official transfer instructions when your console is verified.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release Assistance",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ equivalent scope",
        includes: "Pre-submission check, metadata upload, Data Safety & release guidance",
      },
      {
        tier: "Full 4-Step Express Launch + Transfer",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "Custom Audit + ASO + Publish + <48h Transfer",
        includes: "Deep API 36 audit, custom icon/1024x500 banner/screenshots, live launch & ownership transfer",
      },
      {
        tier: "Prebuilt Express Websites & Apps (<1 Day*)",
        usdEstimate: "From $15 / $69 USD*",
        inrReference: "₹999 Website / ₹4,999+ App base",
        includes: "Rapid deployment of ecommerce, quick-delivery, or business templates",
      },
    ],
    faqs: [
      {
        question: "Can Nigerian developers receive full Play Console ownership after PlayLaunch publishes?",
        answer:
          "Yes. Once your active Nigerian Play Console account completes Google's $25 registration and ID verification (including USD merchant profile if monetizing), we initiate Google's official transfer so package ID, ratings, reviews, and installs move to your console in under 48 hours*.",
      },
      {
        question: "Does PlayLaunch review financial or VTU/lending apps built in Nigeria?",
        answer:
          "We audit every Android binary upfront for Play Developer Program compliance, Data Safety accuracy, and restricted permission removal. Regulated personal lending or banking apps must still hold valid Nigerian regulatory authorization as required by Google Play.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I am launching an Android app from Nigeria and want to discuss your 4-step Play Store publishing & <48h ownership transfer.",
  },
  {
    slug: "publish-app-pakistan",
    countryName: "Pakistan",
    countryCode: "PK",
    hreflang: "en-PK",
    cityFocus: "Lahore, Karachi & Islamabad",
    seoTitle: "Publish App on Google Play Pakistan | PlayLaunch",
    seoDescription:
      "Skip 14-day closed testing blocks in Pakistan. Pre-launch app audit, ASO creatives, 2–3 day* Play Store launch & <48h ownership transfer via WhatsApp.",
    h1: "Publish Your App on Google Play from Pakistan in 2–3 Days*",
    eyebrow: "Pakistan · Lahore, Karachi & Islamabad Launch Desk",
    intro:
      "Helping Pakistani software houses, indie developers, and Fiverr/Upwork freelancers ship client Android apps to Google Play cleanly—combining upfront API 36 compliance audits, ASO graphics, fast launch in 2–3 days*, and full console ownership transfer in under 48 hours*.",
    heroImage: "/images/regions/publish-app-pakistan-960.webp",
    ogImage: "/og/publish-app-pakistan.png",
    keywords: [
      "publish app on Google Play Pakistan",
      "Play Store publishing service Pakistan",
      "Google Play developer account Pakistan",
      "Android app publishing agency Lahore Karachi",
      "transfer Play Console app Pakistan",
    ],
    localContext: {
      heading: "Designed for Pakistani Dev Studios, Startups & Freelancers",
      summary:
        "Google Play supports developer registration across Pakistan, yet studios and solo coders lose weeks to international card holds, D-U-N-S organization queues, and the 12-tester personal account closed-testing lock.",
      points: [
        {
          title: "White-Label Friendly for Agencies & Freelancers",
          detail:
            "Finish your Flutter or React Native sprint on time—let us handle the client ASO screenshots, Data Safety audit, Play Store go-live, and clean transfer straight into your client's Play Console.",
        },
        {
          title: "API 36 & AdMob / SDK Data Safety Checks",
          detail:
            "Many apps built in Lahore and Karachi ship AdMob, Firebase, or OneSignal plugins without matching Data Safety forms. We inspect every dependency before submission.",
        },
        {
          title: "Monetization & Merchant Verification Awareness",
          detail:
            "Payout and merchant registration eligibility can vary across regional banking setups; we confirm your receiving account status clearly before scheduling transfer.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release Assistance",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ equivalent scope",
        includes: "AAB check, store listing configuration & compliance form review",
      },
      {
        tier: "Complete Launch (Audit + ASO + Publish + Transfer)",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "2–3 Days* Live + <48h Transfer*",
        includes: "Full manifest audit, icon/banner/screenshot kit, live launch & ownership transfer",
      },
      {
        tier: "Prebuilt Express Websites & Apps (<1 Day*)",
        usdEstimate: "From $15 / $69 USD*",
        inrReference: "₹999 Website / ₹4,999+ App base",
        includes: "Tested ecommerce, booking, quick-commerce & SaaS foundations",
      },
    ],
    faqs: [
      {
        question: "Can freelancers in Pakistan transfer a live client app directly to an overseas client's Play Console?",
        answer:
          "Yes. Once the client's receiving Play Console account (US, UK, UAE, EU, or Pakistan) is verified and active, Google Play's official transfer workflow moves the app, reviews, and package ID into their account in under 48 hours*.",
      },
      {
        question: "Do you handle the mandatory Android 16 (API 36) and Data Safety checks?",
        answer:
          "Every engagement starts with a complete pre-submission audit inspecting targetSdk 36, merged AndroidManifest permissions, Privacy Policy URL health, and Data Safety declarations.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I want to publish an Android app from Pakistan and book a quick 30-min onboarding call.",
  },
  {
    slug: "publish-app-bangladesh",
    countryName: "Bangladesh",
    countryCode: "BD",
    hreflang: "en-BD",
    cityFocus: "Dhaka & Chattogram",
    seoTitle: "Publish App on Google Play Bangladesh | PlayLaunch",
    seoDescription:
      "Fast Google Play publishing for Bangladesh devs & studios. Compliance audit, ASO assets, org publishing in 2–3 days* & full Play Console transfer (<48h).",
    h1: "Publish Your App on Google Play from Bangladesh in 2–3 Days*",
    eyebrow: "Bangladesh · Dhaka & Chattogram Launch Desk",
    intro:
      "Built for Bangladeshi mobile studios, SaaS teams, and indie app creators who need reliable Play Console publishing without card endorsement delays, 14-day closed testing stalls, or surprise Data Safety rejections.",
    heroImage: "/images/regions/publish-app-bangladesh-960.webp",
    ogImage: "/og/publish-app-bangladesh.png",
    keywords: [
      "publish app on Google Play Bangladesh",
      "Google Play publishing service Dhaka",
      "Google Play developer account Bangladesh",
      "Play Store ASO and publishing Bangladesh",
    ],
    localContext: {
      heading: "Supporting Dhaka & Chattogram Mobile Creators",
      summary:
        "Google Play supports Bangladesh developer registration and USD wire merchant payouts, yet international card passport-endorsement steps and post-2023 testing barriers frequently hold back releases.",
      points: [
        {
          title: "Launch Now While Your Console Completes Verification",
          detail:
            "Start with a pre-submission AAB audit, ship live through our established organization Play Console in 2–3 days*, and transfer ownership in under 48 hours* once your verified console is ready.",
        },
        {
          title: "Clean Dual-Script Typography Check (API 36)",
          detail:
            "Android 16 enforces readable line spacing across non-Latin scripts. Our audit verifies UI clipping, edge-to-edge system bars, and back gestures cleanly.",
        },
        {
          title: "ASO Storefront Crafted for Global & Local Installs",
          detail:
            "Upgrade plain screen captures into bold 512×512 icons, 1024×500 feature graphics, and benefit-led screenshots tailored to boost store conversion.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release Assistance",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ equivalent scope",
        includes: "Store setup, content questionnaires & release upload assistance",
      },
      {
        tier: "Complete 4-Step Publishing + Ownership Transfer",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "2–3 Days* Live + <48h Transfer*",
        includes: "Full audit, custom ASO assets, verified org launch & console transfer",
      },
      {
        tier: "Prebuilt Express Websites & Apps (<1 Day*)",
        usdEstimate: "From $15 / $69 USD*",
        inrReference: "₹999 Website / ₹4,999+ App base",
        includes: "Rapid ecommerce, delivery, booking, education & utility stacks",
      },
    ],
    faqs: [
      {
        question: "What do I need to receive app ownership into my Bangladesh Play Console account?",
        answer:
          "You need an active, identity-verified Google Play Console account in good standing, your Developer Account ID, and the $25 registration Transaction ID from payments.google.com (plus an active merchant profile if your app is paid or uses IAPs).",
      },
      {
        question: "How long does the PlayLaunch WhatsApp onboarding call take?",
        answer:
          "Our scope discovery chat or call takes under 30 minutes—enough to inspect your build status, confirm deliverables, and lock pricing.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I am building an app in Bangladesh and want to get it audited and live on Google Play fast.",
  },
  {
    slug: "publish-app-philippines",
    countryName: "Philippines",
    countryCode: "PH",
    hreflang: "en-PH",
    cityFocus: "Manila & Cebu",
    seoTitle: "Publish App on Google Play Philippines | PlayLaunch",
    seoDescription:
      "Launch Android apps in the Philippines in 2–3 days*. Full Play Console audit, ASO store kit & <48h official ownership transfer. Book a 30-min call.",
    h1: "Publish Your App on Google Play in the Philippines in 2–3 Days*",
    eyebrow: "Philippines · Manila & Cebu Android Launch Desk",
    intro:
      "Fast, policy-checked Google Play publishing for startups, SMEs, and remote engineering studios across Manila and Cebu. Get an upfront technical audit, conversion-focused ASO creatives, live distribution in 2–3 days*, and full console ownership transfer in under 48 hours*.",
    heroImage: "/images/regions/publish-app-philippines-960.webp",
    ogImage: "/og/publish-app-philippines.png",
    keywords: [
      "publish app on Google Play Philippines",
      "Google Play publishing service Manila",
      "Android app launch agency Philippines",
      "Play Store ASO service Philippines",
    ],
    localContext: {
      heading: "Built for Fast-Moving Philippine Startups & Studios",
      summary:
        "With full Google Play developer and local merchant support in the Philippines, the biggest slowdown is rarely the idea—it is clearing Google's 14-day personal closed-test gate and avoiding Data Safety rejections.",
      points: [
        {
          title: "Launch Commercial Apps Without Waiting Weeks",
          detail:
            "Instead of stalling client demos for DTI/SEC D-U-N-S processing or 12 closed testers, launch via our verified organization console and transfer cleanly when yours clears.",
        },
        {
          title: "Store Creatives That Win Organic Search",
          detail:
            "We deliver 512×512 store icons, opaque 1024×500 banners, annotated 9:16 screenshots, and localized English/Tagalog keyword structure.",
        },
        {
          title: "Reviewer Login & Webhook Verification",
          detail:
            "Apps using phone OTP, Maya/GCash flows, or subscription paywalls pass review cleanly only when App Access demo instructions work seamlessly.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release Assistance",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ equivalent scope",
        includes: "Store listing configuration, policy forms & release verification",
      },
      {
        tier: "End-to-End 4-Step Launch + Ownership Transfer",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "2–3 Days* Live + <48h Transfer*",
        includes: "Compliance audit, ASO asset suite, live publishing & official Play Console transfer",
      },
      {
        tier: "Express Websites & Delivery Apps (<1 Day*)",
        usdEstimate: "From $15 / $69 USD*",
        inrReference: "₹999 Website / ₹4,999+ App base",
        includes: "Quick-commerce, food delivery, booking, and SME digital storefronts",
      },
    ],
    faqs: [
      {
        question: "Will our reviews and downloads stay intact when you transfer the app to our Philippine Play Console?",
        answer:
          "Yes. Google Play's official developer-to-developer transfer preserves your application ID, store copy, graphics, cumulative installs, ratings, and user reviews completely intact.",
      },
      {
        question: "Can PlayLaunch design our Play Store screenshots if we only have the APK/AAB?",
        answer:
          "Yes. Our ASO team captures and frames high-resolution screens from your build, adding benefit captions, custom 1024×500 feature art, and keyword-optimized copy.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I am launching an Android app in the Philippines and want to schedule a 30-min WhatsApp call.",
  },
  {
    slug: "publish-app-uae",
    countryName: "United Arab Emirates",
    countryCode: "AE",
    hreflang: "en-AE",
    cityFocus: "Dubai & Abu Dhabi",
    seoTitle: "Publish App on Google Play UAE & Dubai | PlayLaunch",
    seoDescription:
      "Express Google Play launch & <1 day* website/app builds for UAE & Dubai startups. Audit, ASO, 2–3 day* publishing & full ownership transfer.",
    h1: "Publish Your App on Google Play in UAE & Dubai in 2–3 Days*",
    eyebrow: "UAE · Dubai & Abu Dhabi Express Launch Desk",
    intro:
      "Built for Dubai and Abu Dhabi founders, D2C brands, and quick-commerce operators who want enterprise-grade quality without slow multi-month agency retainers. Audit, studio ASO visuals, live Play Store launch in 2–3 days*, and complete Play Console transfer in under 48 hours*.",
    heroImage: "/images/regions/publish-app-uae-960.webp",
    ogImage: "/og/publish-app-uae.png",
    keywords: [
      "publish app on Google Play UAE",
      "app publishing service Dubai",
      "Play Store launch agency UAE",
      "quick commerce app development Dubai",
      "express website and mobile app Dubai",
    ],
    localContext: {
      heading: "Faster Execution Than Traditional Dubai Dev Agencies",
      summary:
        "Most UAE agencies quote $10,000+ timelines just to ship an MVP or clear store review. PlayLaunch delivers reusable-foundation builds (<1 day* express ready), compliance audits, and Play Console handoff cleanly.",
      points: [
        {
          title: "D-U-N-S & Free-Zone Trade License Delays Solved",
          detail:
            "While awaiting Dun & Bradstreet database syncing for your Dubai mainland or free-zone entity, go live in 2–3 days* through our established org console and transfer once ready.",
        },
        {
          title: "Quick-Commerce Speed (Delivery Stack Ready)",
          detail:
            "Need grocery, pharmacy, restaurant, or concierge courier apps engineered for sub-hour local dispatch? Explore our hyperlocal quick-delivery stacks with live rider tracking.",
        },
        {
          title: "Bilingual Storefront & API 36 Compliance",
          detail:
            "Ensure English & Arabic RTL store copy, privacy disclosures, and payment/Apple/Google Pay flows align with regional laws and Play Policy rules.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release & Compliance Desk",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ benchmarked scope",
        includes: "App Audit, Data Safety sync, store submission & review coordination",
      },
      {
        tier: "Priority Audit + ASO + Go-Live + Transfer",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "2–3 Days* Live + <48h Transfer*",
        includes: "Full engineering compliance audit, custom ASO pack & official corporate transfer",
      },
      {
        tier: "Express Quick-Commerce & Business Stacks",
        usdEstimate: "Prebuilt from <1 Day*",
        inrReference: "From ₹999 Web / ₹4,999+ App / Custom UAE Bundle",
        includes: "Customer app, driver app, WhatsApp checkout & admin panel",
      },
    ],
    faqs: [
      {
        question: "Can Dubai startups retain 100% IP and ownership after using PlayLaunch?",
        answer:
          "Absolutely. All source code, package identifiers, and trademarks remain strictly yours, and once your UAE company Play Console verifies, ownership transfers completely to your account in under 48 hours*.",
      },
      {
        question: "Do you also support fast website + Android app bundles for UAE D2C brands?",
        answer:
          "Yes. Check our Service Catalogue (/services) for ecommerce websites, quick-commerce grocery apps, booking platforms, and CRM/SaaS dashboards.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We are based in the UAE and want fast Google Play publishing / app delivery support.",
  },
  {
    slug: "publish-app-kenya",
    countryName: "Kenya",
    countryCode: "KE",
    hreflang: "en-KE",
    cityFocus: "Nairobi & Mombasa",
    seoTitle: "Publish App on Google Play Kenya & Nairobi | PlayLaunch",
    seoDescription:
      "Publish Android & fintech apps from Kenya in 2–3 days* without policy traps. App audit, ASO assets, org console release & <48h ownership transfer.",
    h1: "Publish Your App on Google Play from Kenya in 2–3 Days*",
    eyebrow: "Kenya · Nairobi Silicon Savannah Launch Desk",
    intro:
      "Helping Kenyan startups, agri-tech platforms, and fintech innovators in Nairobi launch cleanly on Google Play. Get a thorough permission and Data Safety audit, store-ready ASO visuals, live release in 2–3 days*, and full ownership transfer in under 48 hours*.",
    heroImage: "/images/regions/publish-app-kenya-960.webp",
    ogImage: "/og/publish-app-kenya.png",
    keywords: [
      "publish app on Google Play Kenya",
      "Google Play developer account Nairobi",
      "Play Store publishing service Kenya",
      "Android app launch Nairobi",
    ],
    localContext: {
      heading: "Supporting Nairobi Builders & Fast-Growing East African Apps",
      summary:
        "Google Play supports developer and merchant accounts in Kenya, while fintech/credit apps and personal developer accounts face strict policy and 14-day closed-testing hurdles.",
      points: [
        {
          title: "Pre-Audit for Financial, M-Pesa & Permission Flows",
          detail:
            "Apps integrating SMS parsing, contacts, or financial workflows trigger automated rejections unless declared cleanly. We inspect merged manifests and replace risky permissions upfront.",
        },
        {
          title: "Clear Reviewer Demo Flows for Phone / PIN Logins",
          detail:
            "We help structure non-expiring demo reviewer credentials inside Play Console App Access so Google testers inspect every workflow seamlessly.",
        },
        {
          title: "Smooth Organization Ownership Transfer",
          detail:
            "Ship on schedule without waiting months on verification backlog, then transfer the live listing, users, and package name directly into your Kenyan console.",
        },
      ],
    },
    pricingSummary: [
      {
        tier: "Play Store Release Assistance",
        usdEstimate: "From $39 USD*",
        inrReference: "₹2,999+ equivalent scope",
        includes: "Compliance form check, AAB release upload & store listing setup",
      },
      {
        tier: "Full 4-Step Publishing + <48h Transfer",
        usdEstimate: "Scoped on 30-min call",
        inrReference: "2–3 Days* Live + <48h Transfer*",
        includes: "API 36 audit, custom icon/screenshots, live org launch & official console handoff",
      },
      {
        tier: "Prebuilt Websites & Vertical Apps (<1 Day*)",
        usdEstimate: "From $15 / $69 USD*",
        inrReference: "₹999 Website / ₹4,999+ App base",
        includes: "Agri-tech, transport logistics, booking & ecommerce solutions",
      },
    ],
    faqs: [
      {
        question: "Do Kenyan financial or SACCO apps need extra compliance checks before Google Play submission?",
        answer:
          "Yes. Google Play requires valid regional licensing documentation (such as CBK digital credit provider approvals where applicable) alongside strict limits on restricted permissions like READ_SMS or READ_CALL_LOG. Our audit surfaces every blocker before upload.",
      },
      {
        question: "Can we speak directly with PlayLaunch engineers before paying?",
        answer:
          "Yes. Every engagement begins with an under-30-minute discovery call or chat on WhatsApp (+91 87896 01387) to confirm build readiness and transparent scope.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I am launching an Android app from Kenya and want to book a quick 30-min onboarding call.",
  },
];

export function getRegionBySlug(slug: string): RegionConfig | undefined {
  return REGION_CONFIGS.find((r) => r.slug === slug);
}

export function getRegionalHreflangCluster(): Record<string, string> {
  const cluster: Record<string, string> = {
    "en-IN": `${SITE_URL}/`,
    en: `${SITE_URL}/`,
    "x-default": `${SITE_URL}/`,
  };
  for (const r of REGION_CONFIGS) {
    cluster[r.hreflang] = `${SITE_URL}/${r.slug}`;
  }
  return cluster;
}
