import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pharmacy & Healthcare Services",
  description:
    "Explore pharmacy services, medicine guidance, diabetes & BP care, and home healthcare support at Chauhan Medical Store in Paremnagar, Kasia, Kushinagar.",
  path: "/services",
});
import {
  Pill,
  ClipboardCheck,
  Droplets,
  HeartPulse,
  Cross,
  Stethoscope,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SITE_DATA } from "@/data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Pill,
  ClipboardCheck,
  Droplets,
  HeartPulse,
  Cross,
  Stethoscope,
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Pharmacy &amp; Healthcare Guidance in Paremnagar
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Beyond dispensing genuine medicines, Chauhan Medical Store supports
            families in Kasia and Kushinagar with reliable healthcare
            information and home-care guidance.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE_DATA.services.map((srv) => {
            const Icon = ICON_MAP[srv.icon] || Pill;
            return (
              <div
                key={srv.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-700 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {srv.subtitle}
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {srv.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {srv.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {srv.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl bg-sky-800 p-6 text-center text-white sm:p-8">
          <h2 className="text-2xl font-bold">
            Need Home Healthcare Devices or Prescription Guidance?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-sky-100">
            Visit Chauhan Medical Store in Paremnagar, Kasia, Kushinagar or browse
            our online catalog.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/pharma/products"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-sky-900 hover:bg-sky-50"
            >
              Browse Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pharma/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              Contact Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
