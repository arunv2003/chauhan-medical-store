import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Wedding & Mandap Decoration - Chauhan Tent House",
  description:
    "Custom Jaimala stage, floral mandap, Haldi, Mehndi, Engagement, and Baraat entry decoration by Chauhan Tent House in Kushinagar.",
  path: "/tent-house/wedding-decoration",
  image: "/images/tent-stage-mandap.webp",
});

export default function WeddingDecorationPage() {
  return (
    <TentShowcasePage
      title="Wedding & Mandap Decoration"
      subtitle="Wedding Services"
      description="From Jaimala stages and floral mandaps to Haldi, Mehndi, Engagement, and entry setups, Chauhan Tent House handles wedding stage, mandap, and function decoration."
      image="/images/tent-stage-mandap.webp"
      category="Wedding Services"
    />
  );
}
