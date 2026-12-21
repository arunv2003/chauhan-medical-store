import type { Metadata } from "next";
import TentShowcasePage from "@/components/tent-house/TentShowcasePage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Event Decoration Services - Chauhan Tent House",
  description:
    "Birthday party, anniversary, corporate event, religious function, and exhibition decoration services in Kushinagar by Chauhan Tent House.",
  path: "/tent-house/event-decoration",
  image: "/images/tent-hero-banner.webp",
});

export default function EventDecorationPage() {
  return (
    <TentShowcasePage
      title="Birthday, Corporate & Social Event Decoration"
      subtitle="Event Services"
      description="Complete venue transformation for birthday parties, anniversaries, corporate gatherings, religious functions, school & college annual days, and exhibitions across Kushinagar."
      image="/images/tent-hero-banner.webp"
      category="Event Services"
    />
  );
}
