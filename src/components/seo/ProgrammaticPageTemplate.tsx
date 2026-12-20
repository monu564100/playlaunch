import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Code2, HelpCircle, Terminal } from "lucide-react";
import type { ProgrammaticPageData } from "@/config/seo/programmatic";
import { SITE_URL, siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const KIND_CHROME: Record<
  ProgrammaticPageData["kind"],
  {
    secondaryLabel: string;
    secondaryHref: string;
    faqHeading: string;
    relatedHeading: string;
    stepsLabel: string;
  }
> = {
  solutions: {
    secondaryLabel: "Compare All 15 INR Categories",
    secondaryHref: "/services",
    faqHeading: "Scope, Pricing & Delivery Questions",
    relatedHeading: "Related Builds & Store Compliance Resources",
    stepsLabel: "Catalogue Launch Track",
  },
  "play-store-fixes": {
    secondaryLabel: "Book Pre-Submission App Audit",
    secondaryHref: "/app-audit",
    faqHeading: "Rejection Resolution FAQs",
    relatedHeading: "Related Policy Fixes & Play Console Guides",
    stepsLabel: "Rejection Recovery Flow",
  },
  deploy: {
    secondaryLabel: "Read Complete 2027 Play Guide",
    secondaryHref: "/blog/publish-app-on-google-play-2027-guide",
    faqHeading: "Stack Build & Release FAQs",
    relatedHeading: "Stack Playbooks & Sibling Build Guides",
    stepsLabel: "Release Pipeline",
  },
  "launch-desk": {
    secondaryLabel: "Compare Testers vs Org Launch",
    secondaryHref: "/compare/testerscommunity-vs-playlaunch",
    faqHeading: "Regional Console & Payout FAQs",
    relatedHeading: "Nearby Markets & Ownership Transfer Guides",
    stepsLabel: "Cross-Border Launch Flow",
  },
  "aso-for": {
    secondaryLabel: "Explore ASO Creative Service",
    secondaryHref: "/aso-assets",
    faqHeading: "Category ASO & Policy FAQs",
    relatedHeading: "Vertical ASO Blueprints & Checklists",
    stepsLabel: "Store Listing Workflow",
  },
  playbooks: {
    secondaryLabel: "2027 12-Tester & Release Guide",
    secondaryHref: "/blog/how-to-complete-14-days-12-testers-play-store-2027",
    faqHeading: "Play Console Execution FAQs",
    relatedHeading: "Stack Compliance & Sibling Playbooks",
    stepsLabel: "Execution Sequence",
  },
  markets: {
    secondaryLabel: "Explore 2027 Publishing Cost Guide",
    secondaryHref: "/blog/google-play-store-publishing-cost-2027-india",
    faqHeading: "Local Billing, Verification & ASO FAQs",
    relatedHeading: "Regional Desks & Vertical Market Guides",
    stepsLabel: "Market Rollout Flow",
  },
};

export function ProgrammaticPageTemplate({ page }: { page: ProgrammaticPageData }) {
  const canonicalUrl = `${SITE_URL}${page.path}`;
  const chrome = KIND_CHROME[page.kind];

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: page.hubLabel, path: page.hubPath },
    { name: page.h1, path: page.path },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.seoDescription,
    url: canonicalUrl,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: "Worldwide",
  };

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

      <Navbar />
      <main className="bg-white">
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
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
              <Link href={page.hubPath} className="hover:text-[#0B1220]">
                {page.hubLabel}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="truncate max-w-[260px] sm:max-w-md text-[#0B1220]">
                {page.h1}
              </span>
            </nav>

            <div className="mt-6 max-w-4xl">
              <span className="inline-flex items-center rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3.5 py-1 text-xs font-bold text-[#00754B]">
                {page.eyebrow}
              </span>
              <h1 className="mt-4 font-heading text-3xl leading-[1.14] font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                {page.h1}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                {page.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  label="Book on WhatsApp (<30 min)"
                  message={page.whatsappMessage}
                  location="subpage"
                  size="lg"
                />
                <Link
                  href={chrome.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                >
                  <span>{chrome.secondaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-3 text-xs text-[#5B6577]">
                * {siteConfig.brand.timelineFootnote} · WhatsApp: {siteConfig.brand.whatsappDisplay}
              </p>
            </div>

            {/* Quick Facts Strip */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4"
                >
                  <div className="text-xs font-semibold text-[#5B6577]">
                    {fact.label}
                  </div>
                  <div className="mt-1 font-heading text-base font-extrabold text-[#0B1220]">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Technical / Business Specification Matrix */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {page.tableTitle}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-[20px] border border-[#E6EAF2] bg-white shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC]">
                      {page.tableHeaders.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="px-5 py-3.5 font-heading text-xs font-bold tracking-wide text-[#0B1220] uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAF2]">
                    {page.tableRows.map((row) => (
                      <tr key={row[0]} className="hover:bg-[#F8FAFC]/60">
                        <th
                          scope="row"
                          className="px-5 py-3.5 font-semibold text-[#0B1220]"
                        >
                          {row[0]}
                        </th>
                        {row.slice(1).map((cell, i) => (
                          <td key={`${row[0]}-${i}`} className="px-5 py-3.5 text-[#475569]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Optional Technical / Code Remediation Snippet */}
            {page.codeBlock && (
              <div className="rounded-[20px] border border-[#E6EAF2] bg-[#0B1220] p-5 text-white shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#00C07F] uppercase">
                  <Terminal className="h-4 w-4" />
                  <span>{page.codeBlock.label}</span>
                </div>
                <pre className="mt-3 overflow-x-auto text-sm leading-relaxed text-slate-100">
                  <code>{page.codeBlock.snippet}</code>
                </pre>
              </div>
            )}

            {/* Actionable Checklist + Narrative */}
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-6">
                <div className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-[#1D56E0]" />
                  <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                    {page.checklistTitle}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {page.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0B1220]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8 lg:col-span-6">
                <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                  {page.narrativeHeading}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                  {page.narrativeParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold tracking-wide text-[#5B6577] uppercase">
                    {chrome.stepsLabel}:
                  </span>
                  <Link
                    href="/app-audit"
                    className="rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]/40"
                  >
                    Audit
                  </Link>
                  <Link
                    href="/aso-assets"
                    className="rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]/40"
                  >
                    ASO Creatives
                  </Link>
                  <Link
                    href="/play-store-publishing"
                    className="rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]/40"
                  >
                    Org Publishing
                  </Link>
                  <Link
                    href="/app-ownership-transfer"
                    className="rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]/40"
                  >
                    Ownership Handover
                  </Link>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                {chrome.faqHeading}
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {page.faqs.map((faq) => (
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

            {/* Internal Cross-Links */}
            <div className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                  {chrome.relatedHeading}
                </h2>
                <Link
                  href="/sitemap"
                  className="text-xs font-semibold text-[#1D56E0] hover:underline"
                >
                  All Hubs →
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {page.relatedLinks.map((rl) => (
                  <Link
                    key={rl.href}
                    href={rl.href}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#2F6BFF]/40"
                  >
                    <span className="truncate">{rl.label}</span>
                    <span className="shrink-0 rounded-md bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-bold text-[#1D56E0]">
                      {rl.tag}
                    </span>
                  </Link>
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
