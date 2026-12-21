import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pharma Brands - Chauhan Pharma",
  description:
    "Browse pharmaceutical and healthcare brands available at Chauhan Pharma in Paremnagar, Kasia, Kushinagar.",
  path: "/pharma/brands",
});

export { default } from "@/app/brands/page";
