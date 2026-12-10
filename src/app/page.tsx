import Link from "next/link";
import {
  ArrowRight,
  Pill,
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  Headphones,
  BadgeIndianRupee,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { GROUP_CONTACT, UNIFIED_GALLERY } from "@/data/tentHouseData";

export default function ChauhanGroupHomePage() {
  return (
    <main>
      {/* Corporate Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src="/images/group-hero-banner.jpg"
          alt="Chauhan Group Corporate"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/80 to-slate-950" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">
              CHAUHAN GROUP • KUSHINAGAR, UTTAR PRADESH
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Trusted Partner in{" "}
              <span className="text-sky-400">Healthcare</span> &amp;{" "}
              <span className="text-amber-400">Celebrations</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              Quality Healthcare Solutions and Memorable Event Experiences Under
              One Roof.
            </p>
          </div>

          {/* Two Prominent Business Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* 1. Explore Chauhan Pharma */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/30 bg-white text-slate-900 shadow-2xl transition hover:-translate-y-1">
              <div className="relative h-52 overflow-hidden bg-sky-50">
                <img
                  src="/images/hero-banner.jpg"
                  alt="Chauhan Pharma"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600">
                    <Pill className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold">CHAUHAN PHARMA</h2>
                    <p className="text-xs text-sky-100">
                      Medical Store &amp; Healthcare Products
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-slate-600">
                  100% genuine prescription medicines, OTC remedies, Ayurvedic
                  products, vitamins, baby care, and diagnostic health devices
                  with online search &amp; cart management.
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    18+ Pharma Categories
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Genuine Batch Stock
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Health Devices &amp; Care
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Special Store Offers
                  </li>
                </ul>
                <Link
                  href="/pharma"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700"
                >
                  Explore Chauhan Pharma
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* 2. Explore Chauhan Tent House */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/40 bg-[#fffbeb] text-slate-900 shadow-2xl transition hover:-translate-y-1">
              <div className="relative h-52 overflow-hidden bg-amber-950">
                <img
                  src="/images/tent-hero-banner.jpg"
                  alt="Chauhan Tent House"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#451a03]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7f1d1d] text-amber-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-amber-100">
                      CHAUHAN TENT HOUSE
                    </h2>
                    <p className="text-xs text-amber-200">
                      Wedding &amp; Event Management Services
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-[#451a03]/85">
                  Royal wedding stages, floral mandaps, waterproof German hanger
                  tents, luxury catering counters, DJ sound systems, LED walls,
                  and complete celebration setups.
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-[#451a03]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" />
                    German Hanger Tents
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" />
                    Mandap &amp; Stage Decor
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" />
                    Catering &amp; Buffet Setup
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" />
                    DJ, LED Wall &amp; Lights
                  </li>
                </ul>
                <Link
                  href="/tent-house"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7f1d1d] px-6 py-3.5 text-sm font-bold text-amber-100 shadow-sm transition hover:bg-[#5f1313]"
                >
                  Explore Chauhan Tent House
                  <ArrowRight className="h-4 w-4 text-amber-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Chauhan Group */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Why Choose Chauhan Group?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              One trusted family-led brand serving Kushinagar with integrity in
              healthcare and excellence in grand celebrations.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: ShieldCheck,
                title: "Customer Satisfaction",
                desc: "Thousands of happy families across Paremnagar, Kasia & Kushinagar.",
              },
              {
                icon: Award,
                title: "Quality Services",
                desc: "100% genuine medicines & premium event infrastructure.",
              },
              {
                icon: Users,
                title: "Professional Team",
                desc: "Trained pharmacy staff and experienced event decorators.",
              },
              {
                icon: Headphones,
                title: "Reliable Support",
                desc: "Prompt assistance for daily medicine needs and event planning.",
              },
              {
                icon: BadgeIndianRupee,
                title: "Affordable Pricing",
                desc: "Transparent billing and honest rates across both divisions.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-center shadow-sm"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Chauhan Group Showcase Gallery
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                A glimpse into our pharmacy care and grand celebration setups.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
            >
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {UNIFIED_GALLERY.slice(0, 4).map((photo) => (
              <Link
                key={photo.id}
                href="/gallery"
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    {photo.division}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    {photo.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Contact CTA */}
      <section className="bg-gradient-to-r from-sky-900 via-slate-900 to-[#7f1d1d] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Connect with Chauhan Group Today
            </h2>
            <p className="mt-2 text-sm text-slate-200">
              {GROUP_CONTACT.address}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${GROUP_CONTACT.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-sky-700" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${GROUP_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
