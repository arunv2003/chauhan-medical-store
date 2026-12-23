import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/shared/JsonLd";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Chauhan Tent House | Tent House in Kasia & Sapaha, Kushinagar",
  description:
    "Learn about Chauhan Tent House in Paremnagar, Kasia, Kushinagar near Sapaha — supplying wedding tents, German hangers, mandap decor, catering setups, and generator backup.",
  path: "/tent-house/about",
  image: "/images/tent-hero-banner.webp",
  keywords: [
    "Chauhan Tent House",
    "Chauhan Tent House Kasia",
    "Chauhan Tent House Sapaha",
    "Tent House in Kushinagar",
    "Tent House near Sapaha",
  ],
});

export default function TentAboutPage() {
  return (
    <div className="bg-[#fdfbf7] py-8 text-[#451a03] sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Chauhan Tent House",
          url: canonicalUrl("/tent-house/about"),
          image: `${SITE_URL}/images/tent-hero-banner.webp`,
          telephone: GROUP_CONTACT.tentHouse.phone,
          email: GROUP_CONTACT.tentHouse.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia Bazaar area",
            addressLocality: "Kasia, Kushinagar",
            addressRegion: "Uttar Pradesh",
            postalCode: "274402",
            addressCountry: "IN",
          },
          areaServed: ["Kasia", "Sapaha", "Paremnagar", "Kushinagar"],
          openingHours: "Mo-Su 09:00-21:00",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: "Chauhan Tent House", item: canonicalUrl("/tent-house") },
            { "@type": "ListItem", position: 3, name: "About", item: canonicalUrl("/tent-house/about") },
          ],
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 rounded-xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              About Chauhan Tent House
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Based in Paremnagar, Kasia, Kushinagar, Chauhan Tent House
              supplies wedding tents, German hangers, stage and mandap
              decoration, catering setups, sound systems, and generator backup
              for family and community events.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tent-house/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7f1d1d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5f1313]"
              >
                View Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tent-house/booking"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-[#451a03] transition hover:bg-amber-400"
              >
                Book an Event
              </Link>
            </div>
          </div>
          <img
            src="/images/tent-hero-banner.webp"
            alt="Chauhan Tent House wedding and event setup in Kasia, Kushinagar"
            width={800}
            height={500}
            decoding="async"
            className="aspect-[16/10] w-full rounded-xl object-cover shadow-sm lg:col-span-6"
          />
        </div>
      </div>
    </div>
  );
}
