import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pharma FAQ - Chauhan Pharma",
  description:
    "Frequently asked questions about Chauhan Pharma, prescription medicines, store hours, and healthcare products.",
  path: "/pharma/faq",
});

export { default } from "@/app/faq/page";
