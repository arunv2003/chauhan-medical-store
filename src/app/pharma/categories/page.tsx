import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data";
import JsonLd from "@/components/shared/JsonLd";
import { buildMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "22 Healthcare, Medicine & Supplement Categories | Chauhan Pharma Kasia",
  description:
    "Browse 22 genuine healthcare categories at Chauhan Pharma in Paremnagar, Kasia, Kushinagar: Prescription Medicines, OTC, Pain Relief, Cold & Cough, Vitamins, Protein & Nutrition, First Aid, Surgical Products, and Medical Devices.",
  path: "/pharma/categories",
  keywords: [
    "Chauhan Pharma Kasia",
    "Pharmacy in Kasia Kushinagar",
    "Medicine Store in Kasia",
    "Vitamins Supplements Kushinagar",
    "Protein Powder Kasia",
    "First Aid Surgical Products Kushinagar",
  ],
});

export default function PharmaCategoriesPage() {
  return (
    <div className="bg-slate-50 py-8 sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: "Chauhan Pharma", item: canonicalUrl("/pharma") },
            { "@type": "ListItem", position: 3, name: "Categories", item: canonicalUrl("/pharma/categories") },
          ],
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare &amp; Medicine Categories
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Browse all {CATEGORIES.length} categories available at Chauhan Pharma.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/pharma/products?category=${cat.id}`}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-md"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                decoding="async"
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
