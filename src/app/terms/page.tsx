import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPageTemplate } from "@/components/sections/SubpageShell";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service | PlayLaunch",
  description:
    "Terms governing PlayLaunch Android app audit, ASO asset design, Google Play publishing, and Play Console ownership transfer services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageTemplate
      title="Terms of Service"
      path="/terms"
      sections={siteConfig.legal.terms}
    />
  );
}
