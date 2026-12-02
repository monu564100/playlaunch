import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/sections/SubpageShell";

const page = siteConfig.servicePages["play-store-publishing"];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: "/play-store-publishing",
});

export default function PlayStorePublishingPage() {
  return <ServicePageTemplate slug="play-store-publishing" />;
}
