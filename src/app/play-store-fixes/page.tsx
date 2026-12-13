import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("play-store-fixes");

export default function FixesHubPage() {
  return renderHubPage("play-store-fixes");
}
