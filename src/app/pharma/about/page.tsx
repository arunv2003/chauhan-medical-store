import Link from "next/link";
import { ShieldCheck, ArrowRight, HeartPulse, Award } from "lucide-react";

export default function PharmaAboutPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
              About Chauhan Pharma
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Trusted Healthcare Division of Chauhan Group
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Chauhan Pharma (Chauhan Medical Store), situated in Paremnagar,
              Kasia, Kushinagar, Uttar Pradesh, delivers 100% genuine prescription
              medicines, OTC care, Ayurvedic formulations, and home health
              devices.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pharma/products"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
              >
                Browse Medicines <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pharma/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Contact Pharma
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/hero-banner.jpg"
              alt="Chauhan Pharma Store"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-lg"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Genuine Batch Stock",
              desc: "Direct procurement from authorized stockists with strict expiry verification.",
            },
            {
              icon: HeartPulse,
              title: "Cold-Chain Care",
              desc: "Proper refrigeration for insulin, drops, and temperature-sensitive medicines.",
            },
            {
              icon: Award,
              title: "Transparent Pricing",
              desc: "Honest MRP savings and clear billing for every family in Kushinagar.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-sky-100 bg-sky-50/40 p-6"
            >
              <Icon className="h-7 w-7 text-sky-600" />
              <h2 className="mt-3 text-base font-bold text-slate-900">{title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
