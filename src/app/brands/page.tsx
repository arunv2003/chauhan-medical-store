import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_DATA } from "@/data";

export default function BrandsPage() {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
            Authorized Stock
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Trusted Healthcare &amp; Pharma Brands
          </h1>
          <p className="mt-2 text-base text-slate-600">
            We stock genuine products from India&apos;s leading pharmaceutical and
            wellness companies.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-lg font-extrabold text-sky-700">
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
