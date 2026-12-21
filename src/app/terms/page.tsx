import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for Chauhan Medical Store / Chauhan Pharma in Paremnagar, Kasia, Kushinagar.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      updatedAt="December 2026"
      intro="By accessing and browsing the Chauhan Medical Store website, you agree to the following terms and pharmacy guidelines applicable to our store in Paremnagar, Kasia, Kushinagar, Uttar Pradesh."
      sections={[
        {
          heading: "1. Prescription Medicines (Rx)",
          body: "Medicines marked as Prescription Required are dispensed strictly upon presentation of a valid prescription from a registered medical practitioner at our pharmacy counter.",
        },
        {
          heading: "2. Pricing & Availability",
          body: "All prices, MRP figures, and discounts shown on this static website are indicative and subject to current batch pricing and stock availability at our Paremnagar store.",
        },
        {
          heading: "3. Responsible Use",
          body: "Do not self-medicate with prescription drugs. Always follow your doctor's dosage instructions and read product labels carefully.",
        },
      ]}
    />
  );
}
