import type { Metadata } from "next";
import { buildHubMetadata, renderHubPage } from "@/lib/programmatic-routes";

export const metadata: Metadata = buildHubMetadata("solutions");

export default function SolutionsHubPage() {
  return renderHubPage("solutions");
}
