import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pharma Wishlist - Chauhan Pharma",
  description: "Your shortlisted medicines and healthcare products at Chauhan Pharma.",
  path: "/pharma/wishlist",
  noIndex: true,
});

export default function PharmaWishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
