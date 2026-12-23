import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowRight, HeartPulse, Award } from "lucide-react";
import JsonLd from "@/components/shared/JsonLd";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Chauhan Pharma | Medical Store in Kasia, Kushinagar",
  description:
    "Learn about Chauhan Pharma (Chauhan Medical Store) at Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia Bazaar area, Kushinagar, UP 274402 — verified batch medicines, cold-chain storage, and transparent counter billing.",
  path: "/pharma/about",
  image: "/images/hero-banner.webp",
  keywords: [
    "Chauhan Pharma Kasia",
    "Medical Store in Kasia Kushinagar",
    "Pharmacy near Sapaha Kasia Road",
    "Medicine Shop in Prem Nagar Kushinagar",
    "Medical Store near Narkatia Buzurg",
    "Pharmacy in Kasia Bazaar",
  ],
});

export default function PharmaAboutPage() {
  return (
    <div className="bg-white py-8 sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Pharmacy",
          "@id": `${SITE_URL}/pharma/#pharmacy`,
          name: "Chauhan Pharma",
          hasMap: "https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh",
          geo: {
            "@type": "GeoCoordinates",
            latitude: 26.7515435,
            longitude: 83.9268235,
          },
          alternateName: "Chauhan Medical Store",
          url: canonicalUrl("/pharma/about"),
          image: `${SITE_URL}/images/hero-banner.webp`,
          telephone: GROUP_CONTACT.pharma.phone,
          email: GROUP_CONTACT.pharma.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia Bazaar area",
            addressLocality: "Kasia, Kushinagar",
            addressRegion: "Uttar Pradesh",
            postalCode: "274402",
            addressCountry: "IN",
          },
          areaServed: ["Kasia", "Kasia Bazaar", "Prem Nagar", "Narkatia Buzurg", "Sapaha", "Kushinagar"],
          openingHours: "Mo-Su 08:00-22:00",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: "Chauhan Pharma", item: canonicalUrl("/pharma") },
            { "@type": "ListItem", position: 3, name: "About", item: canonicalUrl("/pharma/about") },
          ],
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              About Chauhan Pharma
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Located on Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia
              Bazaar area, Kushinagar district, Uttar Pradesh 274402, Chauhan
              Pharma supplies prescription medicines, over-the-counter remedies,
              Ayurvedic products, and home health devices with proper batch
              verification and cold-chain storage.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pharma/products"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-800"
              >
                Browse Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pharma/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Contact Pharmacy
              </Link>
            </div>
          </div>
          <img
            src="/images/hero-banner.webp"
            alt="Chauhan Pharma medical store counter in Paremnagar, Kasia"
            width={800}
            height={500}
            decoding="async"
            className="aspect-[16/10] w-full rounded-xl border border-slate-200 object-cover shadow-sm lg:col-span-6"
          />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Verified Stock",
              desc: "Procured from authorized distributors with batch and expiry checks.",
            },
            {
              icon: HeartPulse,
              title: "Cold-Chain Storage",
              desc: "Refrigerated storage for insulin, drops, and temperature-sensitive items.",
            },
            {
              icon: Award,
              title: "Clear Billing",
              desc: "Fair pricing and itemized bills for every counter purchase.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-sky-50/40 p-6"
            >
              <Icon className="h-6 w-6 text-sky-700" />
              <h2 className="mt-3 text-base font-bold text-slate-900">{title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
