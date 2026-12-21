import type { Metadata } from "next";
import { buildIntlMetadata } from "@/config/intl";
import { LocalizedPublishPageView } from "@/components/intl/LocalizedPublishPageView";

export const metadata: Metadata = buildIntlMetadata("id/publish-aplikasi-play-store");

export default function IdPublishAplikasiPage() {
  return <LocalizedPublishPageView slug="id/publish-aplikasi-play-store" />;
}
