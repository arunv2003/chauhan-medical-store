import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_DATA } from "@/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Healthcare & Pharma Brands",
  description:
    "Browse trusted pharmaceutical and wellness brands stocked at Chauhan Pharma in Paremnagar, Kasia, Kushinagar.",
  path: "/brands",
});

export default function BrandsPage() {
  return (
    <div className="bg-slate-50 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare &amp; Pharma Brands
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Products from established pharmaceutical and wellness companies
            stocked at Chauhan Pharma.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-50 text-base font-bold text-sky-700">
                  {brand.name.slice(0, 2).toUpperCase()}
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-sky-700">
                  {brand.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  {brand.specialty}
                </p>
                <p className="mt-2 text-xs text-slate-500">{brand.tagline}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-sky-700">
                <span>{brand.productCount}+ products</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
