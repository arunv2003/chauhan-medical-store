import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Return & Refund Policy",
  description: "Return and refund guidelines for medicines and healthcare items at Chauhan Medical Store.",
  path: "/return-policy",
});

export default function ReturnPolicyPage() {
  return (
    <PolicyLayout
      title="Return & Refund Policy"
      updatedAt="December 2026"
      intro="At Chauhan Medical Store, we ensure every product is checked for batch integrity and expiry before handover. Please review our return guidelines below."
      sections={[
        {
          heading: "1. Eligible Returns",
          body: "Unopened, undamaged medicines and healthcare products with original bill and intact strip/seal may be exchanged or returned within 7 days of purchase.",
        },
        {
          heading: "2. Non-Returnable Items",
          body: "Cold-chain products (insulin, vaccines), opened syrups, surgical consumables, and personal hygiene items cannot be returned once sold for safety reasons.",
        },
        {
          heading: "3. Defective Devices",
          body: "Health devices such as BP monitors and glucometers carry manufacturer warranty and are eligible for replacement if found defective upon inspection.",
        },
      ]}
    />
  );
}
