import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Birthday, Anniversary & Event Decoration in Kasia, Kushinagar | Chauhan Tent House",
  description:
    "Birthday party decoration in Kasia, birthday stage decoration, anniversary setup, corporate events, and religious & family function decoration near Sapaha and Kushinagar by Chauhan Tent House.",
  path: "/tent-house/event-decoration",
  image: "/images/tent-hero-banner.webp",
  keywords: [
    "Birthday Party Decoration in Kasia",
    "Birthday Decoration in Kushinagar",
    "Birthday Stage Decoration",
    "Anniversary Decoration",
    "Event Decoration in Kasia",
    "Party Decoration near Sapaha",
    "Family Function Decoration",
    "Religious Function Decoration",
  ],
});

export default function EventDecorationPage() {
  return (
    <TentShowcasePage
      title="Birthday, Corporate & Social Event Decoration"
      subtitle="Event Services"
      description="Complete venue transformation for birthday parties, anniversaries, corporate gatherings, religious functions, school & college annual days, and exhibitions across Kasia, Sapaha, and Kushinagar."
      image="/images/tent-hero-banner.webp"
      category="Event Services"
      path="/tent-house/event-decoration"
    />
  );
}
