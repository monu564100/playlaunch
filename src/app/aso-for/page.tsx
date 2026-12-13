import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("aso-for");

export default function AsoForHubPage() {
  return renderHubPage("aso-for");
}
