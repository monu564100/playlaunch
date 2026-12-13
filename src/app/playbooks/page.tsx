import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("playbooks");

export default function PlaybooksHubPage() {
  return renderHubPage("playbooks");
}
