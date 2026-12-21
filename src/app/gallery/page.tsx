import type { Metadata } from "next";
import GallerySection from "@/components/shared/GallerySection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Photo Gallery - Chauhan Pharma & Tent House",
  description:
    "View photos of Chauhan Pharma's pharmacy store & healthcare products alongside Chauhan Tent House's wedding mandaps, German hangers, and catering setups.",
  path: "/gallery",
});

export default function GroupGalleryPage() {
  return (
    <GallerySection
      title="Chauhan Business Group Photo Gallery"
      subtitle="Filter by All, Pharma, or Tent House and click any photo to view in full screen."
    />
  );
}
