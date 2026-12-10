import Link from "next/link";
import { CheckCircle2, Calendar, ArrowLeft, MessageCircle } from "lucide-react";
import {
  TENT_SUB_SERVICES,
  GROUP_CONTACT,
} from "@/data/tentHouseData";
import type { TentServiceCategory } from "@/types";

export default function TentShowcasePage({
  title,
  subtitle,
  description,
  image,
  category,
}: {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: TentServiceCategory;
}) {
  const items = TENT_SUB_SERVICES[category];

  return (
    <div className="bg-[#fffbeb] py-10 text-[#451a03] sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/tent-house"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7f1d1d] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Chauhan Tent House
        </Link>

        <div className="mt-5 grid items-center gap-8 rounded-3xl border border-amber-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-[#7f1d1d] px-3 py-1 text-xs font-bold text-amber-200">
              {subtitle}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#451a03]">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {description}
            </p>

            <h2 className="mt-6 text-xs font-extrabold uppercase tracking-wider text-[#7f1d1d]">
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
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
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
              className="aspect-[16/11] w-full rounded-2xl object-cover shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
