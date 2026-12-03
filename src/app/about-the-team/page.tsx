import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight, ShieldCheck, Users, Wrench } from "lucide-react";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = buildPageMetadata({
  title: "About the Team | PlayLaunch",
  description:
    "Meet the PlayLaunch Android release audit, ASO asset design, and Google Play Console transfer specialists serving India and founders worldwide.",
  path: "/about-the-team",
});

export default function AboutTheTeamPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About the Team", path: "/about-the-team" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white">
        <section className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">About the Team</span>
            </nav>

            <p className="mt-6 text-sm font-semibold text-[#1D56E0]">
              Who Runs PlayLaunch
            </p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
              Specialists focused solely on clean Google Play launches
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
              Based in Bengaluru, India and working with Android builders
              worldwide, PlayLaunch combines pre-submission compliance audits,
              high-CTR ASO asset design, Play Console release operations, and
              under-48-hour app ownership transfers*.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-4xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            <article className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] text-[#1D56E0]">
                <Wrench className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                Release &amp; Audit Engineers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                Inspect AAB manifests, target SDK levels, permissions, Data
                Safety disclosures, and login-wall reviewer readiness before
                submission.
              </p>
            </article>

            <article className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] text-[#00754B]">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                ASO Designers &amp; Copywriters
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                Craft Play Store icons, 1024x500 feature graphics, annotated
                screenshots, and keyword-structured descriptions built for
                search discovery.
              </p>
            </article>

            <article className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] text-[#6442EB]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                Console Transfer Operators
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                Manage live publishing on our established organization Play
                Console and coordinate official transfers to your own account.
              </p>
            </article>
          </div>

          <div className="mx-auto mt-12 max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="card-surface p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                Our Operating Principles
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  "Independent service: PlayLaunch is not affiliated with or endorsed by Google LLC.",
                  "Audit before publishing: we surface blockers upfront rather than guessing in live review.",
                  "Full ownership transfer: your code, brand, and live Play listing move cleanly to your console.",
                  "Zero fabricated claims: guides and updates cite primary Android and Google Play documentation.",
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  label="Book a 30-Min Call on WhatsApp"
                  message={siteConfig.whatsappMessages.hero}
                  location="subpage"
                />
                <Link
                  href="/editorial-policy"
                  className="text-sm font-semibold text-[#1D56E0] hover:underline"
                >
                  Read our Editorial Policy →
                </Link>
              </div>
              <p className="mt-3 text-xs text-[#5B6577]">
                * {siteConfig.brand.timelineFootnote}
              </p>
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
