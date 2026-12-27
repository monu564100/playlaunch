export const SITE_URL = "https://www.playlaunch.space";
export const WHATSAPP_NUMBER = "+918789601387";
export const WHATSAPP_DIGITS = "918789601387";
export const WHATSAPP_DISPLAY = "+91 87896 01387";

// TODO: Set your real Google Analytics 4 Measurement ID (e.g., "G-XXXXXXXXXX") when ready
export const GA4_MEASUREMENT_ID = "";

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ??
    "Hi PlayLaunch! I want to launch my app on Google Play. App name: ___ . Can we do a quick 30-min call?";
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;
}

export const siteConfig = {
  brand: {
    name: "PlayLaunch",
    domain: "playlaunch.space",
    url: SITE_URL,
    tagline:
      "Target 2–3 Days* to Go Live on Google Play. Full Ownership Transfer After Review.",
    // TODO: Replace with your verified business support email address
    email: "hello@playlaunch.space",
    // TODO: Replace with your registered business/legal entity name and city
    legalEntity: "PlayLaunch",
    locationNote: "Bengaluru, India · Serving Android builders worldwide",
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: WHATSAPP_DISPLAY,
    defaultWhatsappMessage:
      "Hi PlayLaunch! I want to launch my app on Google Play. App name: ___ . Can we do a quick 30-min call?",
    disclaimer:
      "PlayLaunch is an independent service and is not affiliated with Google. Google Play is a trademark of Google LLC.",
    timelineFootnote:
      "Target 2 to 3 days after audit; Google review can take up to 7 days or longer. Ownership transfer typically completes in under 48 hours once Google reviews and approves the transfer.",
  },

  whatsappMessages: {
    navbar:
      "Hi PlayLaunch! I want to launch my app on Google Play. App name: ___ . Can we do a quick 30-min call?",
    hero:
      "Hi PlayLaunch! I want to publish my Android app on Google Play in 2–3 days and transfer ownership. Can we book a quick 30-min call?",
    howItWorks:
      "Hi PlayLaunch! I reviewed your 4-step launch workflow and want to start with an app audit. App name: ___",
    ownership:
      "Hi PlayLaunch! I have questions about publishing through PlayLaunch and transferring ownership to my Play Console.",
    services:
      "Hi PlayLaunch! I want help with app audit, ASO assets, and Play Store publishing. Let's talk.",
    aso:
      "Hi PlayLaunch! I need ASO-ready Play Store screenshots, icon, feature graphic, and descriptions for my app.",
    packageStarter:
      "Hi PlayLaunch! Please share a quote for the Starter launch package. App name: ___",
    packageLaunch:
      "Hi PlayLaunch! Please share a quote for the Launch package (Audit + ASO + Publishing + Ownership Transfer). App name: ___",
    packagePremium:
      "Hi PlayLaunch! Please share a quote for the Premium agency/priority package. App name: ___",
    faq:
      "Hi PlayLaunch! I have a quick question about launching my app on Google Play.",
    finalCta:
      "Hi PlayLaunch! Ready for my 30-minute onboarding call to finalize my Google Play launch today.",
    floating:
      "Hi PlayLaunch! I want to launch my app on Google Play. Can we chat?",
  },

  navigation: [
    { label: "Services", href: "/#services" },
    { label: "Catalogue", href: "/services" },
    { label: "3D Kiosk", href: "/kiosk" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Blog", href: "/blog" },
    { label: "Guides", href: "/guides" },
    { label: "News", href: "/news" },
    { label: "Tech", href: "/tech" },
    { label: "FAQ", href: "/#faq" },
  ],

  hero: {
    eyebrow: "Google Play Launch & Ownership Transfer Service",
    headline: "Launch Your App on Google Play in 2–3 Days*. Own It After Review.",
    subheading:
      "Day 0 compliance audit, ASO-ready store assets, live publishing from an established Organization Play Console (target 2–3 days after audit; Google review can take up to 7+ days), and full ownership transfer once Google processes it.",
    primaryCta: "Book on WhatsApp",
    secondaryCta: "See how it works",
    trustChips: [
      "Audit first",
      "ASO-optimized assets",
      "100% ownership transferred",
      "Under 30-min onboarding call",
    ],
    floatingBadges: [
      { label: "App approved", tone: "emerald" as const },
      { label: "Live on Google Play", tone: "blue" as const },
      { label: "Ownership transferred", tone: "violet" as const },
    ],
    image: {
      src: "/images/hero-phone.webp",
      alt: "3D isometric smartphone mockup showing a live Google Play style app listing with approval and launch badges",
    },
  },

  // TODO: Replace or extend these target SLA numbers with verified historical launch metrics (e.g., total apps shipped, approval rate) once published.
  stats: [
    {
      id: "launch-window",
      prefix: "2–",
      value: 3,
      suffix: " Days",
      label: "Target Go-Live Window*",
      sublabel: "After audit sign-off",
    },
    {
      id: "transfer-window",
      prefix: "< ",
      value: 48,
      suffix: " Hrs*",
      label: "Target Transfer Handoff*",
      sublabel: "After Google reviews transfer",
    },
    {
      id: "onboarding-call",
      prefix: "< ",
      value: 30,
      suffix: " Min",
      label: "WhatsApp Discovery Call",
      sublabel: "Scope & launch deal finalized fast",
    },
    {
      id: "ownership-retained",
      prefix: "",
      value: 100,
      suffix: "%",
      label: "Console Ownership Retained",
      sublabel: "Full app control transferred to you",
    },
  ],

  problems: {
    eyebrow: "The Bottleneck",
    title: "Why launching on Play Store is painful",
    subtitle:
      "Most Android builds stall right before the finish line due to avoidable compliance traps and weak store presentation.",
    nextStepLabel: "Avoid these blockers on WhatsApp",
    items: [
      {
        id: "rejections",
        icon: "ShieldAlert" as const,
        title: "Sudden Policy Rejections",
        description:
          "Missing Privacy Policy disclosures, mismatched Data Safety declarations, or flagged SDK permissions trigger immediate rejections.",
      },
      {
        id: "confusion",
        icon: "FileWarning" as const,
        title: "Play Console Policy Confusion",
        description:
          "Vague Google Play review notices, closed-testing requirements, and target API level mandates waste weeks of engineering time.",
      },
      {
        id: "weak-listings",
        icon: "ImageOff" as const,
        title: "Weak Store Listings",
        description:
          "Raw unstyled screenshots, generic app icons, and unresearched descriptions kill install conversion before users even try your app.",
      },
      {
        id: "delays",
        icon: "ClockAlert" as const,
        title: "Costly Launch Delays",
        description:
          "Repeated review loops push back marketing campaigns, product demos, investor milestones, and revenue launches.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "4-Step Launch Pipeline",
    title: "From raw AAB to live Play Store app — then transferred to you",
    subtitle:
      "A clear, repeatable workflow designed to take the compliance risk and store design workload off your plate.",
    steps: [
      {
        step: "01",
        id: "audit",
        title: "Audit",
        badge: "Day 0",
        summary: "Deep pre-submission compliance & technical check before touching Play Console.",
        image: "/images/step-audit.webp",
        imageAlt:
          "3D isometric illustration of a magnifying lens inspecting an app audit checklist and security shield",
        checklist: [
          "Google Play policy compliance & target API level verification",
          "Crash, ANR, and build readiness review on release AAB",
          "Sensitive permissions, Privacy Policy & Data Safety mapping",
          "Content rating questionnaire & rejection-risk check",
        ],
      },
      {
        step: "02",
        id: "aso",
        title: "ASO Assets",
        badge: "Day 1",
        summary: "High-engagement Google Play creatives and keyword-rich store listing copy.",
        image: "/images/step-aso.webp",
        imageAlt:
          "3D isometric illustration of fanned mobile app screenshots, app icon tile, and feature graphic",
        checklist: [
          "Crisp 512x512 store icon polish & 1024x500 feature graphic",
          "High-converting annotated Android screenshot set",
          "Search-indexed short & long description with target keywords",
          "Promo video thumbnail & store metadata alignment",
        ],
      },
      {
        step: "03",
        id: "go-live",
        title: "Live on Google Play",
        badge: "2–3 Days*",
        summary: "Published live from our established Play Console account with guided review handling.",
        image: "/images/step-golive.webp",
        imageAlt:
          "3D isometric illustration of a mint and blue rocket launching upward from a smartphone",
        checklist: [
          "Store listing, release track & country targeting configured",
          "App content declarations & review notes submitted cleanly",
          "Published through our established Play Console account",
          "Target live availability on Google Play in 2–3 days*",
        ],
      },
      {
        step: "04",
        id: "transfer",
        title: "Ownership Transfer",
        badge: "Target <48h* Post-Review",
        summary: "Full app ownership transferred cleanly to your own Google Play Console account once Google processes it.",
        image: "/images/step-transfer.webp",
        imageAlt:
          "3D isometric illustration of a key transferring across two frosted console containers with a padlock",
        checklist: [
          "Initiated once your Play Console account is verified and ready",
          "Official Google Play Console app transfer request submitted",
          "All store assets, reviews & app identity remain intact",
          "Typically completes in <48h* once Google verifies the transfer",
        ],
      },
    ],
    finalOutcome: {
      title: "You own it",
      description:
        "Your app sits live inside your own Google Play Console with full release control.",
    },
  },

  ownershipJourney: {
    eyebrow: "Transparent Architecture",
    title: "Your app never gets locked inside someone else's account",
    subtitle:
      "We bridge the gap to get your app live fast, then move 100% of ownership to your own Google Play Console.",
    nodes: [
      {
        step: "Start",
        title: "Your App",
        caption: "Release AAB + product brief audited for zero surprises.",
      },
      {
        step: "2–3 Days*",
        title: "PlayLaunch Console",
        caption: "Target 2–3 days after audit (Google review can take up to 7+ days).",
      },
      {
        step: "<48h* Review*",
        title: "Your Console",
        caption: "Official Google Play transfer moves 100% control once processed.",
      },
    ],
  },

  services: {
    eyebrow: "What We Handle",
    title: "Everything required to pass Play review and stand out",
    subtitle:
      "Pick the full launch pipeline or dive deeper into each individual Play Store service.",
    items: [
      {
        id: "app-audit",
        title: "App Audit",
        href: "/app-audit",
        image: "/images/step-audit.webp",
        imageAlt: "App audit before Play Store submission 3D visual",
        description:
          "Catch policy, permission, Data Safety, and stability blockers before Google Play reviewers flag them.",
        bullets: [
          "Target API, permissions & SDK compliance check",
          "Data Safety form & Privacy Policy audit",
          "Actionable rejection-risk checklist in plain English",
        ],
      },
      {
        id: "aso-assets",
        title: "ASO Asset Design",
        href: "/aso-assets",
        image: "/images/step-aso.webp",
        imageAlt: "Play Store screenshots and feature graphic design 3D visual",
        description:
          "Store visuals and keyword-structured copy engineered to turn Play Store impressions into installs.",
        bullets: [
          "App icon polish, feature graphic & promo thumbnail",
          "Conversion-driven Play Store screenshot set",
          "Android ASO title, short & long description copy",
        ],
      },
      {
        id: "publishing",
        title: "Play Store Publishing",
        href: "/play-store-publishing",
        image: "/images/step-golive.webp",
        imageAlt: "Fast Play Store app launch 3D rocket visual",
        description:
          "End-to-end release setup and submission from our established Play Console targeting 2–3 days live*.",
        bullets: [
          "Clean release configuration & declaration filing",
          "Reviewer instructions & test credentials setup",
          "Proactive monitoring until store listing goes live",
        ],
      },
      {
        id: "ownership-transfer",
        title: "Ownership Transfer",
        href: "/app-ownership-transfer",
        image: "/images/step-transfer.webp",
        imageAlt: "Google Play Console app ownership transfer 3D visual",
        description:
          "Official Play Console app transfer to your developer account — typically <48h* once Google reviews and approves it.",
        bullets: [
          "Official Play Console account-to-account transfer",
          "Keeps package ID, live listing & assets intact",
          "Full signing & release control handed over to you",
        ],
      },
    ],
  },

  asoShowcase: {
    eyebrow: "ASO Showcase",
    title: "See the difference Play Store optimization makes",
    subtitle:
      "Drag the comparison handle to inspect a weak raw listing versus an ASO-optimized store presence.",
    before: {
      label: "Before · Weak Listing",
      image: "/images/listing-before.webp",
      imageAlt:
        "Unoptimized weak Google Play listing mockup with dull gray blocks and empty rating stars",
      notes: [
        "Generic title missing high-intent Android keywords",
        "Raw uncropped screenshots with zero feature callouts",
        "Flat default icon that blends into search results",
      ],
    },
    after: {
      label: "After · PlayLaunch ASO",
      image: "/images/listing-after.webp",
      imageAlt:
        "ASO-optimized Google Play listing mockup with glossy icon, feature banner, and colorful vertical screenshots",
      notes: [
        "Search-indexed title & benefit-first short description",
        "Annotated screenshot story highlighting core value",
        "High-contrast icon & 1024x500 feature graphic built for CTR",
      ],
    },
    carouselTitle: "Sample Screenshot & Asset Directions",
    carouselSubtitle:
      "Generic, category-tailored visual directions we adapt to your brand colors and UI.",
    screens: [
      {
        id: "fintech",
        category: "Fintech & Payments",
        title: "Clean clarity & trust cues",
        image: "/images/app-screen-1.webp",
        imageAlt: "Abstract fintech mobile app screenshot UI card with blue upward chart",
      },
      {
        id: "health",
        category: "Health & Habits",
        title: "Progress rings & daily streaks",
        image: "/images/app-screen-2.webp",
        imageAlt: "Abstract health and habit tracker mobile app screenshot UI card",
      },
      {
        id: "logistics",
        category: "Delivery & Mobility",
        title: "Live status & route visuals",
        image: "/images/app-screen-3.webp",
        imageAlt: "Abstract delivery tracker mobile app screenshot UI card",
      },
      {
        id: "edtech",
        category: "EdTech & Courses",
        title: "Structured learning modules",
        image: "/images/app-screen-4.webp",
        imageAlt: "Abstract online learning mobile app screenshot UI card",
      },
      {
        id: "commerce",
        category: "D2C & Commerce",
        title: "Product spotlight & checkout flow",
        image: "/images/app-screen-5.webp",
        imageAlt: "Abstract e-commerce mobile app screenshot UI card",
      },
      {
        id: "productivity",
        category: "SaaS & Productivity",
        title: "Focused workspace & analytics",
        image: "/images/app-screen-6.webp",
        imageAlt: "Abstract productivity mobile app screenshot UI card",
      },
    ],
  },

  timelineStrip: {
    eyebrow: "Predictable Execution",
    title: "From intro call to full console ownership",
    milestones: [
      {
        day: "Day 0",
        title: "30-Min Call + Audit",
        detail: "Quick WhatsApp call, scope finalization, and pre-submission policy audit.",
      },
      {
        day: "Day 1",
        title: "ASO Store Assets",
        detail: "Icon polish, feature graphic, screenshot set, and keyword-optimized copy.",
      },
      {
        day: "Day 2–3*",
        title: "Live on Google Play",
        detail: "Submission from our established Play Console and go-live verification.",
      },
      {
        day: "+48 Hours*",
        title: "Ownership Transferred",
        detail: "Official transfer to your own Google Play Console account.",
      },
    ],
  },

  comparison: {
    eyebrow: "Why PlayLaunch",
    title: "Built for founders who want speed without cutting corners",
    subtitle:
      "Compare doing it alone, hiring a generic agency, or launching cleanly with PlayLaunch.",
    columns: ["DIY", "Typical Agency", "PlayLaunch"],
    rows: [
      {
        feature: "Pre-submission policy & Data Safety audit",
        diy: "Trial and error",
        agency: "Often skipped",
        playlaunch: "Included upfront",
      },
      {
        feature: "ASO icon, feature graphic & screenshots",
        diy: "Extra tools & time",
        agency: "Separate add-on",
        playlaunch: "Included in Launch+",
      },
      {
        feature: "Established Play Console launch",
        diy: "Wait on account setup",
        agency: "Varies by vendor",
        playlaunch: "Target 2–3 days*",
      },
      {
        feature: "Full ownership transfer to your console",
        diy: "Already yours",
        agency: "Often stays locked",
        playlaunch: "Under 48 hours*",
      },
      {
        feature: "Direct onboarding time",
        diy: "Hours of docs",
        agency: "Days of proposals",
        playlaunch: "< 30 min on WhatsApp",
      },
      {
        feature: "Keyword-optimized Play Store copy",
        diy: "Guesswork",
        agency: "Generic blurbs",
        playlaunch: "Android ASO structured",
      },
    ],
  },

  whoItsFor: {
    eyebrow: "Who We Help",
    title: "Built for teams shipping real Android products",
    cards: [
      {
        id: "founders",
        icon: "Rocket" as const,
        title: "Startup Founders",
        description:
          "Ship your MVP onto Google Play before demo day or marketing spend without getting stuck in review limbo.",
      },
      {
        id: "freelancers",
        icon: "Code2" as const,
        title: "Freelancers",
        description:
          "Hand clients a live Google Play link and polished store assets instead of spending unbilled hours debugging policies.",
      },
      {
        id: "agencies",
        icon: "Building2" as const,
        title: "Digital Agencies",
        description:
          "White-glove publishing, ASO packaging, and clean Play Console handoff across client Android deliverables.",
      },
      {
        id: "nocode",
        icon: "Blocks" as const,
        title: "No-Code App Builders",
        description:
          "Built with FlutterFlow, Adalo, Bubble wrappers, or low-code? We audit permissions and prep your store presence.",
      },
      {
        id: "studios",
        icon: "Layers" as const,
        title: "Indie App Studios",
        description:
          "Launch new utilities and niche apps quickly with high-CTR creatives and hassle-free ownership transfer.",
      },
    ],
  },

  // TODO: Replace all placeholder testimonial entries below with real, verified client reviews and app categories before launch.
  testimonials: {
    eyebrow: "Verified Client Reviews",
    title: "Placeholder slots ready for verified launch stories",
    subtitle:
      "Honest placeholder cards shown below — verified client quotes will replace these slots as public launches go live.",
    items: [
      {
        id: "placeholder-1",
        isPlaceholder: true,
        badge: "Sample Review Slot",
        quote:
          "Client review placeholder — reserved for verified founder feedback on app audit speed, clarity of fixes, and live Play Store launch.",
        author: "Founder Name (Placeholder)",
        role: "Fintech App Owner · Sample Slot",
      },
      {
        id: "placeholder-2",
        isPlaceholder: true,
        badge: "Sample Review Slot",
        quote:
          "Client review placeholder — reserved for verified agency or freelancer review describing ASO screenshots and Play Console transfer.",
        author: "Studio Lead (Placeholder)",
        role: "Mobile Agency · Sample Slot",
      },
      {
        id: "placeholder-3",
        isPlaceholder: true,
        badge: "Sample Review Slot",
        quote:
          "Client review placeholder — reserved for verified no-code builder feedback on resolving policy rejections and launching quickly.",
        author: "Product Builder (Placeholder)",
        role: "SaaS Utility App · Sample Slot",
      },
      {
        id: "placeholder-4",
        isPlaceholder: true,
        badge: "Sample Review Slot",
        quote:
          "Client review placeholder — reserved for verified client quote after receiving full Google Play Console ownership under 48 hours.",
        author: "Startup CTO (Placeholder)",
        role: "Health & Wellness App · Sample Slot",
      },
    ],
  },

  security: {
    eyebrow: "Security & Ownership Promise",
    title: "100% ownership transferred to your Play Console. Written in plain terms.",
    subtitle:
      "We launch fast on our established Play Console when needed, then complete Google Play's official app transfer straight to your developer account.",
    image: "/images/security-shield.webp",
    imageAlt:
      "3D isometric frosted-glass security shield with glossy green-to-blue checkmark and violet padlock",
    commitments: [
      "Your source code, backend APIs, and brand IP stay 100% yours at every stage.",
      "Zero lock-in: once your Play Console is ready, we file the official transfer (typically <48h* after Google review).",
      "Strict NDA-ready handling of test logins, AAB packages, and pre-launch builds.",
    ],
    checklistTitle: "What you'll need to share",
    checklist: [
      "Release Android App Bundle (.aab) or build access for our pre-submission audit",
      "App name, target countries, category, and support contact email",
      "Privacy Policy URL (we guide you on required disclosures if missing)",
      "Demo test account credentials if your app has a login wall for Play reviewers",
      "Your Google Play Console Transaction ID & Account ID when initiating ownership transfer",
    ],
  },

  packages: {
    eyebrow: "Launch Packages",
    title: "Flexible launch tiers tailored on a quick WhatsApp call",
    subtitle:
      "No hidden fees or rigid bundles. Pick your scope and get an exact quote in under 30 minutes.",
    items: [
      {
        id: "starter",
        name: "Starter",
        badge: "Best if assets are ready",
        description:
          "Pre-submission policy audit and clean Google Play publishing when you already have finalized store graphics.",
        highlighted: false,
        ctaLabel: "Get a quote on WhatsApp",
        whatsappLocation: "package_starter" as const,
        whatsappMessage:
          "Hi PlayLaunch! Please share a quote for the Starter package (Audit + Publishing). App name: ___",
        features: [
          "Complete pre-submission app & policy audit",
          "Data Safety & permissions declaration review",
          "Google Play publishing (2–3 days target*)",
          "Ownership transfer under 48 hours*",
        ],
      },
      {
        id: "launch",
        name: "Launch",
        badge: "Most Popular",
        description:
          "Our complete end-to-end launch pipeline: audit, full ASO creative design, live publishing, and ownership transfer.",
        highlighted: true,
        ctaLabel: "Get a quote on WhatsApp",
        whatsappLocation: "package_launch" as const,
        whatsappMessage:
          "Hi PlayLaunch! Please share a quote for the Launch package (Audit + ASO + Go-Live + Transfer). App name: ___",
        features: [
          "Everything in Starter, plus:",
          "App icon polish & 1024x500 feature graphic",
          "Annotated Play Store screenshot set",
          "ASO title, short & long description copy",
          "Promo video thumbnail + keyword map",
          "Priority transfer to your Play Console (<48 hrs*)",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        badge: "Studios & Agencies",
        description:
          "Priority launch handling for multi-app teams, complex permissions, or post-transfer update assistance.",
        highlighted: false,
        ctaLabel: "Get a quote on WhatsApp",
        whatsappLocation: "package_premium" as const,
        whatsappMessage:
          "Hi PlayLaunch! Please share a quote for the Premium package. App name / count: ___",
        features: [
          "Everything in Launch, plus:",
          "Rejection fix remediation for flagged builds",
          "Multi-locale / multi-variant screenshot sets",
          "Dedicated WhatsApp launch channel",
          "Guided first app update after transfer",
        ],
      },
    ],
  },

  leadForm: {
    eyebrow: "30-Second Brief",
    title: "Get started in 30 seconds",
    subtitle:
      "Fill out 5 quick details to pre-compose your WhatsApp brief — no forms lost in an inbox, jump straight to our chat.",
    categories: [
      "SaaS / Utility",
      "Fintech / Finance",
      "E-Commerce / Retail",
      "Health & Fitness",
      "EdTech / Learning",
      "Food / Delivery",
      "Social / Community",
      "No-Code / Web Wrapper",
      "Other Android App",
    ],
    urgencies: [
      "ASAP (Launch this week)",
      "Within 2 weeks",
      "Exploring / Planning ahead",
    ],
    consoleOptions: [
      "Yes, I already have a Play Console",
      "No, setting it up / need guidance",
      "Not sure yet",
    ],
  },

  faqs: [
    {
      question: "How fast can PlayLaunch publish my app on Google Play?",
      answer:
        "Once your app passes our initial audit and store assets are finalized, we submit through our established Google Play Console with a target go-live window of 2–3 days. Timelines depend on app readiness and Google review times.",
    },
    {
      question: "How does Google Play Console app ownership transfer work?",
      answer:
        "After your app is live and your own Google Play Console developer account is active and verified, we submit Google Play's official app transfer request using your Console Transaction ID and Account ID. Once Google reviews and processes the transfer (typically under 48 hours*, though Google review timelines vary), complete ownership moves to your account without losing your package name or store listing.",
    },
    {
      question: "What do you need from me to get started?",
      answer:
        "To run the audit and prepare your launch, we need your release Android App Bundle (.aab), basic app details (name, category, target countries), Privacy Policy link, and demo login credentials if reviewers must sign in. We finalize everything during a quick under-30-minute WhatsApp call.",
    },
    {
      question: "Can you fix or help prevent Google Play app rejections?",
      answer:
        "Yes. Every project starts with a strict pre-submission audit covering Google Play policies, sensitive permissions, target API level, Data Safety disclosures, and crash checks. Fixing issues before submission avoids common review rejections.",
    },
    {
      question: "How much does the Play Store app publishing service cost?",
      answer:
        "Pricing depends on whether your app needs ASO asset design, rejection remediation, or multi-app handling. Tap any 'Get a quote on WhatsApp' button and we will share a transparent quote during a sub-30-minute chat.",
    },
    {
      question: "What is your refund policy if my app cannot be published?",
      answer:
        "Because we audit every app before publishing, eligibility issues are identified right at Step 1. If a project is paused or fails pre-agreed milestones before submission, our transparent terms on /refund-policy explain exactly how unused scope is handled.",
    },
    {
      question: "Which Android frameworks and app types do you support?",
      answer:
        "We support native Kotlin and Java builds, Flutter, React Native, Expo, Unity, Ionic/Capacitor, and compliant no-code or WebView apps — provided the app meets Google Play quality and policy guidelines.",
    },
    {
      question: "Are my app files, APIs, and user data kept private?",
      answer:
        "Yes. Build files, test credentials, and unpublished feature plans are treated confidentially and used strictly to audit, package, and publish your listing. You retain 100% intellectual property at all times.",
    },
    {
      question: "Do you help with the Google Play Data Safety form and Privacy Policy?",
      answer:
        "Yes. Data Safety mismatches are a top cause of Play Store rejections. During Step 1 (Audit), we map what data your SDKs and code collect and guide you on accurate Data Safety and Privacy Policy declarations.",
    },
    {
      question: "What happens after the app is transferred to my Play Console?",
      answer:
        "Your app appears directly inside your own Play Console dashboard. You control future AAB updates, pricing, store edits, and user reviews independently — and Premium clients also get guided support on their first post-transfer release.",
    },
    {
      question: "Can I hire PlayLaunch just for ASO assets or an app audit?",
      answer:
        "Yes. Whether you need a complete launch from scratch or only Play Store ASO optimization (icon, 1024x500 feature graphic, annotated screenshots, and keyword copy) for an existing listing, message us on WhatsApp and we will tailor the scope.",
    },
    {
      question: "Does PlayLaunch work with founders in India and globally?",
      answer:
        "Yes. While we actively support startups, agencies, and indie developers in Bengaluru and across India, our Play Store publishing and ASO services work seamlessly for Android app owners worldwide.",
    },
  ],

  finalCta: {
    headline: "Talk to us for 30 minutes. Finalize your launch today.",
    subheadline:
      "Share your app status on WhatsApp, get a clear audit checklist and quote, and start moving toward Google Play launch.",
    ctaLabel: "Book on WhatsApp",
  },

  footer: {
    columns: [
      {
        title: "Services",
        links: [
          { label: "3D Store Kiosks India", href: "/kiosk" },
          { label: "Retail 3D Showroom Kiosk", href: "/kiosk/retail-showroom-3d-kiosk" },
          { label: "Real Estate 3D Kiosk", href: "/kiosk/real-estate-3d-walkthrough-kiosk" },
          { label: "Website & App Catalogue", href: "/services" },
          { label: "Quick-Commerce Apps", href: "/services/food-grocery-delivery-apps" },
          { label: "Ecommerce Websites", href: "/services/ecommerce-websites" },
          { label: "App Audit", href: "/app-audit" },
          { label: "ASO Asset Design", href: "/aso-assets" },
          { label: "Play Store Publishing", href: "/play-store-publishing" },
          { label: "Ownership Transfer", href: "/app-ownership-transfer" },
        ],
      },
      {
        title: "Resources & Compare",
        links: [
          { label: "SEO Launch Blog", href: "/blog" },
          { label: "Publish App Visual Guide", href: "/guides/publish-app-in-playstore" },
          { label: "All Step-by-Step Guides", href: "/guides" },
          { label: "Play Store News", href: "/news" },
          { label: "Tech Guides", href: "/tech" },
          { label: "Testers Community vs PlayLaunch", href: "/compare/testerscommunity-vs-playlaunch" },
          { label: "Closed Testing Alternatives", href: "/compare/testers-community-alternatives" },
          { label: "Launch Without 14 Days Testing", href: "/publish-app-without-14-days-testing" },
          { label: "Org Console vs 12 Testers", href: "/organization-console-vs-12-testers" },
          { label: "12-Tester Readiness Tool", href: "/tools/12-testers-readiness-checker" },
          { label: "About the Team", href: "/about-the-team" },
          { label: "Editorial Policy", href: "/editorial-policy" },
        ],
      },
      {
        title: "Global Launch Desks",
        links: [
          { label: "USA (SF / Austin / NY)", href: "/publish-app-usa" },
          { label: "UK (London / Manchester)", href: "/publish-app-uk" },
          { label: "Español (MX · CO · ES)", href: "/es/publicar-app-google-play" },
          { label: "Português (Brasil)", href: "/pt-br/publicar-app-google-play" },
          { label: "Indonesia (Bahasa)", href: "/id/publish-aplikasi-play-store" },
          { label: "العربية (KSA · UAE · EG)", href: "/ar/nashr-tatbiq-google-play" },
          { label: "Nigeria (Lagos / Abuja)", href: "/publish-app-nigeria" },
          { label: "Pakistan (Lahore / Karachi)", href: "/publish-app-pakistan" },
          { label: "Bangladesh (Dhaka)", href: "/publish-app-bangladesh" },
          { label: "Philippines (Manila)", href: "/publish-app-philippines" },
          { label: "UAE (Dubai / Abu Dhabi)", href: "/publish-app-uae" },
          { label: "Kenya (Nairobi)", href: "/publish-app-kenya" },
        ],
      },
      {
        title: "Legal & Directory",
        links: [
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Refund Policy", href: "/refund-policy" },
          { label: "Blog RSS", href: "/blog/rss.xml" },
          { label: "News RSS", href: "/news/rss.xml" },
          { label: "Tech RSS", href: "/tech/rss.xml" },
          { label: "HTML Site Directory", href: "/sitemap" },
          { label: "Play Store Error Fixes", href: "/play-store-fixes" },
          { label: "Framework Deploy Guides", href: "/deploy" },
          { label: "200+ Website & App Solutions", href: "/solutions" },
        ],
      },
    ],
  },

  servicePages: {
    "app-audit": {
      slug: "app-audit",
      title: "Google Play App Audit: Catch Rejections Day 0 | PlayLaunch",
      metaDescription:
        "Fix broken Data Safety, API 36, background permissions & reviewer login walls before upload. Prevent Play Console strikes with a fast Day 0 app audit.",
      h1: "Google Play App Audit Before Submission",
      eyebrow: "Step 01 · Pre-Launch App Audit",
      intro:
        "Stop guessing why builds get rejected. We inspect your Android App Bundle, permissions, Data Safety declarations, and store readiness before submitting to Google Play.",
      image: "/images/step-audit.webp",
      imageAlt: "3D illustration of Google Play app audit checklist and shield",
      deliverables: [
        "Manifest permissions & restricted API audit (location, SMS, background, media)",
        "Target Android API level & 64-bit / AAB compliance validation",
        "Data Safety form mapping aligned with actual third-party SDK behavior",
        "Privacy Policy URL, account deletion & user-data disclosure verification",
        "Pre-launch crash, ANR & login-wall reviewer test checklist",
      ],
      faqs: [
        {
          question: "How long does the PlayLaunch app audit take?",
          answer:
            "Most pre-submission audits are completed on Day 0 right after our onboarding WhatsApp call so you know every fix upfront.",
        },
        {
          question: "Can you audit an app that was already rejected by Google Play?",
          answer:
            "Yes. Send us the rejection email screenshot and AAB details on WhatsApp and we will pinpoint the underlying policy trigger.",
        },
      ],
    },
    "aso-assets": {
      slug: "aso-assets",
      title: "Play Store ASO Assets & Listing Optimization | PlayLaunch",
      metaDescription:
        "High-converting Google Play icon, 1024x500 feature graphic, annotated screenshots, and keyword-optimized ASO copy by PlayLaunch.",
      h1: "Play Store ASO Assets & Listing Optimization",
      eyebrow: "Step 02 · Android ASO & Store Creatives",
      intro:
        "First impressions decide installs. We craft crisp visual store assets and search-indexed Android metadata engineered for higher Play Store click-through and conversion.",
      image: "/images/step-aso.webp",
      imageAlt: "3D illustration of Play Store ASO screenshots, icon, and feature graphic",
      deliverables: [
        "512x512 store icon polish for visual stand-out in search results",
        "Custom 1024x500 Google Play feature graphic & promo video thumbnail",
        "Conversion-focused annotated screenshot sequence (phone & optional tablet)",
        "Keyword-researched app title, 80-char short description & structured long description",
        "Category, tag & search relevance optimization without keyword stuffing",
      ],
      faqs: [
        {
          question: "What dimensions do you deliver for Play Store graphics?",
          answer:
            "Every deliverable follows Google Play Store specifications: 512x512 icon, 1024x500 feature graphic, and high-DPI vertical or landscape screenshots.",
        },
        {
          question: "Do you write the Play Store listing descriptions too?",
          answer:
            "Yes. Both the short hook and full long description are written around natural Android search keywords and clear user benefits.",
        },
      ],
    },
    "play-store-publishing": {
      slug: "play-store-publishing",
      title: "Play Store App Publishing Service (2–3 Days*) | PlayLaunch",
      metaDescription:
        "Publish your Android app cleanly: Day 0 audit, ASO store kit & Org Console submission (target 2–3 days after audit; review up to 7+ days) + transfer.",
      h1: "Fast Google Play Store App Publishing Service",
      eyebrow: "Step 03 · Guided Play Store Release",
      intro:
        "Go live cleanly without fighting Play Console settings or compliance prompts. Target 2 to 3 days after audit; Google review can take up to 7 days or longer, followed by official ownership transfer once your Console is verified.",
      image: "/images/step-golive.webp",
      imageAlt: "3D illustration of rocket launching app live on Google Play",
      deliverables: [
        "Complete store presence & graphic upload setup inside Play Console",
        "App access instructions, reviewer test logins & policy declarations",
        "Content rating, target audience, news/ads & Data Safety completion",
        "Production track rollout & country distribution configuration",
        "Live status verification and prompt handling if reviewers ask questions",
      ],
      faqs: [
        {
          question: "Are go-live timelines guaranteed to be 2–3 days?",
          answer:
            "No — our target is 2 to 3 days after audit sign-off, and Google review can take up to 7 days or longer depending on your app category, permissions, and Play Console checks.",
        },
        {
          question: "Will the app stay in PlayLaunch's account permanently?",
          answer:
            "No. Once live and your own Play Console account is verified, we submit Google Play's official app transfer request (typically <48h* once Google processes the transfer).",
        },
      ],
    },
    "app-ownership-transfer": {
      slug: "app-ownership-transfer",
      title: "Google Play App Ownership Transfer Service | PlayLaunch",
      metaDescription:
        "Transfer live Android apps to your Play Console without losing reviews, installs, or package ID. Official answer/6230247 workflow (<48h* after review).",
      h1: "Google Play Console App Ownership Transfer Service",
      eyebrow: "Step 04 · Official Google Play Account Handoff",
      intro:
        "Your app belongs in your own developer account. We prepare and submit Google Play's official account-to-account transfer so your package ID, ratings, reviews, and live users move cleanly to your Console.",
      image: "/images/step-transfer.webp",
      imageAlt: "3D illustration of Play Console app ownership transfer between accounts",
      deliverables: [
        "Verification checklist ensuring both source & target Play Console accounts qualify (answer/6230247)",
        "Step-by-step Transaction ID (pay.google.com) & 19-digit Developer Account ID coordination",
        "Official Google Play Console transfer submission, IAP merchant check & status tracking",
        "Preservation of app listing assets, package identifier, ratings & active install base",
        "Post-transfer release readiness handoff (typically <48h* once Google reviews the transfer)",
      ],
      faqs: [
        {
          question: "Does transferring an app delete reviews or store screenshots?",
          answer:
            "No. Google Play's official app transfer (answer/6230247) moves the live app record, ratings, user reviews, install history, and store assets cleanly to the receiving developer account.",
        },
        {
          question: "How long does Google take to process a Play Console app transfer?",
          answer:
            "Once both verified accounts match Transaction IDs and pass Google's transfer checks, transfers typically finish within 48 hours*, though processing times depend on Google's verification review.",
        },
      ],
    },
  },

  blogPosts: [
    {
      slug: "google-play-app-rejection-reasons",
      title: "Why Was My App Rejected on Google Play? 12 Reasons and Fixes",
      excerpt:
        "From Data Safety SDK mismatches and transitive permissions to broken demo login access and API 36 rules — see what triggers Play Store rejections and how to fix them.",
      date: "2026-12-01",
      readTime: "7 min read",
      category: "Policy & Compliance",
      keywords: [
        "why was my app rejected on Google Play",
        "fix Play Store rejection",
        "Google Play policy violation",
        "app audit before Play Store submission",
      ],
      sections: [
        {
          heading: "1. Data Safety Form Mismatches",
          body: "One of the top reasons Android apps fail review is declaring 'No data collected' while analytics, crash reporting, or ad SDKs collect device identifiers in the background. Before submitting, inspect every third-party SDK dependency in your Gradle build and declare collection and encryption practices accurately.",
        },
        {
          heading: "2. Overly Broad Sensitive Permissions",
          body: "Requesting background location, SMS access, call logs, or broad storage permissions without an essential, user-facing core feature triggers policy flags. Strip unused permissions from AndroidManifest.xml and prepare clear permission rationale prompts.",
        },
        {
          heading: "3. Broken or Missing App Access Instructions",
          body: "If your app starts with an OTP or email login screen and you do not supply working demo credentials in Play Console's App Access section, reviewers cannot test your app and will reject the release.",
        },
        {
          heading: "4. Broken Privacy Policy & Account Deletion Links",
          body: "Apps that allow account creation must provide an easily accessible in-app and web-based account deletion flow alongside a live, non-404 Privacy Policy URL matching your app's exact name and data usage.",
        },
      ],
    },
    {
      slug: "play-store-aso-checklist",
      title: "Play Store ASO Checklist: 15 Fixes Before You Publish",
      excerpt:
        "Complete Play Store listing optimization checklist covering 512x512 icons, opaque 1024x500 feature graphics, annotated screenshots, and keyword metadata rules.",
      date: "2026-12-03",
      readTime: "8 min read",
      category: "ASO & Growth",
      keywords: [
        "Play Store ASO checklist",
        "Play Store listing optimization",
        "app store optimization for Android",
        "screenshots and feature graphic",
      ],
      sections: [
        {
          heading: "1. Craft a Distinct 512x512 App Icon",
          body: "Your icon appears next to every search result. Keep shapes bold, avoid tiny unreadable text inside the icon, and test contrast against both white and dark Google Play surfaces.",
        },
        {
          heading: "2. Lead With Outcome-Driven Screenshots",
          body: "Raw UI captures rarely convert cold visitors. Frame your top 3 screenshots with short, legible benefit headlines, crisp UI crops, and clear visual hierarchy.",
        },
        {
          heading: "3. Structure Keywords Naturally Across Title & Descriptions",
          body: "Place your clearest primary keyword alongside your brand name in the 30-character title, reinforce the main user outcome in the 80-character short description, and weave secondary search terms naturally into readable bulleted paragraphs.",
        },
        {
          heading: "4. Don't Ignore the 1024x500 Feature Graphic",
          body: "Your feature graphic frames promo videos and featured store cards. Match its typography and accent colors seamlessly with your screenshot set for an instant trust lift.",
        },
      ],
    },
    {
      slug: "how-play-console-app-transfer-works",
      title: "How Google Play Console App Transfer Works (Under 48 Hours Guide)",
      excerpt:
        "A practical walkthrough of moving a live Android app between two Google Play Console accounts safely while keeping package ID, assets, and users intact.",
      date: "2026-11-24",
      readTime: "4 min read",
      category: "Ownership & Console",
      keywords: [
        "how to transfer an app between Google Play Console accounts",
        "app ownership transfer Google Play",
        "transfer app to Play Console",
      ],
      sections: [
        {
          heading: "1. Pre-Transfer Console Requirements",
          body: "Both the sending and receiving Google Play Console accounts must be active, verified, and in good standing. Paid apps or apps using certain restricted APIs may require additional verification before Google processes the transfer.",
        },
        {
          heading: "2. Gathering Transaction ID & Account ID",
          body: "To initiate the transfer, the receiving developer shares their Google Play Developer Account ID along with the original Google Wallet / Payments registration Transaction ID.",
        },
        {
          heading: "3. What Transfers With Your App",
          body: "Your Android application package ID, live store listing, ASO screenshots, ratings, user reviews, and install base remain untouched and transfer directly into your receiving console.",
        },
        {
          heading: "4. Timeline & Post-Transfer Control",
          body: "Once both sides confirm the transfer checklist, Google Play typically processes account-to-account app transfers in under 48 hours (timelines depend on Google's verification checks). Afterward, you publish future updates directly from your own account.",
        },
      ],
    },
  ],

  legal: {
    lastUpdated: "December 2, 2026",
    privacy: [
      {
        heading: "1. Information You Share With Us",
        body: "When you initiate a WhatsApp inquiry or launch engagement with PlayLaunch (playlaunch.space), you voluntarily share contact details (name, phone number, email), app metadata, build packages (.aab), and store listing assets required to perform our audit, ASO, publishing, and transfer services.",
      },
      {
        heading: "2. How We Use Information",
        body: "Submitted details and build files are used solely to evaluate policy readiness, prepare store creatives, publish your Android application when contracted, and transfer ownership to your Google Play Console account. We do not sell client build assets or personal contact data.",
      },
      {
        heading: "3. Analytics & Cookies",
        body: "This website may include lightweight analytics hooks (such as Google Analytics 4 when configured) to measure page performance and WhatsApp CTA engagement. No sensitive application binaries are uploaded through this marketing website.",
      },
      {
        heading: "4. Data Retention & Deletion",
        body: "Upon completion of ownership transfer or upon written request via our official support email (hello@playlaunch.space), temporary build artifacts and review credentials are removed from working directories.",
      },
    ],
    terms: [
      {
        heading: "1. Scope of Services",
        body: "PlayLaunch provides independent pre-submission Android app audits, Play Store ASO creative design, Play Store submission management, and Google Play Console app ownership transfer coordination.",
      },
      {
        heading: "2. Independent Status",
        body: "PlayLaunch is an independent service provider and is not affiliated with, endorsed by, or partnered with Google LLC. Google Play is a trademark of Google LLC.",
      },
      {
        heading: "3. Client Responsibilities & Intellectual Property",
        body: "Clients represent that they own or hold valid rights to all submitted code, trademarks, logos, and app content, and that their app complies with Google Play Developer Program Policies. Clients retain 100% ownership of their intellectual property.",
      },
      {
        heading: "4. Launch & Transfer Timelines",
        body: "Target timeframes (such as 2–3 days go-live and under 48-hour ownership transfer) reflect standard operational targets after audit readiness. Actual review durations depend on app readiness and Google Play review and verification processes.",
      },
    ],
    refund: [
      {
        heading: "1. Pre-Audit Transparency",
        body: "Because our engagement begins with a discovery call and pre-submission app audit, fundamental policy blockers are surfaced before store submission fees or publishing slots are committed.",
      },
      {
        heading: "2. Milestone-Based Refund Eligibility",
        body: "Prepaid project fees are 100% refundable if cancelled before Day 0 App Audit review or ASO design work starts. If our initial audit identifies a Google Play policy blocker that cannot be remediated before store upload, unused publishing and ownership transfer milestones are refunded or credited toward fixes at your choice. Once bespoke ASO creatives have been delivered or a release has been submitted for Google Play review, completed milestone work is non-refundable. Third-party Google Play registration fees ($25), external hosting, or domain charges are billed separately by their providers.",
      },
      {
        heading: "3. How to Request Support or Review",
        body: "Reach out directly on WhatsApp (+91 87896 01387) or via email (hello@playlaunch.space) with your project reference to resolve any billing or delivery concern promptly.",
      },
    ],
  },
} as const;
