"use client";

import Link from "next/link";
import { Heart, Trash2, ArrowRight, MapPin } from "lucide-react";
import { PRODUCTS } from "@/data";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Saved Medicines &amp; Products ({savedProducts.length})
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Shortlist items here to check when visiting Chauhan Medical Store in
          Paremnagar, Kasia.
        </p>

        {savedProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <Heart className="mx-auto h-14 w-14 text-slate-300" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No saved items yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Tap the heart icon on any medicine or healthcare product to save it
              here for quick reference.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
            >
              Explore Medicines <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <Link href={`/products/${product.slug}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold text-sky-700">
                    {product.brand}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-1 line-clamp-2 text-sm font-bold text-slate-900 hover:text-sky-700"
                  >
                    {product.name}
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-slate-900">
                      ₹{product.price}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      ₹{product.mrp}
                    </span>
                  </div>

                  <div className="mt-auto flex gap-2 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Remove from saved"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
