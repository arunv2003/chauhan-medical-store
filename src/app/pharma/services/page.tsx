import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Healthcare Services - Chauhan Pharma",
  description:
    "Medicine guidance, diabetes and blood pressure care, first aid information, and home healthcare devices at Chauhan Pharma.",
  path: "/pharma/services",
});

export { default } from "@/app/services/page";
