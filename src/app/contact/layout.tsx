import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us - Chauhan Business Group",
  description:
    "Contact Chauhan Pharma and Chauhan Tent House in Paremnagar, Kasia, District Kushinagar, Uttar Pradesh. Call +91 96215 82325, email cdipendra319@gmail.com, or get directions.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
