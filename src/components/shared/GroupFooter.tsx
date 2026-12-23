import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function GroupFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Group Overview & Tagline */}
          <div className="lg:col-span-4">
            <img
              src="/images/chauhan-navbar-footer-logo.webp"
              alt="Chauhan Business Group - Pharma & Tent House"
              width={260}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto rounded-xl object-contain"
            />
            <p className="mt-3 text-sm font-semibold text-amber-300">
              {GROUP_CONTACT.tagline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Serving Paremnagar, Kasia, and Kushinagar with genuine
              pharmaceutical care and complete wedding &amp; event services.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-sky-600 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={GROUP_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram - Dipendra Chauhan"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-rose-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-red-600 hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-white">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Businesses */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Our Businesses
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/pharma" className="text-sky-300 hover:text-sky-200">
                  Chauhan Pharma
                </Link>
              </li>
              <li>
                <Link href="/pharma/products" className="hover:text-sky-300">
                  Pharma Products &amp; Medicines
                </Link>
              </li>
              <li>
                <Link
                  href="/tent-house"
                  className="text-amber-300 hover:text-amber-200"
                >
                  Chauhan Tent House
                </Link>
              </li>
              <li>
                <Link
                  href="/tent-house/services"
                  className="hover:text-amber-300"
                >
                  Tent &amp; Event Services
                </Link>
              </li>
              <li>
                <Link
                  href="/tent-house/booking"
                  className="hover:text-amber-300"
                >
                  Tent House Booking Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Details
            </h4>
            <div className="mt-4 space-y-2.5 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{GROUP_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{GROUP_CONTACT.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{GROUP_CONTACT.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Open Daily: 8:00 AM – 10:00 PM</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Chauhan Business Group (Chauhan Pharma
          &amp; Chauhan Tent House). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
