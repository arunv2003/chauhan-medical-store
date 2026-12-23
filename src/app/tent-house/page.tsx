import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Chauhan Tent House | Tent House in Kasia, Sapaha & Kushinagar",
  description:
    "Chauhan Tent House in Paremnagar, Kasia, Kushinagar near Sapaha offers wedding tent setup, German hangers, royal stage & mandap decoration, event lighting, buffet catering, DJ sound, and generator backup.",
  path: "/tent-house",
  image: "/images/tent-hero-banner.webp",
  keywords: [
    "Chauhan Tent House",
    "Chauhan Tent House Kasia",
    "Chauhan Tent House Sapaha",
    "Chauhan Tent House Paremnagar",
    "Chauhan Tent House Paremnagar Sapaha",
    "Tent House in Kasia",
    "Tent House near Sapaha",
    "Tent House in Kushinagar",
    "Wedding Tent House Kasia",
    "Marriage Decoration Kushinagar",
    "Event Decoration near Kasia",
    "Dipendra Chauhan",
    "Dipendar Chauhan",
  ],
});
import {
  ArrowRight,
  Tent,
  CheckCircle2,
  Star,
  Calendar,
  MapPin,
  Users,
  MessageCircle,
  Award,
  Clock,
  ShieldCheck,
} from "lucide-react";
import {
  TENT_SERVICES,
  TENT_FEATURED_EVENTS,
  TENT_REVIEWS,
  TENT_SUB_SERVICES,
  TENT_SERVICE_CATEGORIES,
  GROUP_CONTACT,
  UNIFIED_GALLERY,
} from "@/data/tentHouseData";

