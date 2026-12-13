import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("launch-desk");

export default function LaunchDeskHubPage() {
  return renderHubPage("launch-desk");
}
