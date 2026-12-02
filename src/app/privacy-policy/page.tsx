import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPageTemplate } from "@/components/sections/SubpageShell";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | PlayLaunch",
  description:
    "How PlayLaunch collects, protects, and handles client app files, contact details, and analytics at playlaunch.space.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      title="Privacy Policy"
      path="/privacy-policy"
      sections={siteConfig.legal.privacy}
    />
  );
}
