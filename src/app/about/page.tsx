import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Chauhan Business Group",
  description:
    "Learn about Chauhan Business Group in Paremnagar, Kasia, Kushinagar — uniting Chauhan Pharma (genuine medicines & healthcare) and Chauhan Tent House (weddings & events).",
  path: "/about",
});
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Pill,
  Tent,
  ArrowRight,
} from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function AboutGroupPage() {
  return (
    <div className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {GROUP_CONTACT.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Based in Paremnagar, Kasia (near Sapaha), District Kushinagar, Uttar Pradesh,{" "}
              <strong>Chauhan Business Group</strong> (managed by{" "}
              <strong>{GROUP_CONTACT.owner}</strong>) runs two local
              divisions: <strong>Chauhan Pharma</strong> and{" "}
              <strong>Chauhan Tent House</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We focus on practical, dependable service—supplying genuine
              medicines at our pharmacy counter and setting up weddings and
              family events on schedule.
            </p>
            <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <img
                src={GROUP_CONTACT.ownerImage}
                alt="Dipendra Chauhan - Founder of Chauhan Pharma & Chauhan Tent House, Kasia, Kushinagar"
                width={64}
                height={64}
                decoding="async"
                className="h-14 w-14 rounded-full border border-slate-200 object-cover"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {GROUP_CONTACT.owner} (Dipendar Chauhan)
                </p>
                <p className="text-xs text-slate-600">
                  Founder — Chauhan Pharma &amp; Chauhan Tent House
                </p>
                <a
                  href={GROUP_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  Instagram: @thakur_dipendra_singh_chauhan
                </a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/group-hero-banner.webp"
              alt="Chauhan Business Group"
              className="aspect-[16/10] w-full rounded-xl object-cover shadow-md"
            />
          </div>
        </div>

        {/* Business Overview */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-sky-50/40 p-5 sm:p-6">
            <Pill className="h-7 w-7 text-sky-700" />
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              Chauhan Pharma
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

          <div className="rounded-xl border border-amber-200 bg-[#fdfbf7] p-5 sm:p-6">
            <Tent className="h-7 w-7 text-[#7f1d1d]" />
            <h2 className="mt-3 text-xl font-bold text-[#451a03]">
              Chauhan Tent House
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
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <Target className="h-7 w-7 text-sky-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Mission</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Provide genuine medicines and well-organized event setups at
              transparent, fair prices.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <Eye className="h-7 w-7 text-emerald-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Vision</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Grow steadily in Kushinagar by keeping our pharmacy stock
              reliable and our event setups punctual.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <HeartHandshake className="h-7 w-7 text-amber-600" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">Our Values</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Honest billing, verified stock, and respectful service for every
              family we work with.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Serving Paremnagar, Kasia &amp; Kushinagar, Uttar Pradesh</span>
        </div>
      </div>
    </div>
  );
}
