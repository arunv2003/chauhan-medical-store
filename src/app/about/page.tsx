import Link from "next/link";
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Pill,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function AboutGroupPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {GROUP_CONTACT.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Founded in Paremnagar, Kasia, District Kushinagar, Uttar Pradesh,{" "}
              <strong>CHAUHAN GROUP</strong> unites two essential community
              pillars under one trusted name: <strong>Chauhan Pharma</strong>{" "}
              and <strong>Chauhan Tent House</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Our journey began with a simple commitment: serve families with
              honesty—whether protecting their health with genuine medicines or
              making their weddings and milestones truly grand.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/group-hero-banner.jpg"
              alt="Chauhan Group"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Business Overview */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sky-200 bg-sky-50/50 p-8">
            <Pill className="h-8 w-8 text-sky-600" />
            <h2 className="mt-3 text-xl font-extrabold text-slate-900">
              CHAUHAN PHARMA
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Prescription medicines, OTC care, Ayurvedic products, baby care,
              vitamins, and diagnostic health devices with genuine batch stock.
            </p>
            <Link
              href="/pharma"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
            >
              Visit Chauhan Pharma <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-[#fffbeb] p-8">
            <Sparkles className="h-8 w-8 text-[#7f1d1d]" />
            <h2 className="mt-3 text-xl font-extrabold text-[#451a03]">
              CHAUHAN TENT HOUSE
            </h2>
            <p className="mt-2 text-sm text-slate-700">
              German hanger tents, royal wedding stage &amp; mandap decor,
              catering setups, DJ sound systems, LED walls, and silent
              generators.
            </p>
            <Link
              href="/tent-house"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#7f1d1d] hover:underline"
            >
              Visit Chauhan Tent House <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Mission, Vision & Values */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Target className="h-7 w-7 text-sky-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Mission</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Deliver reliable healthcare products and memorable celebration
              services with transparent pricing and personal care.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Eye className="h-7 w-7 text-emerald-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Vision</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              To be Kushinagar&apos;s most respected multi-service family
              enterprise known for quality, punctuality, and trust.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <HeartHandshake className="h-7 w-7 text-amber-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Values</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Integrity, authenticity, customer-first service, and community
              responsibility in every interaction.
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs font-bold text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Serving Paremnagar, Kasia &amp; Kushinagar, Uttar Pradesh</span>
        </div>
      </div>
    </div>
  );
}
