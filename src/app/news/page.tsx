import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  renderSectionArchive,
} from "@/lib/section-routes";

export const metadata: Metadata = buildSectionIndexMetadata("news", 1);

export default function NewsIndexPage() {
  return renderSectionArchive("news", 1);
}
