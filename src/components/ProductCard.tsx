"use client";

import Link from "next/link";
import { Heart, Star, FileText, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";

export default function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useStore();

  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-sm">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-white p-2.5">
        <Link
          href={`/pharma/products/${product.slug}`}
          className="block h-full w-full"
        >
          <ImageWithSkeleton
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={300}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {product.isPrescriptionRequired && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-slate-800/90 px-2 py-0.5 text-[10px] font-semibold text-white">
            <FileText className="h-3 w-3" />
            Rx Required
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border transition ${
            wishlisted
              ? "border-rose-600 bg-rose-600 text-white"
              : "border-slate-200 bg-white text-slate-500 hover:text-rose-600"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-sky-800">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/pharma/products/${product.slug}`}
          className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition hover:text-sky-700"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-slate-500">{product.packSize}</p>

        <div className="mt-auto pt-3">
          <Link
            href={`/pharma/products/${product.slug}`}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
