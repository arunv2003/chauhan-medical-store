import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import JsonLd from "@/components/shared/JsonLd";
import { buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Chauhan Tent House",
  description:
    "Contact Chauhan Tent House in Paremnagar, Kasia, Kushinagar for wedding date availability, German hanger quotes, and 24/7 event support.",
  path: "/tent-house/contact",
  image: "/images/tent-hero-banner.webp",
});

export default function TentContactPage() {
  return (
    <div className="bg-[#fffbeb] py-8 text-[#451a03] sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Chauhan Tent House",
          url: canonicalUrl("/tent-house/contact"),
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
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Contact Chauhan Tent House
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Visit our Paremnagar, Kasia office or message us on WhatsApp to
            check wedding date availability.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-amber-200/80 bg-[#fdfbf7] p-4 sm:p-5">
              <MapPin className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-semibold">Office Address</h2>
              <p className="mt-1 text-xs text-slate-700">{GROUP_CONTACT.address}</p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-[#fdfbf7] p-4 sm:p-5">
              <Clock className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-semibold">Booking Hours</h2>
              <p className="mt-1 text-xs text-slate-700">
                {GROUP_CONTACT.tentHouse.hours}
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-[#fdfbf7] p-4 sm:p-5">
              <Phone className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-semibold">Phone</h2>
              <p className="mt-1 text-sm font-semibold">
                {GROUP_CONTACT.tentHouse.phone}
              </p>
            </div>
            <div className="rounded-lg border border-amber-200/80 bg-[#fdfbf7] p-4 sm:p-5">
              <Mail className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-semibold">Email</h2>
              <p className="mt-1 text-xs font-medium">
                {GROUP_CONTACT.tentHouse.email}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tent-house/booking"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
            >
              <Calendar className="h-4 w-4" />
              Booking Enquiry Form
            </Link>
            <a
              href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Tent House
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
