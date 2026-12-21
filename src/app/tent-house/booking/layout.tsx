import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Book Chauhan Tent House - Event & Wedding Enquiry",
  description:
    "Submit a wedding or event booking enquiry for German hanger tents, mandap decoration, catering, DJ sound, and lighting with Chauhan Tent House in Kushinagar.",
  path: "/tent-house/booking",
  image: "/images/tent-hero-banner.webp",
});

export default function TentBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
