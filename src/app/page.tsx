import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Headphones,
  ThumbsUp,
  Check,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import GallerySection from "@/components/shared/GallerySection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";

export default function ChauhanBusinessGroupHomePage() {
  return (
    <main className="bg-white">
      {/* 1. Responsive Hero Banner */}
      <section className="relative w-full overflow-hidden border-b border-slate-200 bg-white">
        <img
          src="/images/chauhan-group-mobile-banner.jpg"
          alt="Chauhan Pharma and Chauhan Tent House"
          className="block h-auto w-full object-cover md:hidden"
        />
        <img
          src="/images/chauhan-group-main-banner.jpg"
          alt="Chauhan Pharma and Chauhan Tent House"
          className="hidden h-auto w-full object-cover md:block"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between gap-2 px-3 sm:bottom-5 sm:px-6 lg:bottom-7 lg:px-10">
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href="/pharma/products"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-sky-800 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pharma"
              className="hidden items-center rounded-lg border border-slate-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white md:inline-flex"
            >
              Chauhan Pharma
            </Link>
          </div>

          <div className="pointer-events-auto flex items-center justify-end gap-2">
            <Link
              href="/tent-house/services"
              className="hidden items-center rounded-lg border border-amber-300 bg-white/95 px-4 py-2.5 text-sm font-semibold text-[#451a03] shadow-sm transition hover:bg-white md:inline-flex"
            >
              Explore Services
            </Link>
            <Link
              href="/tent-house/booking"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7f1d1d] px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#5f1313] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Trust & Highlights Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-slate-200">
            {[
              { icon: ShieldCheck, label: "Quality Assurance" },
              { icon: Award, label: "Trusted Partner" },
              { icon: Users, label: "Experienced Team" },
              { icon: Headphones, label: "24/7 Support" },
              { icon: ThumbsUp, label: "Customer Satisfaction" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-3 px-2"
              >
                <Icon className="h-5 w-5 shrink-0 text-slate-800" />
                <span className="text-sm font-semibold text-slate-800">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Us (Two Distinct Editorial Blocks) */}
      <section id="about" className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              About Chauhan Business Group
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Two independent divisions serving families in Paremnagar, Kasia,
              and Kushinagar with reliable healthcare and event management.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Chauhan Pharma */}
            <article className="grid overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                <div>
                  <h2 className="text-xl font-bold text-sky-900">
                    Chauhan Pharma
                  </h2>
                  <p className="mt-1 text-sm font-medium text-emerald-700">
                    Your Health, Our Priority
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Genuine prescription medicines, OTC remedies, Ayurvedic
                    formulations, and home diagnostic devices sourced from
                    authorized distributors with proper batch and cold-chain
                    storage.
                  </p>
                </div>
                <Link
                  href="/pharma/about"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
                >
                  About Chauhan Pharma <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <img
                src="/images/cat-wellness.jpg"
                alt="Chauhan Pharma products"
                className="h-48 w-full object-cover sm:col-span-5 sm:h-full"
              />
            </article>

            {/* Chauhan Tent House */}
            <article className="grid overflow-hidden rounded-xl border border-amber-200 bg-[#fdfbf7] sm:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                <div>
                  <h2 className="text-xl font-bold text-[#7f1d1d]">
                    Chauhan Tent House
                  </h2>
                  <p className="mt-1 text-sm font-medium text-amber-700">
                    Make Your Event Special
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    Waterproof German hanger tents, wedding mandaps, stage
                    decoration, catering setups, DJ sound systems, and silent
                    generator support for weddings and community gatherings.
                  </p>
                </div>
                <Link
                  href="/tent-house/about"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#7f1d1d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5f1313]"
                >
                  About Tent House <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <img
                src="/images/tent-stage-mandap.jpg"
                alt="Chauhan Tent House wedding stage"
                className="h-48 w-full object-cover sm:col-span-5 sm:h-full"
              />
            </article>
          </div>
        </div>
      </section>

      {/* 4. Our Businesses & Services */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Our Businesses &amp; Services
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Explore our pharmaceutical catalog or plan your upcoming wedding
              and event setup.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {/* Pharma Services */}
            <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-xl font-bold text-sky-900">
                    Chauhan Pharma
                  </h3>
                  <span className="text-xs font-semibold text-emerald-700">
                    Healthcare Division
                  </span>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Pharmaceutical Products",
                    "Healthcare Products",
                    "Medicines",
                    "Wellness Products",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/pharma"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-800"
              >
                Visit Chauhan Pharma <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            {/* Tent House Services */}
            <article className="flex flex-col justify-between rounded-xl border border-amber-200 bg-[#fdfbf7] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-amber-200/70 pb-4">
                  <h3 className="text-xl font-bold text-[#7f1d1d]">
                    Chauhan Tent House
                  </h3>
                  <span className="text-xs font-semibold text-amber-800">
                    Events &amp; Weddings
                  </span>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Wedding Events",
                    "Birthday Parties",
                    "Corporate Events",
                    "Stage Decoration",
                    "Tent Rental",
                    "Catering",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#451a03]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#7f1d1d]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/tent-house"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-[#7f1d1d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5f1313]"
              >
                Visit Chauhan Tent House <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Gallery */}
      <GallerySection maxItems={8} showViewAll />

      {/* 6. Testimonials */}
      <TestimonialsSection />

      {/* 7. Unified Contact Section */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Contact Chauhan Business Group
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Get in touch for medicine inquiries or event booking
                availability in Kushinagar.
              </p>

              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{GROUP_CONTACT.phone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>{GROUP_CONTACT.email}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{GROUP_CONTACT.address}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700"
                >
                  <Navigation className="h-4 w-4 text-sky-400" />
                  Google Maps
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
                <h3 className="text-base font-bold text-white">
                  Pharma Enquiry
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Check medicine availability, healthcare devices, or pharmacy
                  store hours.
                </p>
                <Link
                  href="/pharma/contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700"
                >
                  Pharma Enquiry <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-[#451a03] p-6">
                <h3 className="text-base font-bold text-amber-100">
                  Tent House Booking Enquiry
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-amber-100/80">
                  Reserve event dates for weddings, German hangers, mandaps, or
                  catering.
                </p>
                <Link
                  href="/tent-house/booking"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-bold text-[#451a03] transition hover:bg-amber-400"
                >
                  Book Tent House <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
