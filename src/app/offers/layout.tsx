import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Special Pharmacy Offers & Deals",
  description:
    "Explore seasonal healthcare offers, promo codes, and pharmacy discounts at Chauhan Pharma in Paremnagar, Kasia, Kushinagar.",
  path: "/offers",
});

export default function OffersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
