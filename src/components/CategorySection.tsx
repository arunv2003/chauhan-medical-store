"use client";

import { useState } from "react";
import { Search, CheckCircle2, ArrowUpRight } from "lucide-react";
import { CATEGORIES, CategoryItem } from "@/data/categories";

const GROUPS = ["All", "Medicines", "Wellness & Care", "Devices & First Aid"] as const;

export default function CategorySection() {
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(null);

  const filteredCategories = CATEGORIES.filter((cat) => {
    const matchesGroup = activeGroup === "All" || cat.group === activeGroup;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cat.title.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.popularItems.some((item) => item.toLowerCase().includes(q));
    return matchesGroup && matchesSearch;
  });

  return (
    <section id="categories" className="bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
              Shop by Category
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Complete Healthcare &amp; Medicine Categories
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From doctor-prescribed allopathic medicines to daily wellness, baby care,
              Ayurvedic remedies, and home diagnostics — all available at Chauhan Medical
              Store, Paremnagar.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medicines, devices, care..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {GROUPS.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Category Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-semibold text-slate-700">
              No categories matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveGroup("All");
              }}
              className="mt-3 text-sm font-semibold text-emerald-600 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((cat) => (
              <article
                key={cat.id}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory?.id === cat.id ? null : cat
                  )
                }
                className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  selectedCategory?.id === cat.id
                    ? "border-emerald-500 ring-2 ring-emerald-500/20"
                    : "border-slate-200/80"
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-emerald-50/40">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm backdrop-blur-sm">
                    {cat.badge}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                      {cat.title}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Available In-Store
                    </p>
                    <ul className="mt-2.5 grid grid-cols-1 gap-1.5">
                      {cat.popularItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
