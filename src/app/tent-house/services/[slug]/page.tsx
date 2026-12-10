import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Calendar, MessageCircle } from "lucide-react";
import {
  TENT_SERVICES,
  TENT_SUB_SERVICES,
  GROUP_CONTACT,
} from "@/data/tentHouseData";

export function generateStaticParams() {
  return TENT_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function TentServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = TENT_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const subItems = TENT_SUB_SERVICES[service.category];

  return (
    <div className="bg-[#fffbeb] py-10 text-[#451a03] sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/tent-house/services"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7f1d1d] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Tent House Services
        </Link>

        <div className="mt-5 grid gap-8 rounded-3xl border border-amber-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={service.image}
              alt={service.name}
              className="aspect-[16/11] w-full rounded-2xl object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-[#7f1d1d] px-3 py-1 text-xs font-bold text-amber-200">
              {service.category}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#451a03] sm:text-3xl">
              {service.name}
            </h1>
            <p className="mt-1 text-xs font-bold text-amber-700">
              Capacity / Scope: {service.capacityOrSpec}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {service.fullDesc}
            </p>

            <h2 className="mt-6 text-xs font-extrabold uppercase tracking-wider text-[#7f1d1d]">
              Available Items &amp; Arrangements
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {subItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#451a03]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tent-house/booking"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
              >
                <Calendar className="h-4 w-4" />
                Book This Service
              </Link>
              <a
                href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=Hello%20Chauhan%20Tent%20House%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(service.name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
