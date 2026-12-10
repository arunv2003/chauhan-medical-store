"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Search,
  Heart,
  ShoppingCart,
  Pill,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function GroupHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlistCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pharmaSearch, setPharmaSearch] = useState("");

  const isPharma =
    pathname.startsWith("/pharma") || pathname.startsWith("/products");
  const isTent = pathname.startsWith("/tent-house");

  const mainNav = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/pharma", label: "Chauhan Pharma" },
    { href: "/tent-house", label: "Chauhan Tent House" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" },
  ];

  const handlePharmaSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (pharmaSearch.trim()) {
      router.push(
        `/pharma/products?search=${encodeURIComponent(pharmaSearch.trim())}`
      );
    } else {
      router.push("/pharma/products");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Main Chauhan Group Corporate Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/chauhan-group-logo.jpg"
              alt="Chauhan Group Logo"
              className="h-11 w-11 rounded-xl border border-slate-200 object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                CHAUHAN GROUP
              </span>
              <span className="block text-[11px] font-semibold text-slate-500">
                Healthcare &amp; Celebrations • Kushinagar, UP
              </span>
            </div>
          </Link>

          {/* Desktop Main Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            {mainNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-bold transition ${
                    active
                      ? isTent && item.href === "/tent-house"
                        ? "text-red-900"
                        : "text-sky-700"
                      : "text-slate-700 hover:text-sky-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Call Now & WhatsApp */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${GROUP_CONTACT.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50 sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-sky-600" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}?text=Hello%20Chauhan%20Group%2C%20I%20would%20like%20to%20enquire.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Dedicated Sub-Navbar for CHAUHAN PHARMA */}
      {isPharma && (
        <div className="border-b border-sky-200 bg-gradient-to-r from-sky-700 via-sky-600 to-emerald-600 text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto text-xs font-bold">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1">
                <Pill className="h-3.5 w-3.5" /> CHAUHAN PHARMA
              </span>
              {[
                { href: "/pharma", label: "Pharma Home" },
                { href: "/pharma/products", label: "All Products" },
                { href: "/pharma/categories", label: "Categories" },
                { href: "/pharma/brands", label: "Brands" },
                { href: "/pharma/services", label: "Services" },
                { href: "/pharma/blogs", label: "Health Blogs" },
                { href: "/pharma/about", label: "About" },
                { href: "/pharma/faq", label: "FAQ" },
                { href: "/pharma/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="shrink-0 text-sky-50 hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <form onSubmit={handlePharmaSearch} className="relative hidden sm:block">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={pharmaSearch}
                  onChange={(e) => setPharmaSearch(e.target.value)}
                  placeholder="Search medicines..."
                  className="w-44 rounded-lg bg-white py-1 pl-8 pr-2.5 text-xs text-slate-900 outline-none"
                />
              </form>
              <Link
                href="/pharma/wishlist"
                className="relative inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-bold hover:bg-white/25"
              >
                <Heart className="h-3.5 w-3.5" />
                <span>{wishlistCount}</span>
              </Link>
              <Link
                href="/pharma/cart"
                className="relative inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-400"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                <span>Cart ({cartCount})</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Sub-Navbar for CHAUHAN TENT HOUSE */}
      {isTent && (
        <div className="border-b border-amber-300/40 bg-gradient-to-r from-[#451a03] via-[#7f1d1d] to-[#451a03] text-amber-50">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto text-xs font-bold">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-500/20 px-2.5 py-1 text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> CHAUHAN TENT HOUSE
              </span>
              {[
                { href: "/tent-house", label: "Tent Home" },
                { href: "/tent-house/services", label: "Our Services" },
                { href: "/tent-house/wedding-decoration", label: "Wedding Decor" },
                { href: "/tent-house/event-decoration", label: "Event Decor" },
                { href: "/tent-house/tents-equipment", label: "Tents & Equipment" },
                { href: "/tent-house/gallery", label: "Gallery" },
                { href: "/tent-house/about", label: "About" },
                { href: "/tent-house/reviews", label: "Reviews" },
                { href: "/tent-house/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="shrink-0 text-amber-100 hover:text-amber-300 hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href="/tent-house/booking"
              className="shrink-0 rounded-lg bg-amber-500 px-3 py-1 text-xs font-extrabold text-amber-950 transition hover:bg-amber-400"
            >
              Book Enquiry
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <ul className="space-y-1 text-sm font-bold text-slate-800">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
            <Link
              href="/pharma/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-sky-600 px-3 py-2 text-center text-xs font-bold text-white"
            >
              Pharma Store
            </Link>
            <Link
              href="/tent-house/booking"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-[#7f1d1d] px-3 py-2 text-center text-xs font-bold text-amber-100"
            >
              Book Tent House
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
