import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/sections/SubpageShell";

const page = siteConfig.servicePages["app-audit"];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: "/app-audit",
});

export default function AppAuditPage() {
  return <ServicePageTemplate slug="app-audit" />;
}
