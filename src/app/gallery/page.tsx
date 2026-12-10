"use client";

import { useState } from "react";
import { UNIFIED_GALLERY } from "@/data/tentHouseData";

const FILTERS = ["All", "Chauhan Pharma", "Chauhan Tent House"] as const;

export default function GroupGalleryPage() {
  const [filter, setFilter] = useState<string>("All");

  const photos =
    filter === "All"
      ? UNIFIED_GALLERY
      : UNIFIED_GALLERY.filter((p) => p.division === filter);

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Pharma &amp; Tent House Photo Gallery
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Explore our pharmacy store setup and grand wedding &amp; event
            decorations.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                filter === f
                  ? "bg-slate-900 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-4">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    photo.division === "Chauhan Pharma"
                      ? "text-sky-700"
                      : "text-[#7f1d1d]"
                  }`}
                >
                  {photo.division} • {photo.category}
                </span>
                <h2 className="mt-1 text-sm font-bold text-slate-900">
                  {photo.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
