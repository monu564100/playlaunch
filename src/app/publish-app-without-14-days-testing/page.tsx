import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_URL, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const PAGE_PATH = "/publish-app-without-14-days-testing";

const BASE_META = buildPageMetadata({
  title: "Publish App Without 14 Days Testing | PlayLaunch",
  description:
    "Launch on Google Play without waiting 14 days for 12 testers personally. Verified Organization Console publishing in 2–3 days* + <48h* transfer.",
  path: PAGE_PATH,
  keywords: [
    "publish app on play store without 14 days testing",
    "publish app without 12 testers google play",
    "how to launch app without 14 day closed testing",
    "organization console launch without 14 days",
    "google play 14 days 12 testers exemption",
  ],
});

export const metadata: Metadata = {
  ...BASE_META,
  openGraph: {
    ...BASE_META.openGraph,
    images: [
      {
        url: `${SITE_URL}/og/publish-app-without-14-days-testing.png`,
        width: 1200,
        height: 630,
        alt: "Publish Your App on Google Play Without Waiting 14 Days for 12 Testers",
      },
    ],
  },
};

const FAQS = [
  {
    question: "Can I disable 12 testers for 14 days inside a new personal Play Console?",
    answer:
      "No. Under Google Play Console Help (answer/14151465), personal developer accounts created on or after November 13, 2023 must run a closed test with at least 12 opted-in testers continuously for 14 days before Production opens. No flag or script unlocks Production inside that personal account early.",
  },
  {
    question: "How does PlayLaunch launch apps in 2–3 days* without me coordinating 12 testers?",
    answer:
      "Verified Organization Play Console accounts follow corporate D-U-N-S verification rather than new personal accounts' 14-day closed-testing gate. PlayLaunch audits your build Day 0, designs ASO creatives Day 1, publishes compliant builds via our established Organization Console targeting 2–3 days*, and transfers full ownership to your verified Play Console in under 48 hours*.",
  },
  {
    question: "Does publishing via an Organization Console skip Google Play security or policy review?",
    answer:
      "Never. Every app undergoes PlayLaunch's upfront technical and policy audit plus Google Play's full automated and human safety checks before appearing on Google Play. Timelines depend strictly on app compliance and official Google review queues.",
  },
  {
    question: "Do I lose my package ID, brand, ratings, or future updates?",
    answer:
      "No. Your package ID, source code, branding, Firebase project, installs, ratings, and listing remain 100% yours and move directly into your verified Play Console through Google Play's official app transfer workflow (answer/6230247).",
  },
];

const ROWS = [
  {
    label: "Applies 12-tester / 14-day personal lock?",
    personal: "Yes (Mandatory post–Nov 13, 2023)",
    diyOrg: "No (Corporate verification instead)",
    playLaunch: "No (Published via established Org Console)",
  },
  {
    label: "Typical wait before live Play Store URL",
    personal: "18–35+ days (wait + closed test + review)",
    diyOrg: "15–35 days (D-U-N-S setup + review)",
    playLaunch: "2–3 days* once build clears audit",
  },
  {
    label: "Automated emulator / bot tester ban risk",
    personal: "High if using paid tester swap farms",
    diyOrg: "None",
    playLaunch: "Zero (100% policy-compliant release)",
  },
  {
    label: "Pre-submission audit & ASO visuals",
    personal: "DIY troubleshooting after rejections",
    diyOrg: "DIY design & compliance forms",
    playLaunch: "Included (Day 0 Audit + Day 1 ASO Kit)",
  },
  {
    label: "Long-term account & revenue control",
    personal: "Stays on personal Play Console",
    diyOrg: "Stays on your company Play Console",
    playLaunch: "Transferred to your console in <48h*",
  },
];