export default function TentHouseHomePage() {
  const tentPhotos = UNIFIED_GALLERY.filter(
    (g) => g.division === "Chauhan Tent House"
  );

  return (
    <main className="bg-[#fffbeb] text-[#451a03]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/tent-house/#tenthouse`,
          name: "Chauhan Tent House",
          hasMap: "https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh",
          founder: {
            "@type": "Person",
            name: GROUP_CONTACT.owner,
            alternateName: "Dipendar Chauhan",
            image: `${SITE_URL}${GROUP_CONTACT.ownerImage}`,
            sameAs: [GROUP_CONTACT.instagramUrl],
          },
          sameAs: [GROUP_CONTACT.instagramUrl],
          description:
            "Wedding tent setup, German hanger waterproof tents, stage and mandap decoration, lighting, DJ sound, and catering arrangements in Paremnagar, Kasia, and Sapaha, Kushinagar.",
          url: canonicalUrl("/tent-house"),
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
          geo: {
            "@type": "GeoCoordinates",
            latitude: 26.7515435,
            longitude: 83.9268235,
          },
          areaServed: ["Kasia", "Kasia Bazar", "Sapaha", "Paremnagar", "Kushinagar"],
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
            opens: "09:00",
            closes: "21:00",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: GROUP_CONTACT.tentHouse.phone,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Tent House & Event Decoration Services",
            itemListElement: TENT_SERVICES.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.name,
                url: canonicalUrl(`/tent-house/services/${service.slug}`),
              },
            })),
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
              name: "Chauhan Tent House",
          founder: {
            "@type": "Person",
            name: GROUP_CONTACT.owner,
            alternateName: "Dipendar Chauhan",
            image: `${SITE_URL}${GROUP_CONTACT.ownerImage}`,
            sameAs: [GROUP_CONTACT.instagramUrl],
          },
          sameAs: [GROUP_CONTACT.instagramUrl],
              item: canonicalUrl("/tent-house"),
            },
          ],
        }}
      />
      {/* Full-Width Wedding / Event Hero Banner */}
      <section className="relative overflow-hidden bg-[#451a03] text-amber-50">
        <img
          src="/images/tent-hero-banner.webp"
          alt="Chauhan Tent House Royal Wedding Setup"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#451a03]/95 via-[#7f1d1d]/80 to-[#451a03]/70" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Make Every Celebration{" "}
              <span className="text-amber-400">Memorable</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-amber-100/90 sm:text-lg">
              Wedding tents, German hangers, floral mandaps, catering counters,
              DJ sound systems, and generator backup across Paremnagar, Kasia,
              and Kushinagar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tent-house/services"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-[#451a03] shadow-sm transition hover:bg-amber-400"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tent-house/booking"
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300/50 bg-[#7f1d1d]/80 px-6 py-3 text-sm font-semibold text-amber-100 transition hover:bg-[#7f1d1d]"
              >
                <Calendar className="h-4 w-4 text-amber-300" />
                Book Event Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Decoration & Tent Services */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#451a03] sm:text-3xl">
              Popular Tent &amp; Decoration Services
            </h2>
            <Link
              href="/tent-house/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7f1d1d] hover:underline"
            >
              View All 5 Service Categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TENT_SERVICES.map((srv) => (
              <Link
                key={srv.id}
                href={`/tent-house/services/${srv.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-amber-200/80 bg-white transition hover:border-amber-400 hover:shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#7f1d1d] px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                    {srv.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold text-[#451a03] group-hover:text-[#7f1d1d]">
                    {srv.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {srv.shortDesc}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-amber-100 pt-3">
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#451a03]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-600" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Full Service Directory Summary */}
      <section className="bg-[#7f1d1d] py-10 text-amber-50 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-amber-200 sm:text-3xl">
            Everything Under Chauhan Tent House
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TENT_SERVICE_CATEGORIES.map((cat) => (
              <div
                key={cat}
                className="rounded-lg border border-amber-400/25 bg-[#451a03]/60 p-4 sm:p-5"
              >
                <h3 className="text-sm font-extrabold text-amber-300">{cat}</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-amber-100/90">
                  {TENT_SUB_SERVICES[cat].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Setup Showcase & Featured Events */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            
            <h2 className="mt-1 text-2xl font-extrabold text-[#451a03] sm:text-3xl">
              Featured Events &amp; Wedding Showcase
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TENT_FEATURED_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="overflow-hidden rounded-lg border border-amber-200/80 bg-[#fdfbf7]"
              >
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <span className="text-xs font-bold text-[#7f1d1d]">
                    {ev.eventType}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold text-[#451a03]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {ev.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-amber-200/70 pt-3 text-xs font-bold text-[#451a03]">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#7f1d1d]" />
                      {ev.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-amber-700" />
                      {ev.guests}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Chauhan Tent House */}
      <section className="bg-[#fffbeb] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-[#451a03] sm:text-3xl">
            Why Choose Chauhan Tent House?
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Waterproof German Hangers",
                desc: "All-weather sturdy structures for worry-free celebrations.",
              },
              {
                icon: Tent,
                title: "Maroon & Gold Decor",
                desc: "Custom stage, mandap, Haldi & Mehndi floral themes.",
              },
              {
                icon: Clock,
                title: "On-Time Setup",
                desc: "Complete venue readiness well before your guests arrive.",
              },
              {
                icon: Award,
                title: "Complete Package",
                desc: "Tents, catering counters, DJ sound, LED wall & silent DG.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-lg border border-amber-200/80 bg-white p-5"
              >
                <Icon className="h-7 w-7 text-[#7f1d1d]" />
                <h3 className="mt-3 text-base font-bold text-[#451a03]">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Preview */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-[#451a03] sm:text-3xl">
              Tent House Photo Gallery
            </h2>
            <Link
              href="/tent-house/gallery"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#7f1d1d] hover:underline"
            >
              Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tentPhotos.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-lg border border-amber-200/80 bg-[#fdfbf7]"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="p-3 text-xs font-bold text-[#451a03]">
                  {photo.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-[#fffbeb] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-[#451a03] sm:text-3xl">
            Client Testimonials
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TENT_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="rounded-lg border border-amber-200/80 bg-white p-5"
              >
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <p className="mt-4 text-sm font-bold text-[#451a03]">
                  {rev.author}
                </p>
                <p className="text-xs font-medium text-[#7f1d1d]">
                  {rev.location} • {rev.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Service Area Summary */}
      <section className="border-t border-amber-200/80 bg-[#fdfbf7] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#451a03] sm:text-2xl">
              Tent House &amp; Marriage Decoration Across Kasia, Sapaha &amp; Kushinagar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <strong>Chauhan Tent House</strong> (managed by{" "}
              <strong>{GROUP_CONTACT.owner}</strong>) provides complete wedding
              tent setup, waterproof German hangers, floral mandap and stage
              decoration, decorative lighting, DJ sound, and buffet dining
              arrangements across Paremnagar, Kasia, Sapaha, and nearby areas of
              District Kushinagar, Uttar Pradesh.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#7f1d1d]">
              <span>Office: {GROUP_CONTACT.address}</span>
              <span>Booking Hours: {GROUP_CONTACT.tentHouse.hours}</span>
              <Link href="/tent-house/wedding-decoration" className="hover:underline">
                Wedding &amp; Stage Decor →
              </Link>
              <Link href="/tent-house/tents-equipment" className="hover:underline">
                Tents &amp; Equipment →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Enquiry CTA */}
      <section className="bg-gradient-to-r from-[#451a03] via-[#7f1d1d] to-[#451a03] py-14 text-amber-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-amber-300 sm:text-3xl">
              Planning a Wedding or Event in Kushinagar?
            </h2>
            <p className="mt-2 text-sm text-amber-100">
              Reserve your event dates early with Chauhan Tent House.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tent-house/booking"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
            >
              <Calendar className="h-4 w-4" />
              Send Booking Enquiry
            </Link>
            <a
              href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=Hello%20Chauhan%20Tent%20House%2C%20I%20would%20like%20to%20enquire%20for%20an%20event.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
