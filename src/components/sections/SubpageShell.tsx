import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronRight, Languages } from "lucide-react";
import { INTL_LANGUAGE_SWITCHER } from "@/config/intl";
import { REGION_CONFIGS } from "@/config/regions";
import { siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export type ServiceSlug = keyof typeof siteConfig.servicePages;

export function ServicePageTemplate({ slug }: { slug: ServiceSlug }) {
  const page = siteConfig.servicePages[slug];
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: page.h1, path: `/${page.slug}` },
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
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
        <section className="relative border-b border-[#E6EAF2] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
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
              <span className="text-[#0B1220]">{page.h1}</span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold text-[#1D56E0]">
                  {page.eyebrow}
                </span>
                <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {page.h1}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
                  {page.intro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Book on WhatsApp"
                    message={`Hi PlayLaunch! I'm interested in ${page.h1}. Can we talk for 30 minutes?`}
                    location="subpage"
                    size="lg"
                  />
                  <Link
                    href="/#how-it-works"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>See 4-step pipeline</span>
                  </Link>
                </div>

                <p className="mt-4 text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white p-4 shadow-[0_18px_48px_-18px_rgba(11,18,32,0.12)]">
                  <Image
                    src={page.image}
                    alt={page.imageAlt}
                    fill
                    priority
                    sizes="360px"
                    className="object-contain p-3"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[#0B1220] sm:text-3xl">
              What&apos;s included
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {page.deliverables.map((item) => (
                <div
                  key={item}
                  className="card-surface flex items-start gap-3 p-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/18 text-[#00754B]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-[#0B1220]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                Common questions
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {page.faqs.map((faq) => (
                  <article key={faq.question} className="card-surface p-6">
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

            <div className="mt-12 rounded-2xl border border-[#E6EAF2] bg-white p-6">
              <h2 className="font-heading text-base font-bold text-[#0B1220]">
                Official Google Play Documentation &amp; Related Guides
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
                <a
                  href="https://support.google.com/googleplay/android-developer/answer/9859152"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1.5 text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                >
                  Create &amp; Set Up App (Google Help)
                </a>
                <a
                  href="https://support.google.com/googleplay/android-developer/answer/14151465"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1.5 text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                >
                  App Testing Rules (answer/14151465)
                </a>
                <a
                  href="https://support.google.com/googleplay/android-developer/answer/6230247"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1.5 text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                >
                  App Transfer Guide (answer/6230247)
                </a>
                <Link
                  href="/blog/how-long-does-google-play-review-take"
                  className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-[#1D56E0] hover:bg-[#DBEAFE]"
                >
                  Play Review Time Guide
                </Link>
                <Link
                  href="/blog/transfer-app-between-play-console-accounts"
                  className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-[#1D56E0] hover:bg-[#DBEAFE]"
                >
                  Play Console Transfer Checklist
                </Link>
              </div>
            </div>

            {slug === "play-store-publishing" && (
              <div className="mt-14 rounded-2xl border border-[#E6EAF2] bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Languages className="h-4 w-4 text-[#1D56E0]" />
                  <h2 className="font-heading text-base font-bold text-[#0B1220]">
                    Play Store Publishing in Your Language &amp; Country
                  </h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {INTL_LANGUAGE_SWITCHER.map((item) => (
                    <Link
                      key={item.hreflang}
                      href={item.href}
                      hrefLang={item.hreflang}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        item.href === "/play-store-publishing"
                          ? "bg-[#0B1220] text-white"
                          : "border border-[#E6EAF2] bg-[#F8FAFC] text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                      }`}
                    >
                      {item.nativeLabel} · {item.regionLabel}
                    </Link>
                  ))}
                  {REGION_CONFIGS.filter((r) =>
                    ["publish-app-usa", "publish-app-uk"].includes(r.slug)
                  ).map((r) => (
                    <Link
                      key={r.slug}
                      href={`/${r.slug}`}
                      hrefLang={r.hreflang}
                      className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                    >
                      {r.countryName} ({r.hreflang})
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export function LegalPageTemplate({
  title,
  path,
  sections,
}: {
  title: string;
  path: string;
  sections: ReadonlyArray<{ readonly heading: string; readonly body: string }>;
}) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: title, path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
          >
            <Link href="/" className="hover:text-[#0B1220]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0B1220]">{title}</span>
          </nav>

          <h1 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#5B6577]">
            Last updated: {siteConfig.legal.lastUpdated} ·{" "}
            {siteConfig.brand.domain}
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E6EAF2] pt-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#5B6577]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
            <p className="text-sm text-[#5B6577]">
              Questions? Reach out directly via WhatsApp (
              {siteConfig.brand.whatsappDisplay}) or email{" "}
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="font-semibold text-[#1D56E0] hover:underline"
              >
                {siteConfig.brand.email}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
