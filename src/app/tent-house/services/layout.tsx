import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tent, Wedding & Event Services - Chauhan Tent House",
  description:
    "Browse all 5 service categories from Chauhan Tent House: German hanger tents, wedding stage & mandap decor, event setups, catering, and DJ sound & lighting.",
  path: "/tent-house/services",
  image: "/images/tent-stage-mandap.webp",
});

export default function TentServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
