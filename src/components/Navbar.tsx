"use client";

import { useState } from "react";
import { MapPin, Menu, Phone, X, Clock } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-md">
      {/* Top Info Strip */}
      <div className="bg-emerald-800 px-4 py-1.5 text-xs text-emerald-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-emerald-300" />
            <span>Paremnagar, Kasia, Kushinagar, Uttar Pradesh</span>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-300" />
              Open Daily: 8:00 AM – 10:00 PM
            </span>
            <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100">
              100% Genuine Medicines
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="Chauhan Medical Store Logo"
            className="h-11 w-11 rounded-xl border border-emerald-100 object-cover shadow-sm"
          />
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Chauhan Medical Store
            </span>
            <span className="block text-xs font-medium text-emerald-700">
              Paremnagar • Kasia • Kushinagar
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#categories"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
          >
            Categories
          </a>
          <a
            href="#about"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
          >
            About Store
          </a>
          <a
            href="#why-us"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
          >
            Why Choose Us
          </a>
          <a
            href="#visit"
            className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
          >
            Location
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <Phone className="h-4 w-4" />
            Visit / Inquire
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-700 hover:bg-emerald-50 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-emerald-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a
              href="#categories"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              Categories
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              About Store
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50"
            >
              Why Choose Us
            </a>
            <a
              href="#visit"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Visit Store in Paremnagar
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
