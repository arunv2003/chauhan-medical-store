import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/shared/JsonLd";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Chauhan Pharma Kasia | Pharmacy & Medical Store in Kushinagar",
  description:
    "Chauhan Pharma is a trusted pharmacy and medical store in Paremnagar, Kasia, Kushinagar near Sapaha. Genuine prescription medicines, OTC remedies, vitamins, Ayurvedic products, baby care, and diagnostic devices.",
  path: "/pharma",
  image: "/images/hero-banner.webp",
  keywords: [
    "Chauhan Pharma",
    "Chauhan Pharma Kasia",
    "Chauhan Pharma Sapaha",
    "Chauhan Pharma Paremnagar",
    "Chauhan Pharma Paremnagar Sapaha",
    "Pharmacy in Kasia Kushinagar",
    "Pharmacy near Sapaha Kasia Road",
    "Medicine Shop in Prem Nagar Kushinagar",
    "Medical Store near Narkatia Buzurg",
    "Pharmacy in Kasia Bazaar",
    "Medical Store in Kasia Kushinagar",
    "Medical Store near Sapaha",
    "Pharmacy in Kushinagar",
    "Chemist Shop in Kasia",
    "Chauhan Medical Store",
    "कसया मेडिकल स्टोर",
    "कसया दवा की दुकान",
    "कुशीनगर मेडिकल स्टोर",
    "कसया फार्मेसी",
    "कुशीनगर दवा दुकान",
    "Dipendra Chauhan",
    "Dipendar Chauhan",
  ],
});
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
} from "lucide-react";
import { PRODUCTS, SITE_DATA } from "@/data";
import type { ProductTag } from "@/types";
import ProductCard from "@/components/ProductCard";
import { CategoryBrowser } from "@/components/HomeSections";
import PharmaHeroSearch from "@/components/pharma/PharmaHeroSearch";

function PharmaShelf({
  title,
  tag,
  bgClass = "bg-white",
}: {
  title: string;
  tag: ProductTag;
  bgClass?: string;
}) {
  const items = PRODUCTS.filter((p) => p.tags.includes(tag)).slice(0, 4);

  return (
    <section className={`${bgClass} py-8 sm:py-10`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          <Link
            href={`/pharma/products?tag=${tag}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PharmaHomePage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Pharmacy",
          "@id": `${SITE_URL}/pharma/#pharmacy`,
          name: "Chauhan Pharma",
          hasMap: "https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh",
          alternateName: "Chauhan Medical Store",
          founder: {
            "@type": "Person",
            name: GROUP_CONTACT.owner,
            alternateName: "Dipendar Chauhan",
            image: `${SITE_URL}${GROUP_CONTACT.ownerImage}`,
            sameAs: [GROUP_CONTACT.instagramUrl],
          },
          sameAs: [GROUP_CONTACT.instagramUrl],
          description:
            "Retail pharmacy and medical store in Paremnagar, Kasia, Kushinagar offering prescription medicines, OTC healthcare, vitamins, Ayurvedic products, baby care, and diagnostic devices.",
          url: canonicalUrl("/pharma"),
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
          geo: {
            "@type": "GeoCoordinates",
            latitude: 26.7515435,
            longitude: 83.9268235,
          },
          areaServed: ["Kasia", "Kasia Bazaar", "Prem Nagar", "Narkatia Buzurg", "Sapaha", "Kushinagar"],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "22:00",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: GROUP_CONTACT.pharma.phone,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: canonicalUrl("/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Chauhan Pharma",
              item: canonicalUrl("/pharma"),
            },
          ],
        }}
      />
      {/* Pharmacy Hero Banner & Medicine Search UI */}
      <section className="border-b border-slate-200 bg-sky-50/40 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Genuine Medicines &amp;{" "}
                <span className="text-sky-700">Healthcare Essentials</span>
              </h1>
              <p className="mt-4 text-base text-slate-600">
                Search prescription medicines, OTC remedies, vitamins, Ayurvedic
                products, baby care, and diagnostic devices at Chauhan Pharma.
              </p>

              <PharmaHeroSearch />

              <div className="mt-6 flex flex-wrap gap-5">
                {[
                  { icon: ShieldCheck, text: "Genuine Stock" },
                  { icon: Truck, text: "Local Delivery" },
                  { icon: Clock, text: "Open 8 AM – 10 PM" },
                ].map(({ icon: Icon, text }) => (
                  <span
                    key={text}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Icon className="h-4 w-4 text-emerald-600" />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src="/images/hero-banner.webp"
                alt="Chauhan Pharma Store"
                className="aspect-[16/10] w-full rounded-xl border border-slate-200 object-cover shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Categories */}
      <CategoryBrowser />

      {/* Popular Medicines */}
      <PharmaShelf title="Popular Medicines" tag="popular" bgClass="bg-white" />

      {/* Healthcare Products */}
      <PharmaShelf
        title="Healthcare Products & Devices"
        tag="healthcare"
        bgClass="bg-sky-50/40"
      />

      {/* Featured Products */}
      <PharmaShelf title="Featured Products" tag="featured" bgClass="bg-white" />

      {/* Best Sellers */}
      <PharmaShelf
        title="Best Sellers"
        tag="bestseller"
        bgClass="bg-emerald-50/40"
      />

      {/* Featured Brands */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Featured Pharma Brands
            </h2>
            <Link
              href="/pharma/brands"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:underline"
            >
              All Brands <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {SITE_DATA.brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/pharma/products?brand=${encodeURIComponent(brand.name)}`}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-sky-300 hover:bg-white hover:shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-xs font-bold text-sky-800">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="mt-2 text-xs font-bold text-slate-900">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            What Our Customers Say
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_DATA.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <p className="mt-4 text-xs font-bold text-slate-900">
                  {rev.author}
                </p>
                <p className="text-[11px] text-emerald-700">{rev.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Pharmacy Service Area & Factual Summary */}
      <section className="border-t border-slate-200 bg-slate-50 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Trusted Pharmacy in Kasia, Kushinagar &amp; Near Sapaha
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Located on Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia
              Bazaar area, Kushinagar district (274402),{" "}
              <strong>Chauhan Pharma</strong> (managed by{" "}
              <strong>{GROUP_CONTACT.owner}</strong>) serves families across
              Kasia, Kasia Bazaar, Prem Nagar, Narkatia Buzurg, Sapaha, and
              surrounding Kushinagar areas daily from{" "}
              <strong>{GROUP_CONTACT.pharma.hours}</strong>. We dispense
              genuine prescription medicines, OTC essentials, vitamins,
              Ayurvedic formulations, baby care, and home diagnostic devices.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              कसया, कसया बाजार, परेमनगर, सपहा और कुशीनगर में विश्वसनीय मेडिकल
              स्टोर एवं फार्मेसी सेवा (चौहान फार्मा / चौहान मेडिकल स्टोर)।
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
              <span>Address: {GROUP_CONTACT.address}</span>
              <span>Phone: {GROUP_CONTACT.pharma.phone}</span>
              <Link href="/pharma/contact" className="text-sky-700 hover:underline">
                Store Contact &amp; Hours →
              </Link>
              <Link href="/pharma/faq" className="text-sky-700 hover:underline">
                Pharmacy FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
