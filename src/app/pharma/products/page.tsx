import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsClient from "@/components/ProductsClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "All Medicines & Healthcare Products - Chauhan Pharma",
  description:
    "Search and filter 80+ genuine medicines, vitamins, Ayurvedic formulations, baby care, and health devices at Chauhan Pharma, Kushinagar.",
  path: "/pharma/products",
});

export default function PharmaProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-lg border border-slate-200 bg-slate-100"
              />
            ))}
          </div>
        </div>
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
