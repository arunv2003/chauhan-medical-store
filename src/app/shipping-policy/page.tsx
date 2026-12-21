import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Shipping & Local Delivery Policy",
  description: "Local pickup and delivery guidelines for Chauhan Medical Store in Paremnagar, Kasia, Kushinagar.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      title="Shipping & Local Delivery Policy"
      updatedAt="December 2026"
      intro="Chauhan Medical Store offers convenient counter pickup and local delivery options across Paremnagar, Kasia, and nearby areas in Kushinagar district."
      sections={[
        {
          heading: "1. Store Counter Pickup",
          body: "Customers can visit Chauhan Medical Store at Paremnagar, Kasia, Kushinagar between 8:00 AM and 10:00 PM daily for immediate counter pickup.",
        },
        {
          heading: "2. Local Delivery Coverage",
          body: "Free local delivery is available on eligible orders above ₹300 within Paremnagar and Kasia Bazar limits, subject to pharmacist verification.",
        },
        {
          heading: "3. Cold-Chain Items",
          body: "Temperature-sensitive items such as insulin and specific drops are packed with insulated cooling packs or recommended for direct counter pickup.",
        },
      ]}
    />
  );
}
