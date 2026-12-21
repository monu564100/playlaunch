import type { Metadata } from "next";
import { buildIntlMetadata } from "@/config/intl";
import { LocalizedPublishPageView } from "@/components/intl/LocalizedPublishPageView";

export const metadata: Metadata = buildIntlMetadata("ar/nashr-tatbiq-google-play");

export default function ArNashrTatbiqPage() {
  return <LocalizedPublishPageView slug="ar/nashr-tatbiq-google-play" />;
}
