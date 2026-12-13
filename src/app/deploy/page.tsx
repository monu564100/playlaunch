import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("deploy");

export default function DeployHubPage() {
  return renderHubPage("deploy");
}
