import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPageTemplate } from "@/components/sections/SubpageShell";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund Policy | PlayLaunch",
  description:
    "Milestone-based refund terms and pre-audit transparency policy for PlayLaunch Google Play app publishing packages.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPageTemplate
      title="Refund Policy"
      path="/refund-policy"
      sections={siteConfig.legal.refund}
    />
  );
}
