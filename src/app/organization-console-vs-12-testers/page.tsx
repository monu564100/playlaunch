import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Check, ChevronRight, HelpCircle, Users } from "lucide-react";
import { SITE_URL, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const PAGE_PATH = "/organization-console-vs-12-testers";

const BASE_META = buildPageMetadata({
  title: "Organization Play Console vs 12 Testers 14 Days (2027)",
  description:
    "Compare Google Play Organization accounts (D-U-N-S, verification, $25 fee) vs Personal 12 testers 14 days rules — and PlayLaunch fast org launch.",
  path: PAGE_PATH,
  keywords: [
    "organization play console",
    "play console organization account requirements",
    "organization account google play console price",
    "personal vs organization play console 12 testers",
    "D-U-N-S number google play console",
  ],
});

export const metadata: Metadata = {
  ...BASE_META,
  openGraph: {
    ...BASE_META.openGraph,
    images: [
      {
        url: `${SITE_URL}/og/organization-console-vs-12-testers.png`,
        width: 1200,
        height: 630,
        alt: "Organization Play Console Account vs 12 Testers for 14 Days Comparison",
      },
    ],
  },
};

const FAQS = [
  {
    question: "How much does a Google Play Organization developer account cost?",
    answer:
      "Google charges the exact same one-time US$25 (~₹2,100–₹2,300 INR) developer registration fee for Organization accounts as Personal accounts, and applying for a Dun & Bradstreet D-U-N-S number for Play Console verification is free.",
  },
  {
    question: "Does an Organization Play Console require 12 testers for 14 days?",
    answer:
      "No. Under Google Play Console Help (answer/14151465), verified Organization accounts follow corporate D-U-N-S identity verification and do not face the mandatory 12-tester / 14-day closed testing requirement imposed on personal accounts opened on or after Nov 13, 2023.",
  },
  {
    question: "If I already registered a personal console and upgrade it to Organization, does my existing app draft lose the 14-day requirement?",
    answer:
      "Upgrading a console after an existing app draft started closed testing can leave the requirement attached to that app record or add D-U-N-S delays. Many founders launch cleanly via PlayLaunch's established Organization Console in 2–3 days* and transfer into a verified console afterward.",
  },
  {
    question: "What documents are needed to register my own Organization Play Console in India or globally?",
    answer:
      "You need a registered legal entity (Pvt Ltd, LLP, LLC, Corp, or registered partnership), a matching 9-digit D-U-N-S number, verified company domain email/website, authorized representative ID, and an international Visa/Mastercard for the $25 fee.",
  },
];

export default function OrganizationVs12TestersPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Organization Console vs 12 Testers", path: PAGE_PATH },
  ]);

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main className="bg-white">
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-18">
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
              <span className="text-[#0B1220]">Organization Console vs 12 Testers</span>
            </nav>

            <div className="mt-6 max-w-4xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2F6BFF]/30 bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D56E0]">
                <Building2 className="h-3.5 w-3.5" />
                Play Console Account Architecture · 2027 Guide
              </span>
              <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                Organization Play Console vs. 12 Testers for 14 Days
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                Compare requirements, D-U-N-S verification timelines, $25 pricing, and closed-testing exemptions between Personal accounts, Company Organization Consoles, and PlayLaunch&apos;s managed **2–3 day\*** launch path.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  label="Launch via PlayLaunch Org Console"
                  message="Hi PlayLaunch! I want to compare Organization Play Console launch vs waiting 14 days for 12 testers."
                  location="subpage"
                  size="lg"
                />
                <Link
                  href="/publish-app-without-14-days-testing"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                >
                  <span>See Launch Without 14 Days Flow</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Side by side cards */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[#1D56E0]">
                  <Users className="h-5 w-5" />
                  <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                    Personal Account (Post–Nov 13, 2023)
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#293244]">
                  <li>• Registration fee: US$25 one-time (~₹2,200 INR)</li>
                  <li>• Identity proof: Personal Government ID + address + OTP phone</li>
                  <li>• Mandatory gate: **12+ opted-in testers continuously for 14 days**</li>
                  <li>• Production Access review form required before public release</li>
                  <li>• Realistic total launch window: **18–35+ days**</li>
                </ul>
                <div className="mt-5">
                  <Link
                    href="/blog/how-to-complete-14-days-12-testers-play-store-2027"
                    className="text-xs font-bold text-[#1D56E0] hover:underline"
                  >
                    Read 2027 14-Day Completion Playbook →
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#A7F3D0] bg-[#ECFDF5]/50 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[#00754B]">
                  <Building2 className="h-5 w-5" />
                  <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                    Verified Organization Console
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#293244]">
                  <li>• Registration fee: US$25 one-time (same Google fee)</li>
                  <li>• Identity proof: Legal company registration + **Free D-U-N-S number**</li>
                  <li>• Personal 12-tester closed test rule: **Not triggered**</li>
                  <li>• Public developer display shows verified business identity cleanly</li>
                  <li>• Launch immediately via PlayLaunch Org Console (**2–3 days\***) + `&lt;48h*` transfer</li>
                </ul>
                <div className="mt-5">
                  <a
                    href={buildWhatsAppUrl(
                      "Hi PlayLaunch! My D-U-N-S / Org verification isn't ready yet — can we publish via your Organization Console and transfer later?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#00754B] hover:underline"
                  >
                    Discuss Org Launch + Ownership Transfer on WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {/* Requirements checklist */}
            <div className="rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                Play Console Organization Account Requirements (2027 Checklist)
              </h2>
              <p className="mt-2 text-sm text-[#5B6577]">
                Preparing these five items prevents 3–4 week Dun &amp; Bradstreet synchronization mismatches when opening or transferring to your own corporate Play Console:
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Exact legal company name & registered street address matching incorporation papers character-for-character",
                  "Active 9-digit Dun & Bradstreet (D-U-N-S) number synced for at least 5–7 business days before linking",
                  "Official company website + branded business email (@yourdomain.com) returning HTTPS 200 OK",
                  "Government photo ID for the authorized representative + official phone verification",
                  "International Visa/Mastercard enabled for USD recurring/one-time $25 Google Payments checkout",
                  "Matching Data Safety & Privacy Policy entities before submitting financial, health, or enterprise apps",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#293244]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                Frequently Asked Questions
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

            <p className="text-xs text-[#5B6577]">
              * {siteConfig.brand.timelineFootnote} PlayLaunch is an independent service and is not affiliated with Google LLC.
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
