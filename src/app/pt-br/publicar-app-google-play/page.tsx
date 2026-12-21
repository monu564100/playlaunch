import type { Metadata } from "next";
import { buildIntlMetadata } from "@/config/intl";
import { LocalizedPublishPageView } from "@/components/intl/LocalizedPublishPageView";

export const metadata: Metadata = buildIntlMetadata("pt-br/publicar-app-google-play");

export default function PtBrPublicarAppPage() {
  return <LocalizedPublishPageView slug="pt-br/publicar-app-google-play" />;
}
