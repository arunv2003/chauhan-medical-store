import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Shopping Cart - Chauhan Pharma",
  description: "Your saved pharmacy cart items at Chauhan Pharma.",
  path: "/pharma/cart",
  noIndex: true,
});

export default function PharmaCartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
