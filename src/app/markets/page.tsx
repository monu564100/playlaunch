import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("markets");

export default function MarketsHubPage() {
  return renderHubPage("markets");
}
