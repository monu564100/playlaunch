import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  renderSectionArchive,
} from "@/lib/section-routes";

export const metadata: Metadata = buildSectionIndexMetadata("tech", 1);

export default function TechIndexPage() {
  return renderSectionArchive("tech", 1);
}
