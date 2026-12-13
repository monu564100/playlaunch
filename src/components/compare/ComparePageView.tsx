import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Info,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { CompareCellValue, ComparePageConfig } from "@/config/compare";
import { siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/config/site";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

function renderCell(cell: CompareCellValue) {
  if (cell.type === "badge") {
    const toneClasses = {
      emerald: "border-[#00C07F]/30 bg-[#00C07F]/10 text-[#00754B]",
      blue: "border-[#2F6BFF]/30 bg-[#2F6BFF]/10 text-[#1D56E0]",
      amber: "border-amber-300 bg-amber-50 text-amber-800",
      slate: "border-[#E6EAF2] bg-[#F8FAFC] text-[#334155]",
    }[cell.tone];

    return (
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold ${toneClasses}`}
      >
        {cell.value}
      </span>
    );
  }

  return (
    <span
      className={
        cell.highlight ? "font-semibold text-[#0B1220]" : "text-[#475569]"
      }
    >
      {cell.value}
    </span>
  );
}

export function ComparePageView({ config }: { config: ComparePageConfig }) {
  const canonicalUrl = `${SITE_URL}${config.path}`;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Compare", path: "/compare/testerscommunity-vs-playlaunch" },
    { name: config.seoTitle.replace(" | PlayLaunch", ""), path: config.path },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: config.h1,
    description: config.seoDescription,
    url: canonicalUrl,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: "Worldwide",
  };

  const itemListJsonLd = config.alternativesList
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: config.h1,
        itemListElement: config.alternativesList.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          description: item.summary,
        })),
      }
    : null;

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
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#E6EAF2] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#5B6577]">Compare</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">{config.eyebrow.split("·")[0].trim()}</span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3.5 py-1 text-xs font-bold text-[#00754B]">
                  <Scale className="h-3.5 w-3.5" />
                  {config.eyebrow}
                </span>
                <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {config.h1}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
                  {config.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Talk on WhatsApp (<30 min)"
                    message={config.whatsappMessage}
                    location="compare_hero"
                    size="lg"
                  />
                  <Link
                    href="/app-audit"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span>Start with App Audit</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <p className="mt-4 text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote} · {config.updatedLabel}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white p-3 shadow-[0_20px_56px_-22px_rgba(11,18,32,0.14)]">
                  <Image
                    src={config.heroImage}
                    alt={config.heroImageAlt}
                    width={960}
                    height={540}
                    priority
                    className="h-auto w-full rounded-[16px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Fairness & Independence Disclosure Banner */}
            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#5B6577]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6BFF]" />
              <p>{config.disclosure}</p>
            </div>
          </div>
        </section>

        {/* Quick Verdict Cards */}
        <section className="bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              {config.tldrVerdict.heading}
            </h2>
            <div className="mt-7 grid gap-6 lg:grid-cols-2">
              {config.tldrVerdict.cards.map((card) => (
                <div
                  key={card.title}
                  className={`rounded-[24px] border bg-white p-6 shadow-xs sm:p-8 ${
                    card.tone === "emerald"
                      ? "border-[#00C07F]/35 ring-1 ring-[#00C07F]/15"
                      : "border-[#E6EAF2]"
                  }`}
                >
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      card.tone === "emerald"
                        ? "bg-[#00C07F]/10 text-[#00754B]"
                        : "bg-[#2F6BFF]/10 text-[#1D56E0]"
                    }`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-[#0B1220]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {card.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {card.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-[#0B1220]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Matrix Table */}
        <section className="border-y border-[#E6EAF2] bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {config.matrixHeading}
              </h2>
              <p className="mt-3 text-base text-[#5B6577]">{config.matrixIntro}</p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-[24px] border border-[#E6EAF2] bg-white shadow-xs">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC]">
                    {config.columns.map((col, idx) => (
                      <th
                        key={col.label}
                        scope="col"
                        className={`px-5 py-4 font-heading text-xs font-extrabold tracking-wide uppercase ${
                          col.highlight
                            ? "bg-[#00C07F]/10 text-[#00754B]"
                            : idx === 0
                              ? "text-[#0B1220]"
                              : "text-[#5B6577]"
                        }`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EAF2]">
                  {config.rows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-[#F8FAFC]/70"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-semibold text-[#0B1220]"
                      >
                        <div>{row.feature}</div>
                        {row.note && (
                          <div className="mt-0.5 text-xs font-normal text-[#5B6577]">
                            {row.note}
                          </div>
                        )}
                      </th>
                      {row.values.map((cell, i) => (
                        <td
                          key={`${row.feature}-${i}`}
                          className={`px-5 py-4 ${
                            config.columns[i + 1]?.highlight
                              ? "bg-[#00C07F]/[0.03]"
                              : ""
                          }`}
                        >
                          {renderCell(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Alternatives Breakdown if configured */}
        {config.alternativesList && (
          <section className="bg-[#F8FAFC] py-14 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                Detailed Breakdown of All 5 Google Play Launch Routes
              </h2>
              <div className="mt-8 space-y-6">
                {config.alternativesList.map((alt) => (
                  <article
                    key={alt.name}
                    className="rounded-[24px] border border-[#E6EAF2] bg-white p-6 shadow-xs sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-xl font-bold text-[#0B1220]">
                        {alt.name}
                      </h3>
                      <span className="rounded-full border border-[#2F6BFF]/25 bg-[#2F6BFF]/10 px-3 py-1 text-xs font-bold text-[#1D56E0]">
                        {alt.badge}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6577]">
                      {alt.summary}
                    </p>
                    <div className="mt-4 grid gap-3 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 text-xs sm:grid-cols-3">
                      <div>
                        <span className="font-bold text-[#0B1220]">Best For:</span>{" "}
                        <span className="text-[#5B6577]">{alt.bestFor}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#0B1220]">Timeline:</span>{" "}
                        <span className="text-[#5B6577]">{alt.timeline}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#0B1220]">Pricing:</span>{" "}
                        <span className="text-[#5B6577]">{alt.pricingModel}</span>
                      </div>
                    </div>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-bold tracking-wide text-[#00754B] uppercase">
                          Strengths
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-[#0B1220]">
                          {alt.pros.map((p) => (
                            <li key={p} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-bold tracking-wide text-[#5B6577] uppercase">
                          Trade-Offs
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-[#5B6577]">
                          {alt.cons.map((c) => (
                            <li key={c} className="flex items-start gap-2">
                              <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Deep Dive Narrative Sections + Honest Pros/Cons */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              {config.deepDiveSections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                    {sec.heading}
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-[#5B6577]">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]"
                        >
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6BFF]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {config.prosCons.map((pc) => (
                <div
                  key={pc.subject}
                  className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-[#00C07F]" />
                    <h3 className="font-heading text-lg font-bold text-[#0B1220]">
                      {pc.subject}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#5B6577]">
                    {pc.tagline}
                  </p>
                  <div className="mt-4 space-y-2">
                    {pc.pros.map((pro) => (
                      <div
                        key={pro}
                        className="flex items-start gap-2 text-sm text-[#0B1220]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                        <span>{pro}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 border-t border-[#E6EAF2] pt-4 space-y-2">
                    {pc.cons.map((con) => (
                      <div
                        key={con}
                        className="flex items-start gap-2 text-sm text-[#5B6577]"
                      >
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <span>{con}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-14">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220]">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-4">
                {config.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-[20px] border border-[#E6EAF2] bg-white p-6"
                  >
                    <h3 className="font-heading text-base font-bold text-[#0B1220]">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Related Resources */}
            <div className="mt-14 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8">
              <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                Continue Researching Your Play Store Launch
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {config.relatedLinks.map((rl) => (
                  <Link
                    key={rl.href}
                    href={rl.href}
                    className="flex items-center justify-between rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#2F6BFF]/40 hover:bg-[#F8FAFC]"
                  >
                    <span>{rl.label}</span>
                    <span className="rounded-md bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-bold text-[#1D56E0]">
                      {rl.tag}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
