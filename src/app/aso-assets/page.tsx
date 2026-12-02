import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/sections/SubpageShell";

const page = siteConfig.servicePages["aso-assets"];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: "/aso-assets",
});

export default function AsoAssetsPage() {
  return <ServicePageTemplate slug="aso-assets" />;
}
