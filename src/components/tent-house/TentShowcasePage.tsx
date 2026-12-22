import Link from "next/link";
import { CheckCircle2, Calendar, ArrowLeft, MessageCircle } from "lucide-react";
import {
  TENT_SUB_SERVICES,
  GROUP_CONTACT,
} from "@/data/tentHouseData";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_URL, canonicalUrl } from "@/lib/seo";
import type { TentServiceCategory } from "@/types";

export default function TentShowcasePage({
  title,
  subtitle,
  description,
  image,
  category,
  path,
}: {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: TentServiceCategory;
  path: string;
}) {
  const items = TENT_SUB_SERVICES[category];

  return (
    <div className="bg-[#fffbeb] py-6 text-[#451a03] sm:py-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          serviceType: category,
          image: `${SITE_URL}${image}`,
          provider: {
            "@type": "LocalBusiness",
            name: "Chauhan Tent House",
            telephone: GROUP_CONTACT.tentHouse.phone,
            areaServed: ["Kasia", "Sapaha", "Paremnagar", "Kushinagar"],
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
              item: canonicalUrl("/tent-house"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: title,
              item: canonicalUrl(path),
            },
          ],
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/tent-house"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7f1d1d] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Chauhan Tent House
        </Link>

        <div className="mt-4 grid items-center gap-6 rounded-xl border border-amber-200 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#7f1d1d]">
              {subtitle}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-[#451a03]">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {description}
            </p>

            <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#7f1d1d]">
              What We Provide
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#451a03]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tent-house/booking"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-[#451a03] hover:bg-amber-400"
              >
                <Calendar className="h-4 w-4" />
                Book Enquiry
              </Link>
              <a
                href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=Hello%20Chauhan%20Tent%20House%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={image}
              alt={title}
              className="aspect-[16/11] w-full rounded-xl object-cover shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
