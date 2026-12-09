"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Search,
  Heart,
  Phone,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, SITE_DATA } from "@/data";

export default function Header() {
  const router = useRouter();
  const { wishlistCount } = useStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const suggestions =
    searchTerm.trim().length >= 2
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.categoryName.toLowerCase().includes(searchTerm.toLowerCase())
        ).slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (searchTerm.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-sky-800 via-sky-700 to-emerald-700 px-4 py-1.5 text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            <span>
              100% Genuine Medicines • Paremnagar, Kasia, Kushinagar, Uttar Pradesh
            </span>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <a
              href={`tel:${SITE_DATA.store.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 font-semibold text-emerald-100 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_DATA.store.phone}
            </a>
            <span className="text-sky-200">|</span>
            <span>Open Daily: 8 AM – 10 PM</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src="/images/logo.jpg"
              alt="Chauhan Medical Store Logo"
              className="h-11 w-11 rounded-xl border border-emerald-100 object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Chauhan Medical Store
              </span>
              <span className="block text-[11px] font-semibold text-emerald-700">
                Paremnagar, Kasia, Kushinagar
              </span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="relative hidden flex-1 md:block max-w-xl">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                placeholder="Search medicines, health devices, brands..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-24 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-sky-700"
              >
                Search
              </button>
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 text-sm transition hover:bg-sky-50/70 last:border-none"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-9 w-9 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.brand} • {item.categoryName}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-emerald-700">₹{item.price}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Actions: Wishlist & Visit Store */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/wishlist"
              className="relative flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              aria-label="Saved Wishlist"
            >
              <Heart className="h-4 w-4 text-rose-500" />
              <span className="hidden sm:inline">Saved</span>
              {wishlistCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:inline-flex"
            >
              <MapPin className="h-4 w-4" />
              Visit Store
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearchSubmit} className="relative mt-3 md:hidden">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medicines, categories, brands..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-20 text-sm text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-sky-600 px-3 py-1 text-xs font-bold text-white"
          >
            Go
          </button>
        </form>
      </div>

      {/* Desktop Navigation Strip */}
      <nav className="hidden border-t border-slate-100 bg-sky-50/40 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-7 text-xs font-bold uppercase tracking-wide text-slate-700">
            <li>
              <Link href="/" className="hover:text-sky-700">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-sky-700">
                All Medicines &amp; Products
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-sky-700">
                Healthcare Services
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="hover:text-sky-700">
                Health Blogs
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sky-700">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-700">
                Contact Us
              </Link>
            </li>
          </ul>

          <Link
            href="/faq"
            className="text-xs font-semibold text-sky-700 hover:underline"
          >
            Need Help? View FAQs
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <ul className="grid grid-cols-2 gap-2 text-sm font-semibold text-slate-700">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "All Products" },
              { href: "/services", label: "Services" },
              { href: "/blogs", label: "Health Blogs" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact Us" },
              { href: "/faq", label: "FAQs" },
              { href: "/wishlist", label: "Saved Items" },
            ].map((nav) => (
              <li key={nav.href}>
                <Link
                  href={nav.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 hover:bg-sky-50 hover:text-sky-700"
                >
                  {nav.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
