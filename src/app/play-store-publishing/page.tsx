import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/config/site";
import { PLAY_STORE_PUBLISHING_HREFLANG } from "@/config/intl";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/sections/SubpageShell";

const page = siteConfig.servicePages["play-store-publishing"];

const baseMeta = buildPageMetadata({
  title: page.title,
  description: page.metaDescription,
  path: "/play-store-publishing",
});

export const metadata: Metadata = {
  ...baseMeta,
  alternates: {
    canonical: `${SITE_URL}/play-store-publishing`,
    languages: PLAY_STORE_PUBLISHING_HREFLANG,
  },
};

export default function PlayStorePublishingPage() {
  return <ServicePageTemplate slug="play-store-publishing" />;
}
