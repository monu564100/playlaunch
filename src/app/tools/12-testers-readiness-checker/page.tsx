import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, HelpCircle, Wrench } from "lucide-react";
import { SITE_URL, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { TesterReadinessChecker } from "@/components/tools/TesterReadinessChecker";

const PAGE_PATH = "/tools/12-testers-readiness-checker";

const BASE_META = buildPageMetadata({
  title: "12 Testers 14 Days Readiness Checker & Form Tool (2027)",
  description:
    "Free interactive Google Play 12 testers 14-day checker: see if your account is exempt, calculate buffer testers & draft Production Access answers.",
  path: PAGE_PATH,
  keywords: [
    "12 testers 14 days google play checklist",
    "apply for production google play console",
    "google play closed testing readiness tool",
    "production access application generator",
  ],
});

export const metadata: Metadata = {
  ...BASE_META,
  openGraph: {
    ...BASE_META.openGraph,
    images: [
      {
        url: `${SITE_URL}/og/12-testers-readiness-checker.png`,
        width: 1200,
        height: 630,
        alt: "Google Play 12 Testers 14 Days Readiness Checker Tool",
      },
    ],
  },
};

const FAQS = [
  {
    question: "How does this checker tell if I need 12 testers for 14 days?",
    answer:
      "Per official Google Play Console Help (answer/14151465), personal developer accounts created on or after November 13, 2023 must keep 12+ opted-in testers continuously for 14 days in Closed Testing, whereas verified Organization accounts and legacy pre-Nov 13, 2023 personal accounts follow standard review.",
  },
  {
    question: "Should I copy the generated Production Access draft word-for-word?",
    answer:
      "Use the generated outline as structure, then customize it strictly with your app's genuine user feedback, exact versionCode release notes, and real testing observations. Google reviewers reject identical copy-paste essays.",
  },
  {
    question: "What if I want to go live faster than finishing 14 days manually?",
    answer:
      "PlayLaunch offers a Day 0 App Audit, Day 1 ASO creative kit, live Organization Console launch in 2–3 days*, and official Play Console ownership transfer in under 48 hours*.",
  },
];

export default function TesterReadinessToolPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "12 Testers Readiness Checker", path: PAGE_PATH },
  ]);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "PlayLaunch 12 Testers 14 Days Readiness Checker",
    url: `${SITE_URL}${PAGE_PATH}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main className="bg-white">
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-12 sm:pt-14">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">12 Testers Readiness Checker</span>
            </nav>

            <div className="mt-6 max-w-4xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3.5 py-1 text-xs font-bold text-[#00754B]">
                <Wrench className="h-3.5 w-3.5" />
                Free Interactive Play Console Readiness Utility
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                Google Play 12 Testers &amp; 14-Day Readiness Checker
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                Instantly verify whether your Play Console account needs closed testing, calculate how many buffer testers you still need, and build customized talking points for Google&apos;s **Apply for production** application.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <TesterReadinessChecker />

            <div className="grid gap-4 md:grid-cols-3">
              <Link
                href="/blog/google-play-production-access-guide-apply-unlock"
                className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-5 hover:border-[#2F6BFF]"
              >
                <span className="text-xs font-bold text-[#1D56E0]">PILLAR GUIDE</span>
                <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                  Google Play Production Access Guide
                </p>
              </Link>
              <Link
                href="/blog/how-to-complete-14-days-12-testers-play-store-2027"
                className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-5 hover:border-[#2F6BFF]"
              >
                <span className="text-xs font-bold text-[#00754B]">2027 PLAYBOOK</span>
                <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                  Complete 14 Days &amp; 12 Testers Step by Step
                </p>
              </Link>
              <Link
                href="/publish-app-without-14-days-testing"
                className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-5 hover:border-[#2F6BFF]"
              >
                <span className="text-xs font-bold text-[#1D56E0]">FAST LAUNCH</span>
                <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                  Publish Without 14-Day Personal Delays
                </p>
              </Link>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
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

            <p className="text-xs text-[#5B6577]">
              * {siteConfig.brand.timelineFootnote} PlayLaunch is an independent service provider and is not affiliated with Google LLC.
            </p>
          </div>
        </section>
      </main>
      <FinalCtaSection />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
