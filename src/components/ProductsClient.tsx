"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  PackageX,
  ArrowDown,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data";
import type { ProductTag } from "@/types";
import ProductCard from "@/components/ProductCard";

const DEFAULT_VISIBLE_COUNT = 20;

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialSearch = searchParams.get("search") || "";
  const initialTag = (searchParams.get("tag") as ProductTag | null) || null;

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedTag, setSelectedTag] = useState<ProductTag | null>(initialTag);
  const [sortBy, setSortBy] = useState<"popularity" | "rating">("popularity");
  const [showAll, setShowAll] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedBrand(searchParams.get("brand") || "all");
    setSearchQuery(searchParams.get("search") || "");
    setSelectedTag((searchParams.get("tag") as ProductTag | null) || null);
    setShowAll(false);
  }, [searchParams]);

  const allBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort(),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === "all" || p.categoryId === selectedCategory;
      const matchBrand = selectedBrand === "all" || p.brand === selectedBrand;
      const matchTag = !selectedTag || p.tags.includes(selectedTag);
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.composition.toLowerCase().includes(q);
      return matchCat && matchBrand && matchTag && matchSearch;
    });

    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return [...list].sort((a, b) => b.reviewCount - a.reviewCount);
  }, [selectedCategory, selectedBrand, selectedTag, searchQuery, sortBy]);

  const displayedProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, DEFAULT_VISIBLE_COUNT);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSelectedTag(null);
    setSearchQuery("");
    setSortBy("popularity");
    setShowAll(false);
  };

  return (
    <div className="bg-slate-50 py-6 sm:py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Medicines &amp; Healthcare Products
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Showing {filteredProducts.length} genuine products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAll(false);
                }}
                placeholder="Filter by name, salt, brand..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-sky-500"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "popularity" | "rating")
              }
              aria-label="Sort products"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-sky-500"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="rating">Highest Rated</option>
            </select>

            <button
              type="button"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-start">
          {/* Compact Left Sidebar Filters */}
          <aside
            className={`lg:w-52 lg:shrink-0 ${
              showMobileFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="space-y-6 rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Brand Filter */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => {
                    setSelectedBrand(e.target.value);
                    setShowAll(false);
                  }}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none"
                >
                  <option value="all">All Brands</option>
                  {allBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Categories ({CATEGORIES.length})
                </p>
                <div className="mt-2.5 max-h-72 space-y-1 overflow-y-auto pr-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setShowAll(false);
                    }}
                    className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                      selectedCategory === "all"
                        ? "bg-sky-600 text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    All Categories
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setShowAll(false);
                      }}
                      className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                        selectedCategory === cat.id
                          ? "bg-sky-600 text-white"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* 5-Column Product Grid */}
          <div className="min-w-0 flex-1">
            {displayedProducts.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
                <PackageX className="mx-auto h-12 w-12 text-slate-400" />
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  No matching medicines or products found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search or adjusting category and price filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-sky-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-sky-700"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* View All Products Button */}
                {!showAll && filteredProducts.length > DEFAULT_VISIBLE_COUNT && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAll(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-800"
                    >
                      View All Products ({filteredProducts.length})
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
