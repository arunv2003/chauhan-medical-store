"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Star,
  Heart,
  MessageCircle,
  ShieldCheck,
  Building2,
  Thermometer,
  Pill,
  FileText,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import type { Product } from "@/types";
import { PRODUCTS } from "@/data";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useStore();
  const [activeImage, setActiveImage] = useState(0);

  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId
  ).slice(0, 4);

  const fallbackRelated =
    related.length > 0
      ? related
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-slate-50 py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
        >
          <Link href="/" className="hover:text-sky-700 hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/pharma" className="hover:text-sky-700 hover:underline">
            Chauhan Pharma
          </Link>
          <span>/</span>
          <Link
            href={`/pharma/products?category=${product.categoryId}`}
            className="hover:text-sky-700 hover:underline"
          >
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">{product.name}</span>
        </nav>

        <Link
          href="/pharma/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Pharma Products
        </Link>

        <div className="mt-4 grid gap-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
              <ImageWithSkeleton
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                width={600}
                height={600}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-3 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === idx
                      ? "border-sky-600"
                      : "border-slate-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-contain p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/pharma/products?category=${product.categoryId}`}
                className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800"
              >
                {product.categoryName}
              </Link>
              {product.isPrescriptionRequired && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  <FileText className="h-3.5 w-3.5" />
                  Prescription Required
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                In Stock ({product.stock} available)
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm font-semibold text-sky-700">
              Brand: {product.brand} • {product.packSize}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500">
                ({product.reviewCount} ratings)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${GROUP_CONTACT.pharma.whatsappNumber}?text=${encodeURIComponent(`Hello Chauhan Pharma, I would like to enquire about ${product.name} (${product.packSize}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:flex-none"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition ${
                  wishlisted
                    ? "border-rose-200 bg-rose-50 text-rose-600"
                    : "border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:text-rose-600"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                {wishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Pill className="h-3.5 w-3.5 text-sky-600" /> Composition
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  {product.composition}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Usage
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  {product.usage}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Building2 className="h-3.5 w-3.5 text-sky-600" /> Manufacturer
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  {product.manufacturer}
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Thermometer className="h-3.5 w-3.5 text-emerald-600" /> Storage
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  {product.storage}
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Related Products
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fallbackRelated.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
