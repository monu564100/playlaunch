import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Info,
  ShieldCheck,
} from "lucide-react";
import { GUIDES_DATA, type GuideSlug } from "@/config/guides";
import { SITE_URL, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { GuideSchematicDiagram } from "@/components/guides/GuideDiagrams";
import {
  BuildCommandSwitcher,
  InteractiveChecklistWidget,
  StickyGuideToc,
} from "@/components/guides/InteractiveGuideClient";

export function GuidePageTemplate({ slug }: { slug: GuideSlug }) {
  const guide = GUIDES_DATA[slug];
  const fullUrl = `${SITE_URL}/guides/${guide.slug}`;
  const waHref = buildWhatsAppUrl(guide.comparisonCallout.whatsappText);

  const tocItems = [
    { id: "before-you-start", label: "Before You Start (Checklist)" },
    ...guide.steps.map((s) => ({
      id: s.id,
      label: `${s.stepNumber}. ${s.title}`,
    })),
    { id: "fast-launch-option", label: "PlayLaunch 2–3 Day* Path" },
    { id: "guide-faqs", label: "Frequently Asked Questions" },
    { id: "official-sources", label: "Official Google Sources" },
  ];

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.h1, path: `/guides/${guide.slug}` },
  ]);

  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.h1,
    description: guide.metaDescription,
    image: [`${SITE_URL}${guide.heroImage}`],
    datePublished: guide.updatedDate,
    dateModified: guide.updatedDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
    author: {
      "@type": "Organization",
      name: "PlayLaunch Engineering Team",
      url: `${SITE_URL}/about-the-team`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/icon-512.png`,
      },
    },
    citation: guide.sources.map((s) => s.url),
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.h1,
    description: guide.metaDescription,
    step: guide.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.title,
      text: `${s.quickSummary} ${s.actionItems.join(" ")}`,
      url: `${fullUrl}#${s.id}`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const otherGuides = Object.values(GUIDES_DATA).filter(
    (g) => g.slug !== guide.slug
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main id="main-content" className="bg-white">
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-12 sm:py-16">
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
              <Link href="/guides" className="hover:text-[#0B1220]">
                Visual Guides
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="truncate text-[#0B1220]">{guide.h1}</span>
            </nav>

            <div className="mt-7 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#00754B]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{guide.eyebrow}</span>
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {guide.h1}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                  {guide.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#5B6577]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#1D56E0]" />
                    {guide.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#00754B]" />
                    Updated {guide.updatedDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#00C07F]" />
                    Verified against Google Play Console docs
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Book 30-Min Launch Call"
                    message={guide.comparisonCallout.whatsappText}
                    location="subpage"
                    size="lg"
                  />
                  <a
                    href="#before-you-start"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                  >
                    <span>Jump to Interactive Checklist</span>
                    <ArrowRight className="h-4 w-4 text-[#1D56E0]" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-sm">
                  <Image
                    src={guide.heroImage}
                    alt={guide.h1}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-column Guide + Sticky TOC */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Article Column */}
            <article className="min-w-0 space-y-12 lg:col-span-8">
              {/* Interactive Checklist */}
              <div id="before-you-start" className="scroll-mt-24">
                <InteractiveChecklistWidget
                  title={guide.checklistTitle}
                  items={guide.checklistItems}
                />
              </div>

              {/* Spec Table (when configured) */}
              {guide.specTable && (
                <div className="overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white">
                  <div className="border-b border-[#E6EAF2] bg-[#F8FAFC] px-6 py-4">
                    <h2 className="font-heading text-lg font-extrabold text-[#0B1220]">
                      {guide.specTable.heading}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead className="border-b border-[#E6EAF2] bg-[#F8FAFC] text-[#0B1220]">
                        <tr>
                          {guide.specTable.headers.map((h) => (
                            <th key={h} className="px-5 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {guide.specTable.rows.map((row) => (
                          <tr
                            key={row[0]}
                            className="border-t border-[#E6EAF2] text-[#293244]"
                          >
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-5 py-3 ${ci === 0 ? "font-bold text-[#0B1220]" : ""}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sequential Walkthrough Steps */}
              <div className="space-y-10">
                {guide.steps.map((step) => (
                  <section
                    key={step.id}
                    id={step.id}
                    className="scroll-mt-24 rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D56E0]">
                        {step.stageLabel}
                      </span>
                      <span className="font-heading text-xs font-extrabold tracking-widest text-[#5B6577]">
                        STEP {step.stepNumber}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1220]">
                      {step.stepNumber}. {step.title}
                    </h2>

                    <p className="mt-3 text-base font-medium leading-relaxed text-[#0B1220]">
                      {step.quickSummary}
                    </p>

                    <p className="mt-3 text-base leading-[1.75] text-[#475569]">
                      {step.humanNote}
                    </p>

                    {/* What You Should See Confirmation Box */}
                    <div className="mt-5 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-4">
                      <p className="text-xs font-extrabold tracking-wider text-[#00754B] uppercase">
                        What You Should See in Play Console
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#0B1220]">
                        {step.youShouldSee}
                      </p>
                    </div>

                    {/* Action Bullets */}
                    <ul className="mt-5 space-y-2.5">
                      {step.actionItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#293244]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/18 text-[#00754B]">
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Framework Build Commands Switcher */}
                    {step.commandTabs && (
                      <BuildCommandSwitcher tabs={step.commandTabs} />
                    )}

                    {/* Real Cited Images + Bespoke Schematics */}
                    {step.figures && step.figures.length > 0 && (
                      <div className="mt-6 space-y-5">
                        {step.figures.map((fig) => (
                          <figure
                            key={fig.alt}
                            className="overflow-hidden rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC]"
                          >
                            <div className="p-3 sm:p-4">
                              {fig.diagramType ? (
                                <GuideSchematicDiagram type={fig.diagramType} />
                              ) : (
                                <div className="flex justify-center overflow-hidden rounded-xl bg-white p-2">
                                  <Image
                                    src={fig.src}
                                    alt={fig.alt}
                                    width={fig.width}
                                    height={fig.height}
                                    className="h-auto max-w-full rounded-lg object-contain"
                                  />
                                </div>
                              )}
                            </div>
                            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EAF2] bg-white px-4 py-3 text-xs text-[#5B6577]">
                              <span>{fig.caption}</span>
                              <a
                                href={fig.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#1D56E0] hover:underline"
                              >
                                <span>Source: {fig.sourceLabel}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    {/* Troubleshooting / Deep-dive Accordions */}
                    {step.accordions &&
                      step.accordions.map((acc) => (
                        <details
                          key={acc.summary}
                          className="group mt-5 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4"
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0B1220]">
                            <span className="inline-flex items-center gap-2">
                              {acc.tone === "warning" ? (
                                <AlertTriangle className="h-4 w-4 text-amber-600" />
                              ) : (
                                <Info className="h-4 w-4 text-[#1D56E0]" />
                              )}
                              <span>{acc.summary}</span>
                            </span>
                            <ChevronDown className="h-4 w-4 shrink-0 text-[#5B6577] transition-transform group-open:rotate-180" />
                          </summary>
                          <ul className="mt-3 space-y-2 border-t border-[#E6EAF2] pt-3 text-sm text-[#475569]">
                            {acc.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D56E0]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ))}

                    {step.relatedLink && (
                      <div className="mt-5 border-t border-[#E6EAF2] pt-4">
                        <Link
                          href={step.relatedLink.href}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D56E0] hover:underline"
                        >
                          <span>{step.relatedLink.label}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* PlayLaunch Conversion Comparison Box */}
              <div
                id="fast-launch-option"
                className="scroll-mt-24 rounded-[24px] border border-[#A7F3D0] bg-gradient-to-br from-[#ECFDF5]/70 via-white to-[#EFF6FF]/60 p-7 sm:p-9"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00754B] px-3 py-1 text-xs font-bold text-white">
                  Managed Option · 2–3 Days* Live + &lt;48h* Ownership Transfer
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  {guide.comparisonCallout.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {guide.comparisonCallout.summary}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm font-medium text-[#0B1220]">
                  {guide.comparisonCallout.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/20 text-[#00754B]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Book Your Launch on WhatsApp"
                    message={guide.comparisonCallout.whatsappText}
                    location="subpage"
                    size="lg"
                  />
                  <Link
                    href="/play-store-publishing"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D56E0] hover:underline"
                  >
                    <span>Explore 4-Step Launch Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <p className="mt-4 text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote}
                </p>
              </div>

              {/* FAQs */}
              <div id="guide-faqs" className="scroll-mt-24">
                <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {guide.faqs.map((faq) => (
                    <article
                      key={faq.question}
                      className="rounded-2xl border border-[#E6EAF2] bg-white p-5"
                    >
                      <h3 className="font-heading text-base font-bold text-[#0B1220]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                        {faq.answer}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Official Cited Sources */}
              <div
                id="official-sources"
                className="scroll-mt-24 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8"
              >
                <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
                  Official Sources &amp; Image Citations
                </h2>
                <p className="mt-2 text-xs text-[#5B6577]">
                  All steps, rules, and embedded reference screenshots are cross-checked against Google&apos;s official Android Developers &amp; Play Console documentation:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {guide.sources.map((src) => (
                    <li key={src.url} className="flex items-start gap-2">
                      <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[#1D56E0]" />
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1D56E0] hover:underline"
                      >
                        {src.title}
                      </a>
                      <span className="text-xs text-[#5B6577]">
                        ({src.publisher})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Walkthroughs */}
              <div className="border-t border-[#E6EAF2] pt-8">
                <h2 className="font-heading text-lg font-extrabold text-[#0B1220]">
                  Next Step-by-Step Visual Guides
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {otherGuides.map((og) => (
                    <Link
                      key={og.slug}
                      href={`/guides/${og.slug}`}
                      className="rounded-2xl border border-[#E6EAF2] bg-white p-5 transition-colors hover:border-[#2F6BFF]"
                    >
                      <span className="text-xs font-bold text-[#1D56E0]">
                        {og.eyebrow}
                      </span>
                      <p className="mt-1.5 font-heading text-base font-bold text-[#0B1220]">
                        {og.h1}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            {/* Sticky Sidebar TOC */}
            <div className="lg:col-span-4">
              <StickyGuideToc items={tocItems} whatsappHref={waHref} />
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
