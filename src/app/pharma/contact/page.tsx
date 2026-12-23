import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL, buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Chauhan Pharma | Medical Store on Sapaha–Kasia Road, Kushinagar",
  description:
    "Contact Chauhan Pharma at Sapaha–Kasia Road, Prem Nagar (Narkatia Buzurg), Kasia Bazaar area, Kushinagar, UP 274402 for medicine availability, store hours (8 AM – 10 PM), and WhatsApp enquiries.",
  path: "/pharma/contact",
});

export default function PharmaContactPage() {
  return (
    <div className="bg-slate-50 py-8 sm:py-10">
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
          url: canonicalUrl("/pharma/contact"),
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
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Contact Chauhan Pharma
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Reach our pharmacy counter at Sapaha–Kasia Road, Prem Nagar
            (Narkatia Buzurg), Kasia Bazaar area, Kushinagar for medicine
            availability and healthcare inquiries.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <MapPin className="h-5 w-5 text-sky-700" />
              <h2 className="mt-2 text-sm font-semibold text-slate-900">Address</h2>
              <p className="mt-1 text-xs text-slate-600">{GROUP_CONTACT.address}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <Clock className="h-5 w-5 text-sky-700" />
              <h2 className="mt-2 text-sm font-semibold text-slate-900">Store Hours</h2>
              <p className="mt-1 text-xs text-slate-600">
                {GROUP_CONTACT.pharma.hours}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <Phone className="h-5 w-5 text-sky-700" />
              <h2 className="mt-2 text-sm font-semibold text-slate-900">Phone</h2>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {GROUP_CONTACT.pharma.phone}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <Mail className="h-5 w-5 text-sky-700" />
              <h2 className="mt-2 text-sm font-semibold text-slate-900">Email</h2>
              <p className="mt-1 text-xs font-medium text-slate-800">
                {GROUP_CONTACT.pharma.email}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${GROUP_CONTACT.pharma.whatsappNumber}?text=Hello%20Chauhan%20Pharma%2C%20I%20want%20to%20enquire%20about%20medicines.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Chauhan Pharma
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Chauhan Group Contact Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
