import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "German Hanger, Waterproof Tents & Furniture - Chauhan Tent House",
  description:
    "Rent pillarless waterproof German hanger tents, VIP tents, Pagoda tents, Shamiana, sofa sets, banquet chairs, and dining tables in Kushinagar.",
  path: "/tent-house/tents-equipment",
  image: "/images/tent-german-hanger.webp",
});

export default function TentsEquipmentPage() {
  return (
    <TentShowcasePage
      title="German Hanger, Waterproof Tents & Furniture"
      subtitle="Tent & Infrastructure"
      description="Pillarless waterproof German hanger structures, VIP tents, Pagoda tents, Shamiana, canopies, VIP sofa sets, banquet chairs, tables, and complete dining setups."
      image="/images/tent-german-hanger.webp"
      category="Tent & Infrastructure"
    />
  );
}
