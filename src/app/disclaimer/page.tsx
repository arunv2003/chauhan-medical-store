import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Medical Disclaimer",
  description: "Medical information disclaimer for Chauhan Medical Store / Chauhan Pharma.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Medical Disclaimer"
      updatedAt="December 2026"
      intro="Information provided on the Chauhan Medical Store website—including product descriptions, compositions, usage notes, and health articles—is for general informational purposes only."
      sections={[
        {
          heading: "1. Not a Substitute for Medical Advice",
          body: "Nothing on this website constitutes a medical diagnosis or prescription. Always consult a qualified physician or healthcare provider regarding any medical condition or treatment.",
        },
        {
          heading: "2. Emergency Care",
          body: "In case of a medical emergency, please contact emergency medical services or visit the nearest hospital immediately.",
        },
        {
          heading: "3. Static Website Notice",
          body: "This website is a static frontend showcase for Chauhan Medical Store, Paremnagar, Kasia, Kushinagar, Uttar Pradesh, using representative product data.",
        },
      ]}
    />
  );
}
