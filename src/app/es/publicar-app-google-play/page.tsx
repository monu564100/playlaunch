import type { Metadata } from "next";
import { buildIntlMetadata } from "@/config/intl";
import { LocalizedPublishPageView } from "@/components/intl/LocalizedPublishPageView";

export const metadata: Metadata = buildIntlMetadata("es/publicar-app-google-play");

export default function EsPublicarAppPage() {
  return <LocalizedPublishPageView slug="es/publicar-app-google-play" />;
}
