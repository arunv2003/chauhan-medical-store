"use client";

import Link from "next/link";
import { Heart, Star, FileText, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/context/StoreContext";

export default function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-50/40">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
          {product.discountPercent}% OFF
        </span>

        {/* Rx Badge */}
        {product.isPrescriptionRequired && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-sky-700/95 px-2.5 py-0.5 text-[10px] font-bold text-white">
            <FileText className="h-3 w-3" />
            Rx Required
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from saved" : "Save product"}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition ${
            wishlisted
              ? "bg-rose-600 text-white"
              : "bg-white/95 text-slate-600 hover:bg-rose-50 hover:text-rose-600"
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-sky-700">{product.brand}</span>
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 font-bold text-amber-700">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 text-sm font-bold text-slate-900 transition hover:text-sky-700"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-slate-500">{product.packSize}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-slate-900">
                ₹{product.price}
              </span>
              <span className="text-xs text-slate-400 line-through">
                MRP ₹{product.mrp}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" /> In Store
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-700"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
