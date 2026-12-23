import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Headphones,
  ThumbsUp,
  Check,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { GROUP_CONTACT, TENT_SERVICES } from "@/data/tentHouseData";
import { PRODUCTS } from "@/data";
import ProductCard from "@/components/ProductCard";
import GallerySection from "@/components/shared/GallerySection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import JsonLd from "@/components/shared/JsonLd";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";
import { SITE_URL, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Chauhan Pharma & Chauhan Tent House | Paremnagar, Sapaha, Kasia, Kushinagar",
  description:
    "Chauhan Business Group (Dipendra Chauhan) in Paremnagar, Kasia, near Sapaha, Kushinagar — visit Chauhan Pharma for genuine medicines & healthcare essentials, and Chauhan Tent House for wedding tents, mandap decor & events.",
  path: "/",
  image: "/images/chauhan-group-main-banner.webp",
});

export default function ChauhanBusinessGroupHomePage() {
  const featuredPharma = PRODUCTS.slice(0, 4);
  const featuredTent = TENT_SERVICES.slice(0, 3);
  return (
    <main className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/#localbusiness`,
          name: "Chauhan Business Group",
          hasMap: "https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh",
          description:
            "Chauhan Pharma (medical store & pharmacy) and Chauhan Tent House (wedding tents, mandap decoration & catering) led by Dipendra Chauhan in Paremnagar, Kasia, near Sapaha, Kushinagar.",
          founder: {
            "@type": "Person",
            name: GROUP_CONTACT.owner,
            alternateName: "Dipendar Chauhan",
            image: `${SITE_URL}${GROUP_CONTACT.ownerImage}`,
            sameAs: [GROUP_CONTACT.instagramUrl],
          },
          sameAs: [GROUP_CONTACT.instagramUrl],
          areaServed: ["Kasia", "Paremnagar", "Sapaha", "Kushinagar"],
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/images/chauhan-group-main-banner.webp`,
          telephone: GROUP_CONTACT.phone,
          email: GROUP_CONTACT.email,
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
            telephone: GROUP_CONTACT.phone,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
        }}
      />
      {/* 1. Responsive Hero Banner (Single viewport-matched download via <picture>) */}
      <section className="relative w-full overflow-hidden border-b border-slate-200 bg-white">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/chauhan-group-main-banner.webp"
          />
          <img
            src="/images/chauhan-group-mobile-banner.webp"
            alt="Chauhan Pharma and Chauhan Tent House"
            width={1440}
            height={600}
            fetchPriority="high"
            decoding="sync"
            className="block h-auto w-full object-cover"
          />
        </picture>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between gap-2 px-3 sm:bottom-5 sm:px-6 lg:bottom-7 lg:px-10">
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href="/pharma/products"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-sky-800 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pharma"
              className="hidden items-center rounded-lg border border-slate-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white md:inline-flex"
            >
              Chauhan Pharma
            </Link>
          </div>

          <div className="pointer-events-auto flex items-center justify-end gap-2">
            <Link
              href="/tent-house/services"
              className="hidden items-center rounded-lg border border-amber-300 bg-white/95 px-4 py-2.5 text-sm font-semibold text-[#451a03] shadow-sm transition hover:bg-white md:inline-flex"
            >
              Explore Services
            </Link>
            <a
              href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=${encodeURIComponent("Hello Chauhan Tent House, I would like to book an event / enquire about tent services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7f1d1d] px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#5f1313] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Trust & Highlights Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-slate-200">
            {[
              { icon: ShieldCheck, label: "Quality Assurance" },
              { icon: Award, label: "Trusted Partner" },
              { icon: Users, label: "Experienced Team" },
              { icon: Headphones, label: "24/7 Support" },
              { icon: ThumbsUp, label: "Customer Satisfaction" },
            ].map(({ icon: Icon, label }, idx) => (
              <div
                key={label}
                className={`flex items-center justify-center gap-2.5 px-2 ${idx === 4 ? "col-span-2 sm:col-span-1" : ""
                  }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-slate-800 sm:h-5 sm:w-5" />
                <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Us (Asymmetric Editorial Layout) */}
      <section id="about" className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                About Chauhan Business Group
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Serving Paremnagar, Kasia, and Kushinagar under one trusted
                local name, Chauhan Business Group brings together two dedicated
                divisions: genuine pharmacy care and complete wedding &amp;
                event infrastructure.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 text-xs text-slate-700">
                <div>
                  <p className="font-bold text-sky-900">Chauhan Pharma</p>
                  <p className="mt-0.5 text-slate-600">
                    Open 8:00 AM – 10:00 PM daily
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#7f1d1d]">Chauhan Tent House</p>
                  <p className="mt-0.5 text-slate-600">
                    24/7 Wedding &amp; Event Support
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/pharma/about"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
                >
                  About Chauhan Pharma <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/tent-house/about"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#7f1d1d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5f1313]"
                >
                  About Tent House <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <ImageWithSkeleton
                  src="/images/cat-wellness.webp"
                  alt="Chauhan Pharma products"
                  wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="p-4">
                  <h2 className="text-base font-bold text-sky-900">
                    Chauhan Pharma
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-emerald-700">
                    Your Health, Our Priority
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Prescription medicines, OTC remedies, Ayurvedic formulations,
                    and home diagnostic devices with proper batch and cold-chain
                    storage.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-amber-200 bg-[#fdfbf7]">
                <ImageWithSkeleton
                  src="/images/tent-stage-mandap.webp"
                  alt="Chauhan Tent House wedding stage"
                  wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                  skeletonClassName="bg-amber-100/80"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="p-4">
                  <h2 className="text-base font-bold text-[#7f1d1d]">
                    Chauhan Tent House
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-amber-700">
                    Make Your Event Special
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Waterproof German hanger tents, wedding mandaps, stage
                    decoration, catering setups, DJ sound systems, and silent
                    generator backup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Businesses & Services (With Live Catalog Previews) */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Our Businesses &amp; Services
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore our pharmaceutical catalog or plan your upcoming
                wedding and event setup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/pharma"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
              >
                Visit Chauhan Pharma <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/tent-house"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#7f1d1d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5f1313]"
              >
                Visit Chauhan Tent House <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Division Overview Strip */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {/* Pharma Services */}
            <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-sky-50/30 p-5">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                  <h3 className="text-lg font-bold text-sky-900">
                    Chauhan Pharma
                  </h3>
                  <span className="text-xs font-semibold text-emerald-700">
                    Healthcare Division
                  </span>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2.5">
                  {[
                    "Pharmaceutical Products",
                    "Healthcare Products",
                    "Medicines",
                    "Wellness Products",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/pharma/products"
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
              >
                Browse All Pharma Products <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>

            {/* Tent House Services */}
            <article className="flex flex-col justify-between rounded-xl border border-amber-200 bg-[#fdfbf7] p-5">
              <div>
                <div className="flex items-center justify-between border-b border-amber-200/70 pb-3">
                  <h3 className="text-lg font-bold text-[#7f1d1d]">
                    Chauhan Tent House
                  </h3>
                  <span className="text-xs font-semibold text-amber-800">
                    Events &amp; Weddings
                  </span>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    "Wedding Events",
                    "Birthday Parties",
                    "Corporate Events",
                    "Stage Decoration",
                    "Tent Rental",
                    "Catering",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#451a03] sm:text-sm"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#7f1d1d]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/tent-house/services"
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#7f1d1d] hover:underline"
              >
                Explore All Tent Services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          </div>

          {/* Featured Pharma Products Preview */}
          <div className="mt-8">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                Featured Pharma Products
              </h3>
              <Link
                href="/pharma/products"
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline sm:text-sm"
              >
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredPharma.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Featured Tent House Services Preview */}
          <div className="mt-8 border-t border-slate-200 pt-8">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-lg font-bold text-[#451a03] sm:text-xl">
                Featured Tent &amp; Wedding Setups
              </h3>
              <Link
                href="/tent-house/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#7f1d1d] hover:underline sm:text-sm"
              >
                All Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {featuredTent.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/tent-house/services/${srv.slug}`}
                  className="group overflow-hidden rounded-xl border border-amber-200 bg-[#fdfbf7] transition hover:border-amber-400 hover:shadow-md"
                >
                  <ImageWithSkeleton
                    src={srv.image}
                    alt={srv.name}
                    wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                    skeletonClassName="bg-amber-100/80"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#7f1d1d]">
                      {srv.category}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-[#451a03] group-hover:text-[#7f1d1d]">
                      {srv.name}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {srv.shortDesc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gallery */}
      <GallerySection maxItems={8} showViewAll />

      {/* 6. Testimonials */}
      <TestimonialsSection />

      {/* 7. Unified Contact Section */}
      <section className="bg-slate-900 py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Contact Chauhan Business Group
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Get in touch for medicine inquiries or event booking
                availability in Kushinagar.
              </p>

              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Managed by: {GROUP_CONTACT.owner} (Dipendar Chauhan)
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{GROUP_CONTACT.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>{GROUP_CONTACT.email}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{GROUP_CONTACT.address}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700"
                >
                  <Navigation className="h-4 w-4 text-sky-400" />
                  Google Maps
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
                <h3 className="text-base font-bold text-white">
                  Pharma Enquiry
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Check medicine availability, healthcare devices, or pharmacy
                  store hours.
                </p>
                <Link
                  href="/pharma/contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700"
                >
                  Pharma Enquiry <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-[#451a03] p-6">
                <h3 className="text-base font-bold text-amber-100">
                  Tent House Booking Enquiry
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-amber-100/80">
                  Reserve event dates for weddings, German hangers, mandaps, or
                  catering.
                </p>
                <Link
                  href="/tent-house/booking"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-bold text-[#451a03] transition hover:bg-amber-400"
                >
                  Book Tent House <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
