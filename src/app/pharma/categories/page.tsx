import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data";

export default function PharmaCategoriesPage() {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
            Chauhan Pharma
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            All Healthcare &amp; Medicine Categories
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Browse all {CATEGORIES.length} categories available at Chauhan Pharma.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/pharma/products?category=${cat.id}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  {cat.group}
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {cat.name}
                </h2>
                <p className="mt-1 text-xs text-slate-600">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                  Browse Products <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
