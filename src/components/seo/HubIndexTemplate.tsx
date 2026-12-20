import Link from "next/link";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";
import type { ProgrammaticPageData } from "@/config/seo/programmatic";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function HubIndexTemplate({
  title,
  description,
  path,
  eyebrow,
  h1,
  intro,
  items,
}: {
  title: string;
  description: string;
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  items: ProgrammaticPageData[];
}) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: h1, path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
              <span className="text-[#0B1220]">{title.replace(" | PlayLaunch", "")}</span>
            </nav>

            <div className="mt-6 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2F6BFF]/30 bg-[#2F6BFF]/10 px-3.5 py-1 text-xs font-bold text-[#1D56E0]">
                <Layers className="h-3.5 w-3.5" />
                {eyebrow} · {items.length} Guides
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                {h1}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                {intro || description}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <WhatsAppButton
                  label="Talk on WhatsApp (<30 min)"
                  message={`Hi PlayLaunch! I was browsing ${h1} and want to discuss launching my app.`}
                  location="subpage"
                  size="lg"
                />
                <Link
                  href="/sitemap"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                >
                  <span>Browse All Sitemaps</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E6EAF2] bg-white p-5 transition-all hover:border-[#2F6BFF]/40 hover:shadow-sm"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-wide text-[#00754B] uppercase">
                      {item.eyebrow}
                    </span>
                    <h2 className="mt-1.5 font-heading text-base font-bold text-[#0B1220] group-hover:text-[#1D56E0]">
                      {item.h1}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5B6577]">
                      {item.seoDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#1D56E0]">
                    <span>{item.quickFacts[0]?.value ?? item.eyebrow.split("·")[0].trim()}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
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
