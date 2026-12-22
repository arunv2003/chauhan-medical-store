import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "German Hanger, Wedding Tents & Furniture Rental in Kasia, Kushinagar | Chauhan Tent House",
  description:
    "Book waterproof German hanger tents, VIP tents, Pagoda tents, Shamiana, sofa sets, banquet chairs, and dining tables in Kasia, Sapaha & Kushinagar with Chauhan Tent House.",
  path: "/tent-house/tents-equipment",
  image: "/images/tent-german-hanger.webp",
  keywords: [
    "Wedding Tent House in Kasia",
    "Tent Booking in Kushinagar",
    "Marriage Tent House near Sapaha",
    "German Hanger Tents",
    "Waterproof Tents",
    "Wedding Furniture Rental",
    "Chauhan Tent House Kasia",
  ],
});

export default function TentsEquipmentPage() {
  return (
    <TentShowcasePage
      title="German Hanger, Waterproof Tents & Furniture"
      subtitle="Tent & Infrastructure"
      description="Pillarless waterproof German hanger structures, VIP tents, Pagoda tents, Shamiana, canopies, VIP sofa sets, banquet chairs, tables, and complete dining setups across Kasia, Sapaha, and Kushinagar."
      image="/images/tent-german-hanger.webp"
      category="Tent & Infrastructure"
      path="/tent-house/tents-equipment"
    />
  );
}
