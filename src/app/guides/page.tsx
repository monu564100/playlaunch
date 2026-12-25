import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Clock, ShieldCheck } from "lucide-react";
import { GUIDES_DATA } from "@/config/guides";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Google Play Store Visual Publishing Guides (2027) | PlayLaunch",
  description:
    "Step-by-step interactive Play Console blueprints with official Android Studio & Google Play screenshots, checklists, Data Safety & Closed Testing guides.",
  path: "/guides",
  keywords: [
    "publish app in playstore guide",
    "google play console step by step guide",
    "google play publishing blueprints",
  ],
});

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Visual Guides", path: "/guides" },
  ]);

  const guides = Object.values(GUIDES_DATA);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="bg-white">
        <section className="relative border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-18">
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
              <span className="text-[#0B1220]">Visual Publishing Guides</span>
            </nav>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#00754B]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Interactive Step-by-Step Play Console Field Manuals</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
              Google Play Publishing Blueprints &amp; Visual Walkthroughs
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5B6577] sm:text-lg">
              Clear, practitioner-written guides backed by official Android Developers visuals, Data Safety checklists, and troubleshooting notes from real Play Console launches.
            </p>
            <div className="mt-7">
              <WhatsAppButton
                label="Want Us to Ship It in 2–3 Days*?"
                location="subpage"
                size="lg"
              />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <div className="mx-auto grid max-w-6xl gap-7 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white transition-all hover:border-[#2F6BFF] hover:shadow-md"
              >
                <div className="relative aspect-[16/9] border-b border-[#E6EAF2] bg-[#F8FAFC]">
                  <Image
                    src={g.heroImage}
                    alt={g.h1}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold text-[#00754B]">
                    {g.eyebrow}
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-extrabold text-[#0B1220] group-hover:text-[#1D56E0]">
                    {g.h1}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6577]">
                    {g.metaDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E6EAF2] pt-4 text-xs font-semibold text-[#5B6577]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#1D56E0]" />
                      {g.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#1D56E0]">
                      <span>Open Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-[#00754B]" />
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B1220]">
                    Also explore our 4 Core Managed Launch Services
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B6577]">
                    App Audit, ASO Store Assets, Org Publishing (2–3 days*), and Ownership Transfer (&lt;48h*).
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-bold text-[#1D56E0]">
                <Link href="/app-audit" className="hover:underline">App Audit →</Link>
                <Link href="/aso-assets" className="hover:underline">ASO Assets →</Link>
                <Link href="/play-store-publishing" className="hover:underline">Play Publishing →</Link>
                <Link href="/app-ownership-transfer" className="hover:underline">Transfer →</Link>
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
