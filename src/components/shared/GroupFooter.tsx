import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function GroupFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Group Overview */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/chauhan-group-logo.jpg"
                alt="Chauhan Group"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {GROUP_CONTACT.groupName}
                </h3>
                <p className="text-xs font-medium text-amber-400">
                  Healthcare &amp; Celebrations
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {GROUP_CONTACT.tagline}. Serving families and businesses across
              Paremnagar, Kasia, and Kushinagar, Uttar Pradesh with genuine
              pharmacy care and grand wedding &amp; event management.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-300">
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
          </div>

          {/* Chauhan Group Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Chauhan Group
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
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Chauhan Pharma Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Chauhan Pharma
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/pharma" className="hover:text-sky-300">
                  Pharma Home
                </Link>
              </li>
              <li>
                <Link href="/pharma/products" className="hover:text-sky-300">
                  All Medicines &amp; Products
                </Link>
              </li>
              <li>
                <Link href="/pharma/categories" className="hover:text-sky-300">
                  18 Pharma Categories
                </Link>
              </li>
              <li>
                <Link href="/pharma/services" className="hover:text-sky-300">
                  Healthcare Services
                </Link>
              </li>
              <li>
                <Link href="/pharma/cart" className="hover:text-sky-300">
                  Shopping Cart &amp; Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Chauhan Tent House Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Chauhan Tent House
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tent-house" className="hover:text-amber-300">
                  Tent House Home
                </Link>
              </li>
              <li>
                <Link href="/tent-house/services" className="hover:text-amber-300">
                  All Event Services
                </Link>
              </li>
              <li>
                <Link
                  href="/tent-house/wedding-decoration"
                  className="hover:text-amber-300"
                >
                  Wedding Decoration
                </Link>
              </li>
              <li>
                <Link
                  href="/tent-house/tents-equipment"
                  className="hover:text-amber-300"
                >
                  German Hanger &amp; Tents
                </Link>
              </li>
              <li>
                <Link href="/tent-house/booking" className="hover:text-amber-300">
                  Book Event Enquiry
                </Link>
              </li>
            </ul>

            <a
              href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} CHAUHAN GROUP (Chauhan Pharma &amp; Chauhan
          Tent House), Paremnagar, Kasia, Kushinagar, Uttar Pradesh. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
