"use client";

import { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_DATA } from "@/data";
import { TENT_REVIEWS } from "@/data/tentHouseData";

interface TestimonialEntry {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  division: string;
}

const TESTIMONIALS: TestimonialEntry[] = [
  ...SITE_DATA.reviews.slice(0, 2).map((r) => ({
    ...r,
    division: "Chauhan Pharma",
  })),
  ...TENT_REVIEWS.slice(0, 2).map((r) => ({
    ...r,
    division: "Chauhan Tent House",
  })),
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const visibleItems = [
    TESTIMONIALS[startIndex % total],
    TESTIMONIALS[(startIndex + 1) % total],
    TESTIMONIALS[(startIndex + 2) % total],
  ];

  const handlePrev = () =>
    setStartIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setStartIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Experiences shared by families and clients we serve across
              Paremnagar, Kasia, and Kushinagar.
            </p>
          </div>

          {/* Subtle Carousel Navigation */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean 3-Column Editorial Layout with Subtle Dividers */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-12 grid gap-10 border-t border-slate-200 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-slate-200"
        >
          {visibleItems.map((rev, idx) => (
            <article
              key={`${rev.id}-${idx}`}
              className={`flex flex-col justify-between ${
                idx === 0
                  ? "md:pr-8"
                  : idx === 1
                    ? "md:px-8"
                    : "md:pl-8"
              }`}
            >
              <div>
                {rev.rating > 0 && (
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                )}

                <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <footer className="mt-7 flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    rev.division === "Chauhan Pharma"
                      ? "bg-sky-100 text-sky-900"
                      : "bg-amber-100 text-[#451a03]"
                  }`}
                >
                  {getInitials(rev.author)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {rev.author}
                  </p>
                  <p className="text-xs text-slate-500">
                    {rev.division} • {rev.location}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
