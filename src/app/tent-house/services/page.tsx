"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Calendar } from "lucide-react";
import {
  TENT_SERVICES,
  TENT_SERVICE_CATEGORIES,
  TENT_SUB_SERVICES,
} from "@/data/tentHouseData";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";

export default function TentServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredServices =
    selectedCategory === "All"
      ? TENT_SERVICES
      : TENT_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-[#fffbeb] py-8 text-[#451a03] sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tent, Wedding &amp; Event Services
          </h1>
          <p className="mt-2 text-sm text-slate-700">
            Filter by service category to view wedding tents, German hangers,
            mandap decor, catering setups, and sound &amp; lighting.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-7 flex flex-wrap gap-2">
          {["All", ...TENT_SERVICE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-[#7f1d1d] text-amber-100"
                  : "border border-amber-300 bg-white text-[#451a03] hover:bg-amber-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filtered Service Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((srv) => (
            <article
              key={srv.id}
              className="flex flex-col overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm"
            >
              <ImageWithSkeleton
                src={srv.image}
                alt={srv.name}
                wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                skeletonClassName="bg-amber-100/80"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold text-[#7f1d1d]">
                  {srv.category}
                </span>
                <h2 className="mt-1 text-lg font-bold text-[#451a03]">
                  {srv.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {srv.fullDesc}
                </p>

                <div className="mt-4 border-t border-amber-100 pt-4">
                  <p className="text-[11px] font-bold uppercase text-amber-800">
                    Included Offerings:
                  </p>
                  <ul className="mt-2 grid grid-cols-2 gap-1.5">
                    {TENT_SUB_SERVICES[srv.category].map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-1 text-xs font-semibold text-[#451a03]"
                      >
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-amber-600" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-2">
                  <Link
                    href={`/tent-house/services/${srv.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#7f1d1d] px-4 py-2.5 text-xs font-bold text-amber-100 hover:bg-[#5f1313]"
                  >
                    Service Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/tent-house/booking"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-extrabold text-[#451a03] hover:bg-amber-400"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