export default function PublishWithout14DaysPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Publish Without 14 Days Testing", path: PAGE_PATH },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Google Play Launch Without 14-Day Personal Testing Delays",
    description: BASE_META.description,
    url: `${SITE_URL}${PAGE_PATH}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const waUrl = buildWhatsAppUrl(
    "Hi PlayLaunch! I want to publish my app on Google Play without waiting 14 days for 12 testers. Can we book a quick 30-min call?"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main className="bg-white">
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-18">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">
                Publish Without 14 Days Testing
              </span>
            </nav>

            <div className="mt-6 max-w-4xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3.5 py-1 text-xs font-bold text-[#00754B]">
                <Sparkles className="h-3.5 w-3.5" />
                Verified Organization Console Track · 2–3 Days* Live + &lt;48h* Transfer
              </span>
              <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                Publish Your App on Play Store Without Waiting 14 Days for 12 Testers
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                Skip weeks of chasing 12 opted-in closed testers or risking permanent bans from fake emulator swap farms. Go live cleanly through PlayLaunch&apos;s established Organization Play Console (target **2–3 days\***) and own your live app inside your verified console in **under 48 hours\***.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  label="Book on WhatsApp (<30 min)"
                  message="Hi PlayLaunch! I want to publish my app on Google Play without waiting 14 days for 12 testers."
                  location="subpage"
                  size="lg"
                />
                <Link
                  href="/tools/12-testers-readiness-checker"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                >
                  <span>Check Free 12-Tester Readiness Tool</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-3 text-xs text-[#5B6577]">
                * {siteConfig.brand.timelineFootnote} · PlayLaunch never claims to bypass Google review; every submission clears full audit &amp; store safety screening.
              </p>
            </div>
          </div>
        </section>

        {/* Compliance Clarification */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[24px] border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <h2 className="font-heading text-xl font-extrabold">
                    What Never Works (And Bans Accounts)
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-amber-950/90">
                  <li className="flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>No hidden Play Console toggle turns off the 14-day rule on a personal account created on or after Nov 13, 2023.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>Paying bot or emulator &ldquo;bypass&rdquo; sellers triggers &ldquo;More testing required&rdquo; denials or permanent Account Termination.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>Uploading to Internal Testing never counts toward your 14-day Closed Testing clock.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#A7F3D0] bg-[#ECFDF5]/60 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[#00754B]">
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                  <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                    The Policy-Compliant Fast Architecture
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#293244]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                    <span>Google Play explicitly exempts verified Organization Play Consoles from the personal 12-tester closed test rule (answer/14151465).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                    <span>Instead of waiting 2–4+ weeks for your own D-U-N-S paperwork, launch audited builds via PlayLaunch&apos;s verified Organization Console.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                    <span>Once live and once your console is ready, claim full custody through Google&apos;s official App Transfer workflow (typically under 48 hours* once Google processes it).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Comparison Matrix */}
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                Personal 14-Day Wait vs. DIY D-U-N-S vs. PlayLaunch Org Launch
              </h2>
              <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E6EAF2] bg-white">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs font-bold text-[#0B1220] uppercase">
                      <th className="px-5 py-3.5">Criterion</th>
                      <th className="px-5 py-3.5">Personal Console (Post–Nov 2023)</th>
                      <th className="px-5 py-3.5">DIY D-U-N-S Organization</th>
                      <th className="px-5 py-3.5 text-[#00754B]">PlayLaunch Org + Transfer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAF2]">
                    {ROWS.map((r) => (
                      <tr key={r.label}>
                        <th scope="row" className="px-5 py-3.5 font-semibold text-[#0B1220]">
                          {r.label}
                        </th>
                        <td className="px-5 py-3.5 text-[#5B6577]">{r.personal}</td>
                        <td className="px-5 py-3.5 text-[#5B6577]">{r.diyOrg}</td>
                        <td className="px-5 py-3.5 font-semibold text-[#00754B]">{r.playLaunch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4-Step Execution */}
            <div className="rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                How PlayLaunch Moves Your App From Build to Live Ownership
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    step: "Day 0",
                    title: "App & Policy Audit",
                    href: "/app-audit",
                    desc: "Check API 36, merged manifest permissions, Data Safety & demo login before submission.",
                  },
                  {
                    step: "Day 1",
                    title: "ASO Store Assets",
                    href: "/aso-assets",
                    desc: "Craft 512×512 icon, 1024×500 feature graphic, phone + foldable previews & copy.",
                  },
                  {
                    step: "Day 2–3*",
                    title: "Org Console Launch",
                    href: "/play-store-publishing",
                    desc: "Submit clean build via PlayLaunch's verified Organization Play Console for fast go-live.",
                  },
                  {
                    step: "Post-Review <48h*",
                    title: "Ownership Transfer",
                    href: "/app-ownership-transfer",
                    desc: "Official Google Play Console transfer moving package ID, ratings & installs once processed by Google.",
                  },
                ].map((card) => (
                  <Link
                    key={card.step}
                    href={card.href}
                    className="rounded-2xl border border-[#E6EAF2] bg-white p-5 transition-colors hover:border-[#2F6BFF]"
                  >
                    <span className="text-xs font-bold text-[#1D56E0] uppercase">
                      {card.step}
                    </span>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-[#0B1220]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B6577]">
                      {card.desc}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B1220] shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Start Launch on WhatsApp (+91 87896 01387)</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/organization-console-vs-12-testers"
                  className="text-xs font-semibold text-[#1D56E0] hover:underline"
                >
                  Compare Organization vs 12 Testers Rules →
                </Link>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                Common Questions on Launching Without 14 Days Testing
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {FAQS.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-[20px] border border-[#E6EAF2] bg-white p-6"
                  >
                    <h3 className="flex items-start gap-2 font-heading text-base font-bold text-[#0B1220]">
                      <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6BFF]" />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <FinalCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
