import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_DATA } from "@/data";
import JsonLd from "@/components/shared/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Answers to common questions about Chauhan Medical Store / Chauhan Pharma, prescription dispensing, medicine availability, and healthcare products in Kushinagar.",
  path: "/faq",
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SITE_DATA.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
      {children}
    </>
  );
}
