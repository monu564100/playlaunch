import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/sections/SubpageShell";

const page = siteConfig.servicePages["app-ownership-transfer"];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: "/app-ownership-transfer",
});

export default function AppOwnershipTransferPage() {
  return <ServicePageTemplate slug="app-ownership-transfer" />;
}
