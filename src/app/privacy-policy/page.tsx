import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for the Chauhan Medical Store / Chauhan Pharma static website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      updatedAt="December 2026"
      intro="Chauhan Medical Store (Paremnagar, Kasia, Kushinagar, Uttar Pradesh) respects your privacy. This static website stores your shopping cart, wishlist, and basic preferences locally in your browser."
      sections={[
        {
          heading: "1. Local Browser Storage",
          body: "Your cart items, wishlist selections, and selected delivery area are stored exclusively in your browser's LocalStorage. No personal health records or payment data are transmitted to external servers.",
        },
        {
          heading: "2. Contact Inquiries",
          body: "Information entered in the contact or medicine availability forms is used solely for frontend demonstration and inquiry preparation before visiting our Paremnagar counter.",
        },
        {
          heading: "3. Data Security",
          body: "Because this is a static frontend platform, you may clear your browser data at any time to remove saved cart, wishlist, or session entries.",
        },
      ]}
    />
  );
}
