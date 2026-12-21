"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  X,
  Search,
  Heart,
  ShoppingCart,
  Pill,
  Tent,
  ChevronDown,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function GroupHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlistCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const [pharmaSearch, setPharmaSearch] = useState("");

  const isPharma =
    pathname.startsWith("/pharma") || pathname.startsWith("/products");
  const isTent = pathname.startsWith("/tent-house");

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
      {/* Top Information Bar (Navy Blue Corporate) */}
      <div className="bg-slate-900 px-4 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${GROUP_CONTACT.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 font-semibold text-white hover:text-amber-300"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              {GROUP_CONTACT.phone}
            </a>
            <a
              href={`mailto:${GROUP_CONTACT.email}`}
              className="hidden items-center gap-1.5 hover:text-white sm:flex"
            >
              <Mail className="h-3.5 w-3.5 text-sky-400" />
              {GROUP_CONTACT.email}
            </a>
            <span className="hidden items-center gap-1.5 text-slate-300 md:flex">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              Paremnagar, Kasia, Kushinagar, Uttar Pradesh
            </span>
          </div>
          <span className="font-semibold italic text-amber-300">
            {GROUP_CONTACT.tagline}
          </span>
        </div>
      </div>

      {/* Main Chauhan Business Group Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <img
              src="/images/chauhan-navbar-footer-logo.jpg"
              alt="Chauhan Business Group - Pharma & Tent House"
              className="h-10 w-auto rounded-xl object-contain sm:h-12 sm:rounded-2xl"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex">
            <Link
              href="/"
              className={`text-sm font-bold transition ${
                pathname === "/"
                  ? "text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-sm font-bold transition ${
                pathname === "/about"
                  ? "text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              About Us
            </Link>

            {/* Our Businesses Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setBusinessMenuOpen(true)}
              onMouseLeave={() => setBusinessMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setBusinessMenuOpen(!businessMenuOpen)}
                className={`inline-flex items-center gap-1 text-sm font-bold transition ${
                  isPharma || isTent
                    ? "text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                Our Businesses
                <ChevronDown className="h-4 w-4" />
              </button>

              {businessMenuOpen && (
                <div className="absolute left-0 top-full z-50 w-64 pt-2">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <Link
                      href="/pharma"
                      onClick={() => setBusinessMenuOpen(false)}
                      className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-sky-50"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
                        <Pill className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          Chauhan Pharma
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Your Health, Our Priority
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/tent-house"
                      onClick={() => setBusinessMenuOpen(false)}
                      className="mt-1 flex items-start gap-3 rounded-xl p-3 transition hover:bg-amber-50"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7f1d1d] text-amber-300">
                        <Tent className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#451a03]">
                          Chauhan Tent House
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Make Your Event Special
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className={`text-sm font-bold transition ${
                pathname === "/gallery"
                  ? "text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/#testimonials"
              className="text-sm font-bold text-slate-700 transition hover:text-slate-900"
            >
              Testimonials
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-bold transition ${
                pathname === "/contact"
                  ? "text-slate-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}?text=Hello%20Chauhan%20Business%20Group%2C%20I%20would%20like%20to%20enquire.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 sm:px-4"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              WhatsApp Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Sub-Navbar for CHAUHAN PHARMA */}
      {isPharma && (
        <nav
          aria-label="Chauhan Pharma"
          className="border-b border-sky-200 bg-sky-800 text-white"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex w-full min-w-0 items-center gap-4 overflow-x-auto pb-0.5 text-xs font-bold lg:w-auto lg:flex-1">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1">
                <Pill className="h-3.5 w-3.5" /> CHAUHAN PHARMA
              </span>
              {[
                { href: "/pharma", label: "Pharma Home" },
                { href: "/pharma/products", label: "All Products" },
                { href: "/pharma/categories", label: "Categories" },
                { href: "/pharma/brands", label: "Brands" },
                { href: "/pharma/services", label: "Services" },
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
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        </nav>
      )}

      {/* Contextual Sub-Navbar for CHAUHAN TENT HOUSE */}
      {isTent && (
        <nav
          aria-label="Chauhan Tent House"
          className="border-b border-amber-300/30 bg-[#5c1414] text-amber-50"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex w-full min-w-0 items-center gap-4 overflow-x-auto pb-0.5 text-xs font-bold lg:w-auto lg:flex-1">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-500/20 px-2.5 py-1 text-amber-300">
                <Tent className="h-3.5 w-3.5" /> CHAUHAN TENT HOUSE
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
              Book Now
            </Link>
          </div>
        </nav>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <ul className="space-y-1 text-sm font-bold text-slate-800">
            <li>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                About Us
              </Link>
            </li>
            <li className="rounded-xl bg-slate-50 p-2">
              <p className="px-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Our Businesses
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/pharma"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-sky-600 px-3 py-2 text-center text-xs font-bold text-white"
                >
                  Chauhan Pharma
                </Link>
                <Link
                  href="/tent-house"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#7f1d1d] px-3 py-2 text-center text-xs font-bold text-amber-100"
                >
                  Chauhan Tent House
                </Link>
              </div>
            </li>
            <li>
              <Link
                href="/gallery"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href="/#testimonials"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2 hover:bg-slate-100"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
