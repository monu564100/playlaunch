export type CompareCellValue =
  | { type: "text"; value: string; highlight?: boolean }
  | { type: "badge"; value: string; tone: "emerald" | "blue" | "slate" | "amber" };

export interface CompareMatrixRow {
  feature: string;
  note?: string;
  values: CompareCellValue[];
}

export interface CompareAlternativeCard {
  name: string;
  badge: string;
  bestFor: string;
  timeline: string;
  pricingModel: string;
  summary: string;
  pros: string[];
  cons: string[];
}

export interface ComparePageConfig {
  slug: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  subtitle: string;
  updatedLabel: string;
  disclosure: string;
  heroImage: string;
  heroImageAlt: string;
  ogImage: string;
  whatsappMessage: string;
  tldrVerdict: {
    heading: string;
    cards: Array<{
      title: string;
      badge: string;
      tone: "emerald" | "blue" | "slate";
      summary: string;
      bullets: string[];
    }>;
  };
  matrixHeading: string;
  matrixIntro: string;
  columns: Array<{ label: string; highlight?: boolean }>;
  rows: CompareMatrixRow[];
  deepDiveSections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  alternativesList?: CompareAlternativeCard[];
  prosCons: Array<{
    subject: string;
    tagline: string;
    pros: string[];
    cons: string[];
  }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string; tag: string }>;
}

