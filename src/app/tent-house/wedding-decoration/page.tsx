import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Wedding & Mandap Decoration in Kasia, Kushinagar | Chauhan Tent House",
  description:
    "Wedding stage decoration, floral mandap setup, Shadi tent decoration, Haldi, Mehndi, Engagement, Ring Ceremony, and Reception decor in Kasia, Sapaha & Kushinagar by Chauhan Tent House.",
  path: "/tent-house/wedding-decoration",
  image: "/images/tent-stage-mandap.webp",
  keywords: [
    "Wedding Decoration in Kasia",
    "Marriage Decoration in Kushinagar",
    "Wedding Stage Decoration",
    "Wedding Mandap Decoration",
    "Shadi Tent Decoration",
    "Reception Decoration",
    "Engagement Decoration",
    "Chauhan Tent House",
  ],
});

export default function WeddingDecorationPage() {
  return (
    <TentShowcasePage
      title="Wedding & Mandap Decoration"
      subtitle="Wedding Services"
      description="From Jaimala stages and floral mandaps to Haldi, Mehndi, Engagement, Ring Ceremony, and Reception setups, Chauhan Tent House handles wedding stage, mandap, and function decoration across Kasia, Sapaha, and Kushinagar."
      image="/images/tent-stage-mandap.webp"
      category="Wedding Services"
      path="/tent-house/wedding-decoration"
    />
  );
}
