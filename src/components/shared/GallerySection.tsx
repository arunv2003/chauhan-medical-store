"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ZoomIn, ArrowRight } from "lucide-react";
import { UNIFIED_GALLERY } from "@/data/tentHouseData";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";

const FILTERS = ["All", "Pharma", "Tent House"] as const;

export default function GallerySection({
  title = "Chauhan Business Group Gallery",
  subtitle = "Explore our pharmacy operations and grand wedding & event setups.",
  maxItems,
  showViewAll = false,
}: {
  title?: string;
  subtitle?: string;
  maxItems?: number;
  showViewAll?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? UNIFIED_GALLERY
      : filter === "Pharma"
        ? UNIFIED_GALLERY.filter((p) => p.division === "Chauhan Pharma")
        : UNIFIED_GALLERY.filter((p) => p.division === "Chauhan Tent House");

  const photos = maxItems ? filtered.slice(0, maxItems) : filtered;

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section id="gallery" className="bg-slate-50 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setLightboxIdx(null);
                }}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  filter === f
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithSkeleton
                  src={photo.image}
                  alt={`${photo.title} - ${photo.division}, Kasia, Kushinagar`}
                  width={400}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/0 transition group-hover:bg-slate-900/35">
                  <ZoomIn className="h-7 w-7 text-white opacity-0 transition group-hover:opacity-100" />
                </div>
              </div>
              <div className="p-3.5">
                <p
                  className={`text-xs font-semibold ${
                    photo.division === "Chauhan Pharma"
                      ? "text-sky-700"
                      : "text-[#7f1d1d]"
                  }`}
                >
                  {photo.division} • {photo.category}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {showViewAll && filtered.length > photos.length && (
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              View Full Gallery ({filtered.length} Photos)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close Lightbox"
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/80 p-2 text-white hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="max-h-[75vh] w-full object-contain bg-slate-950"
            />

            <div className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">
                  {activePhoto.division} • {activePhoto.category}
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {activePhoto.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + photos.length) % photos.length
                    )
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % photos.length)
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