export const COMPARE_PAGES: Record<string, ComparePageConfig> = {
  "testerscommunity-vs-playlaunch": {
    slug: "testerscommunity-vs-playlaunch",
    path: "/compare/testerscommunity-vs-playlaunch",
    seoTitle: "Testers Community vs PlayLaunch (2026 Comparison)",
    seoDescription:
      "Compare Testers Community 14-day closed testing ($15+) vs PlayLaunch App Audit, ASO assets, Org Console publishing in 2-3 days* & <48h* transfer.",
    keywords: [
      "Testers Community vs PlayLaunch",
      "Testers Community alternative",
      "12 testers for 14 days alternative",
      "Google Play closed testing vs organization launch",
      "publish app on Google Play without 14 day wait",
      "Play Console app ownership transfer service",
    ],
    eyebrow: "Side-by-Side Comparison · Verified December 2026",
    h1: "Testers Community vs PlayLaunch: Which Launch Path Fits Your App?",
    subtitle:
      "Testers Community recruits 15–25 testers for your personal Play Console's mandatory 14-day closed test. PlayLaunch audits compliance, builds ASO store creatives, publishes live via an established Organization Play Console in 2–3 days*, and transfers complete ownership in under 48 hours*.",
    updatedLabel: "Public pricing and features verified as of December 2026",
    disclosure:
      "Editorial transparency: This comparison is published by PlayLaunch. Public facts about Testers Community (plans starting at $15–$25 and 14-day closed testing workflow) reflect information publicly listed on testerscommunity.com as of December 2026. PlayLaunch is an independent service and is not affiliated with Google LLC or Testers Community.",
    heroImage: "/images/compare/testerscommunity-vs-playlaunch-960.webp",
    heroImageAlt:
      "Comparison between Testers Community 14-day personal closed testing workflow and PlayLaunch Organization Play Console 2-3 day launch with ownership transfer",
    ogImage: "/og/testerscommunity-vs-playlaunch.png",
    whatsappMessage:
      "Hi PlayLaunch! I read your Testers Community vs PlayLaunch comparison and want to discuss launching my app fast.",
    tldrVerdict: {
      heading: "Quick Verdict: Choose Based on Your Console Goal & Launch Deadline",
      cards: [
        {
          title: "Choose PlayLaunch if speed, ASO & audit safety matter",
          badge: "2–3 Days* Live + <48h* Ownership",
          tone: "emerald",
          summary:
            "Best when you want to avoid the 14-day wait, have no ASO screenshots/feature banner yet, or already suffered a Play Console rejection.",
          bullets: [
            "Established Organization Play Console (not subject to new personal account 12-tester closed test rule)",
            "Pre-launch policy, permissions, target API 36 & Data Safety audit included first",
            "Custom ASO store icon, 1024x500 banner, screenshots & keyword copy",
            "Official Play Console ownership transfer to your account in under 48 hours*",
          ],
        },
        {
          title: "Choose Testers Community if you want strict $15 DIY testing",
          badge: "14 Continuous Days Required",
          tone: "blue",
          summary:
            "Best when you already have an audited .aab, custom store graphics, and time to wait 14+ days keeping your app inside a new personal Play Console account from Day 1.",
          bullets: [
            "Starter ($15) & Pro ($25) testers-for-hire or free reciprocity mobile app",
            "Delivers real device opt-ins inside your personal Closed Testing track",
            "Still requires waiting 14 continuous days + passing Google's Production Access review",
            "Does not include custom app development, code fixes, or Org Console transfer",
          ],
        },
      ],
    },
    matrixHeading: "Feature-by-Feature Matrix (December 2026)",
    matrixIntro:
      "Rather than competing on identical checklists, Testers Community and PlayLaunch solve two different bottlenecks in Google Play publishing. Compare every stage before spending time or budget.",
    columns: [
      { label: "Evaluation Criteria" },
      { label: "PlayLaunch", highlight: true },
      { label: "Testers Community" },
    ],
    rows: [
      {
        feature: "Core Service Model",
        values: [
          { type: "badge", value: "Done-for-You Audit + ASO + Org Launch + Transfer", tone: "emerald" },
          { type: "text", value: "Closed Testing Marketplace & Paid Tester Pool" },
        ],
      },
      {
        feature: "Play Console Account Track Used",
        note: "Google Play rule since Nov 13, 2023",
        values: [
          { type: "text", value: "Established Verified Organization Play Console", highlight: true },
          { type: "text", value: "Your Personal Play Console Account" },
        ],
      },
      {
        feature: "Requires 12 Testers for 14 Days?",
        values: [
          { type: "badge", value: "Exempt (Org Account Standing)*", tone: "emerald" },
          { type: "badge", value: "Yes — Mandatory 14-Day Minimum", tone: "amber" },
        ],
      },
      {
        feature: "Typical Time to Live Production Listing",
        values: [
          { type: "text", value: "2–3 Days* (Express web/app builds 2–4 days*)", highlight: true },
          { type: "text", value: "16–23+ Days (14d testing + Prod review + release review)" },
        ],
      },
      {
        feature: "Pre-Launch Policy & AAB Audit",
        values: [
          { type: "text", value: "Included on Day 0 (permissions, Data Safety, API 36, crashes)", highlight: true },
          { type: "text", value: "Not on Starter ($15); bug/ASO feedback report on Pro ($25)" },
        ],
      },
      {
        feature: "Store ASO Graphics & Copy Design",
        values: [
          { type: "text", value: "Included: 512px icon, 1024x500 banner, screenshots & ASO copy", highlight: true },
          { type: "text", value: "Developer supplies store creatives; Pro tier audits suggestions" },
        ],
      },
      {
        feature: "Google Production Access Quiz Risk",
        values: [
          { type: "text", value: "Avoided during Org launch (passes standard production app review)", highlight: true },
          { type: "text", value: "Subjective questionnaire reviewed after Day 14 (can trigger More Testing Required)" },
        ],
      },
      {
        feature: "App Ownership After Launch",
        values: [
          { type: "text", value: "100% Transferred to your Play Console in under 48 hours*", highlight: true },
          { type: "text", value: "Stays inside your own console throughout testing" },
        ],
      },
      {
        feature: "Support & Onboarding",
        values: [
          { type: "text", value: "<30-min WhatsApp onboarding call (+91 87896 01387)", highlight: true },
          { type: "text", value: "Web dashboard, email & ticket support" },
        ],
      },
      {
        feature: "Pricing Structure (as of Dec 2026)",
        values: [
          { type: "text", value: "Custom quote via WhatsApp · Prebuilt web/app catalogue from ₹999", highlight: true },
          { type: "text", value: "Starter $15 (15 testers) · Pro $25 (25 testers) · Free exchange app" },
        ],
      },
    ],
    deepDiveSections: [
      {
        heading: "Why Waiting 14 Days Still Stalls Launches on Personal Accounts",
        paragraphs: [
          "Testers Community does a good job solving one exact problem: finding strangers with Android devices to opt in to a personal developer account's Closed Testing track for 14 continuous days. If you registered a brand-new personal Play Console account after November 13, 2023, Google forces that minimum 14-day waiting gate before unlocking the 'Apply for production' questionnaire.",
          "Where solo builders still get stuck is what happens on Day 15 and beyond. Google Play reviewers regularly deny production access even after 12+ opt-ins if feedback looks generic, crash rates spike, Data Safety forms contradict SDK traffic, or reviewers spot template quality issues. That denial sends personal accounts into another multi-week testing loop.",
        ],
        bullets: [
          "Minimum wait even in best-case scenarios: 14 days closed testing + ~2 days production access review + 2–7 days production app review.",
          "One unintentional release rollback, opt-out drop below 12 testers, or rejected production form can stretch time-to-market past 30 days.",
          "PlayLaunch instead audits first, packages store ASO assets cleanly, publishes under established verified Organization standing in 2–3 days*, and hands over full ownership once ready.",
        ],
      },
      {
        heading: "How PlayLaunch Ownership Transfer Preserves Every Asset",
        paragraphs: [
          "Some developers worry that launching via an agency's Organization Play Console means never truly owning the app. In Google Play Console, official app ownership transfers permanently move the application ID (package name), release signing standing, store reviews, ratings, active install base, and update pipeline straight into your destination developer account.",
          "As long as your target Play Console account is verified, registered for the transfer rules, and any paid/IAP merchant setup aligns with Google's official transfer guide (answer/6230247), PlayLaunch guides both Transaction IDs so ownership completes in under 48 hours*.",
        ],
      },
    ],
    prosCons: [
      {
        subject: "PlayLaunch",
        tagline: "End-to-End Audit, ASO, Org Launch & Transfer",
        pros: [
          "Moves compliant apps live in 2–3 days* without a 14-day personal tester wait",
          "Catches Data Safety, API 36, permission & WebView policy rejections before submission",
          "Includes bespoke 512px icon, 1024x500 feature graphic, screenshots, and keyword copy",
          "Full package ownership, installs, and ratings transferred to your console in under 48h*",
          "Direct WhatsApp engineer support + 2–4 day* express website/app build options",
        ],
        cons: [
          "Higher investment than a $15 self-serve tester pool",
          "Requires compliant app functionality & verified receiving account before final transfer",
        ],
      },
      {
        subject: "Testers Community",
        tagline: "Closed Testing SaaS & Reciprocity App",
        pros: [
          "Budget-friendly entry pricing ($15 Starter / $25 Pro as of Dec 2026, or free swap app)",
          "Fast tester opt-in start (publicly advertised within ~6 hours)",
          "Keeps the entire testing track inside your own personal console from Day 0",
        ],
        cons: [
          "Cannot shorten Google's mandatory 14 continuous days personal closed-testing timer",
          "Still leaves you to answer Google's Production Access evaluation form & handle rejections",
          "Starter tier includes no full ASO design, compliance code fixes, or store listing overhaul",
        ],
      },
    ],
    faqs: [
      {
        question: "Is PlayLaunch safe and compliant compared to closed-testing services?",
        answer:
          "Yes. PlayLaunch follows Google Play Console's published distinction between personal accounts created after November 13, 2023 and verified organization accounts, plus Google's official app transfer workflow (Play Console Help answer/6230247). Every build passes an internal policy and technical audit before submission.",
      },
      {
        question: "What if I already started 14-day closed testing with Testers Community and got rejected?",
        answer:
          "Message us on WhatsApp (+91 87896 01387) with the exact Google Play Console rejection message or 'More testing required' screenshot. We audit your .aab, Data Safety form, and store listing first, then map the fastest compliant launch and transfer path.",
      },
      {
        question: "Can PlayLaunch also help verify my receiving Play Console account for transfer?",
        answer:
          "Yes. During your under-30-minute onboarding call, we verify whether your target personal or organization console meets Google's prerequisites before starting the <48-hour* ownership handoff.",
      },
    ],
    relatedLinks: [
      { label: "5 Best Testers Community Alternatives", href: "/compare/testers-community-alternatives", tag: "Compare" },
      { label: "12 Testers for 14 Days Complete Rules", href: "/blog/12-testers-for-14-days-google-play-guide", tag: "Blog Guide" },
      { label: "Fix Production Access Rejected", href: "/blog/google-play-production-access-rejected-fixes", tag: "Troubleshooting" },
      { label: "How Ownership Transfer Works (<48h*)", href: "/app-ownership-transfer", tag: "Service" },
    ],
  },

  "testers-community-alternatives": {
    slug: "testers-community-alternatives",
    path: "/compare/testers-community-alternatives",
    seoTitle: "Best Testers Community Alternatives 2026 | PlayLaunch",
    seoDescription:
      "Compare top Testers Community alternatives: PlayLaunch Org Launch, DIY closed test groups, D-U-N-S organization setup, and enterprise crowd QA platforms.",
    keywords: [
      "Testers Community alternatives",
      "Google Play closed testing service alternatives",
      "alternatives to Testers Community app",
      "12 testers Google Play alternative",
      "publish Android app without 12 testers",
      "Google Play app launch agency",
    ],
    eyebrow: "2026 Buyer Guide · All Launch Paths Compared",
    h1: "5 Best Testers Community Alternatives to Get Live on Google Play",
    subtitle:
      "Looking beyond 14-day tester swaps? Compare PlayLaunch Organization Publishing + Transfer, DIY developer communities, D-U-N-S business registration, PrimeTestLab-style testing pools, and enterprise crowd QA networks.",
    updatedLabel: "Verified as of December 2026 · Independent PlayLaunch Guide",
    disclosure:
      "Disclosure: PlayLaunch publishes this guide and is listed below alongside third-party alternatives. External pricing and service models are summarized from publicly available documentation as of December 2026. PlayLaunch is not affiliated with Google LLC.",
    heroImage: "/images/compare/testers-community-alternatives-960.webp",
    heroImageAlt:
      "Matrix comparing 5 Testers Community alternatives including PlayLaunch Organization Launch, Company D-U-N-S account, DIY Google Groups, and crowd QA platforms",
    ogImage: "/og/testers-community-alternatives.png",
    whatsappMessage:
      "Hi PlayLaunch! I checked the Testers Community alternatives guide and want help publishing my Android app fast.",
    tldrVerdict: {
      heading: "Summary: Pick Your Alternative by Launch Timeline",
      cards: [
        {
          title: "Fastest Launch (2–3 Days*): PlayLaunch Org Service",
          badge: "Audit + ASO + Transfer <48h*",
          tone: "emerald",
          summary:
            "Ideal when startups, agencies, or solo founders need an app live immediately with clean ASO assets and zero 14-day closed testing wait.",
          bullets: [
            "Published via established Organization Play Console",
            "Includes full policy audit + custom screenshots & icon",
            "Transferred cleanly to your console in under 48 hours*",
          ],
        },
        {
          title: "Best Zero-Agency Route: Direct Company D-U-N-S Account",
          badge: "Free D-U-N-S · Up to 30 Days Wait",
          tone: "blue",
          summary:
            "Best for registered Private Limited / LLC / LLP companies willing to wait 2–4 weeks for Dun & Bradstreet verification before uploading.",
          bullets: [
            "Zero middleman fee after Google's $25 one-time registration",
            "Exempt from personal 12-tester closed test rule once approved",
            "Requires legal incorporation, business domain, and OTP verification",
          ],
        },
      ],
    },
    matrixHeading: "Side-by-Side Comparison of 5 Launch Alternatives",
    matrixIntro:
      "Each alternative carries real trade-offs between upfront cost, waiting time, rejection risk, and ongoing developer ownership.",
    columns: [
      { label: "Metric" },
      { label: "PlayLaunch", highlight: true },
      { label: "Testers Community" },
      { label: "Own D-U-N-S Org" },
      { label: "DIY / Reddit Swaps" },
    ],
    rows: [
      {
        feature: "Time to Play Store Live",
        values: [
          { type: "text", value: "2–3 Days*", highlight: true },
          { type: "text", value: "16–23+ Days" },
          { type: "text", value: "15–35 Days (D-U-N-S)" },
          { type: "text", value: "21–45+ Days (if lucky)" },
        ],
      },
      {
        feature: "12 Testers / 14 Days Required?",
        values: [
          { type: "badge", value: "No (Org Console)", tone: "emerald" },
          { type: "badge", value: "Yes (14 Days)", tone: "amber" },
          { type: "badge", value: "No (Org Console)", tone: "emerald" },
          { type: "badge", value: "Yes + High Drop Risk", tone: "amber" },
        ],
      },
      {
        feature: "Includes Policy & AAB Audit",
        values: [
          { type: "text", value: "Full Pre-Submission Audit", highlight: true },
          { type: "text", value: "Pro Tier Feedback Only" },
          { type: "text", value: "DIY Self-Check" },
          { type: "text", value: "None" },
        ],
      },
      {
        feature: "Includes ASO Creatives & Copy",
        values: [
          { type: "text", value: "Full Icon + Banner + Screens", highlight: true },
          { type: "text", value: "Optional Pro Report" },
          { type: "text", value: "DIY" },
          { type: "text", value: "None" },
        ],
      },
      {
        feature: "Best Fit Audience",
        values: [
          { type: "text", value: "Founders, Freelancers, Agencies", highlight: true },
          { type: "text", value: "Solo Personal Account Devs" },
          { type: "text", value: "Incorporated Businesses" },
          { type: "text", value: "Zero-Budget Hobbyists" },
        ],
      },
    ],
    alternativesList: [
      {
        name: "1. PlayLaunch (Audit + ASO + Org Launch + Ownership Transfer)",
        badge: "Fastest End-to-End · 2–3 Days*",
        bestFor: "Startups, freelancers, client agencies, and founders on tight deadlines",
        timeline: "Day 0 Audit -> Day 1 ASO -> Day 2–3* Live -> <48h* Ownership Transfer",
        pricingModel: "Custom WhatsApp quote (+91 87896 01387) · Prebuilt templates from ₹999",
        summary:
          "PlayLaunch removes both the technical guesswork and the 14-day personal tester wait by auditing your build first, designing conversion-grade ASO creatives, publishing via an established organization Play Console, and transferring full ownership to your own account.",
        pros: [
          "Targets live production visibility in 2–3 days* instead of waiting 14+ days",
          "Handles Data Safety SDK checks, API 36, and privacy compliance upfront",
          "Hands over complete package, install count, and rating ownership in under 48h*",
        ],
        cons: [
          "Paid managed agency service rather than a free test-for-test community",
        ],
      },
      {
        name: "2. Dun & Bradstreet (D-U-N-S) Direct Organization Account",
        badge: "Official Self-Managed Business Path",
        bestFor: "Incorporated Pvt Ltd / LLC companies with 3–4 weeks of buffer before launch",
        timeline: "14–30 days free D-U-N-S issuance + Play verification + 2–5 days app review",
        pricingModel: "Free D-U-N-S + $25 one-time Google Play Console fee",
        summary:
          "Under official Google Play rules, verified organization accounts are exempt from the personal 12-tester closed test rule. If your company is formally registered and you are not rushing this week, applying for a free D-U-N-S number gives you permanent direct control.",
        pros: [
          "Zero ongoing agency involvement once verified",
          "Permanent organization standing and corporate publisher trust",
        ],
        cons: [
          "Up to 30-day D-U-N-S wait; address abbreviations or mismatch errors delay verification further",
        ],
      },
      {
        name: "3. Testers Community (Paid Closed Testing & Free App)",
        badge: "Benchmark Incumbent · $15–$25",
        bestFor: "Indie devs staying inside a new personal console who don't mind a 3-week launch cycle",
        timeline: "14 continuous closed-testing days + Production Access form review + app review",
        pricingModel: "Free reciprocity app or ~$15 Starter / $25 Pro (verified Dec 2026)",
        summary:
          "Testers Community specializes in helping personal Play Console accounts hit Google's 12+ opted-in tester minimum via real devices across 14 days, backed by a dashboard and testing proof.",
        pros: [
          "Lowest cash outlay for raw closed-test recruitment",
          "Purpose-built tracker for personal Play Console accounts",
        ],
        cons: [
          "Cannot skip Google's 14-day testing clock or Production Access form scrutiny",
        ],
      },
      {
        name: "4. DIY Google Groups + Reddit (r/AndroidClosedTesting) & Peer Swaps",
        badge: "Free Community Swap",
        bestFor: "Student / hobby projects with zero marketing urgency",
        timeline: "14–35 days (high risk of tester uninstalls resetting opt-in count)",
        pricingModel: "Free (paid with daily test-for-test time)",
        summary:
          "Recruiting fellow indie developers via Reddit, Discord, or Google Groups allows zero-dollar closed testing. However, volunteer drop-offs mid-week frequently sink active opt-ins below 12 or fail Google's active engagement check.",
        pros: [
          "Costs $0 out of pocket and builds early peer developer feedback",
        ],
        cons: [
          "Time-consuming reciprocity; high rate of 'More testing required' rejections from shallow opens",
        ],
      },
      {
        name: "5. Enterprise Crowd QA Marketplaces (uTest, Applause, Testlio)",
        badge: "Enterprise QA Budget",
        bestFor: "Funded enterprise teams running regression, payment, and localization matrices",
        timeline: "Scoped enterprise onboarding (days to weeks)",
        pricingModel: "Enterprise QA contracts (typically hundreds to thousands USD)",
        summary:
          "Enterprise crowd testing networks provide functional bug hunting, security testing, and device coverage globally—far deeper than Play Console opt-ins, but priced well above early startup launches.",
        pros: [
          "Deep real-device QA reports across edge OS versions & carriers",
        ],
        cons: [
          "Not designed as an affordable Play Console launch or ASO service for indie teams",
        ],
      },
    ],
    deepDiveSections: [
      {
        heading: "Which Alternative Saves the Most Time & Rejection Risk?",
        paragraphs: [
          "Choosing the wrong path wastes more than money—it costs weeks of launch momentum. Before picking a closed-testing marketplace, check whether your app is compliant on permissions, Data Safety disclosures, Android 16 (API 36), and WebView utility.",
          "If your deadline is measured in days rather than weeks, or you need prebuilt e-commerce, booking, or quick-commerce websites/apps shipped faster than traditional development (2–4 days* for scoped ready builds), schedule a quick <30-min call with PlayLaunch on WhatsApp.",
        ],
      },
    ],
    prosCons: [
      {
        subject: "When Managed Org Launch Wins",
        tagline: "Launch in 2–3 Days* + Transfer <48h*",
        pros: [
          "Startups launching investor demos, Ad campaigns, or client retainers on strict dates",
          "Freelancers handing off production Play Store links to clients cleanly",
          "Apps previously blocked by 'More testing required' on new personal consoles",
        ],
        cons: [
          "Requires scheduling a quick audit + handoff checklist before submission",
        ],
      },
      {
        subject: "When DIY / Closed Testing Makes Sense",
        tagline: "Keep Build on Personal Account from Day 0",
        pros: [
          "Unincorporated solo hobby apps with no launch deadline pressure",
          "Developers happy to run 14+ days of daily test coordination & ASO themselves",
        ],
        cons: [
          "Personal legal name & email display permanently on Google Play",
          "Exposed to multi-round Production Access form denials",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the fastest legal alternative to recruiting 12 testers for 14 days?",
        answer:
          "Under official Google Play rules, verified Organization Play Console accounts are not subject to the post-November 2023 personal 12-tester / 14-day closed testing requirement. You can register your own D-U-N-S organization account (taking up to 30 days) or partner with an established organization publisher like PlayLaunch to launch in 2–3 days* and transfer ownership cleanly.",
      },
      {
        question: "Do free Reddit tester exchange groups guarantee Google Play production approval?",
        answer:
          "No. Google's Production Access review evaluates sustained tester engagement, real bug feedback incorporated into updates, and clear answers to the production questionnaire—not just hitting 12 email sign-ups.",
      },
      {
        question: "Can PlayLaunch build both my website/app AND publish it to Play Store?",
        answer:
          "Yes. Browse 203 ready-to-launch categories on our interactive Service Catalogue starting from INR 999 (websites) and INR 4,999 (Android apps), with scoped 2–4 day* express prebuilt launches alongside managed Google Play publishing.",
      },
    ],
    relatedLinks: [
      { label: "Testers Community vs PlayLaunch", href: "/compare/testerscommunity-vs-playlaunch", tag: "Head-to-Head" },
      { label: "12 Testers for 14 Days Complete Rules", href: "/blog/12-testers-for-14-days-google-play-guide", tag: "Policy Guide" },
      { label: "Personal vs Organization Play Console", href: "/blog/personal-vs-organization-play-console-account", tag: "Account Guide" },
      { label: "Website & App Catalogue (From ₹999)", href: "/services", tag: "Catalogue" },
    ],
  },
};
