import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { CATEGORIES, SITE_DATA } from "@/data";

export default function Footer() {
  const topCategories = CATEGORIES.slice(0, 8);

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Chauhan Medical Store Logo"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {SITE_DATA.store.name}
                </h3>
                <p className="text-xs font-medium text-emerald-400">
                  {SITE_DATA.store.shortLocation}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Your trusted neighborhood pharmacy and healthcare partner in
              Paremnagar, Kasia, Kushinagar, Uttar Pradesh. Committed to 100%
              genuine medicines, cold-chain care, and compassionate service.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{SITE_DATA.store.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{SITE_DATA.store.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{SITE_DATA.store.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{SITE_DATA.store.hours}</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-emerald-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-emerald-400">
                  Healthcare Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-emerald-400">
                  Health Blogs
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Product Categories
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {topCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="hover:text-emerald-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Customer Support &amp; Policies
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/faq" className="hover:text-emerald-400">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-emerald-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-400">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-emerald-400">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-emerald-400">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-emerald-400">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-white">
                Follow Us
              </p>
              <div className="mt-3 flex items-center gap-3">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#top"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 transition hover:bg-emerald-600 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Trust Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>{SITE_DATA.store.license}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1 text-slate-400">
              <CreditCard className="h-4 w-4" /> In-Store Counter Payments:
            </span>
            {["Cash", "UPI", "PhonePe", "Google Pay"].map((method) => (
              <span
                key={method}
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE_DATA.store.name}, Paremnagar, Kasia,
          Kushinagar, Uttar Pradesh. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
