import Link from "next/link";
import { ShieldCheck, Target, Eye, HeartHandshake, Award, ArrowRight } from "lucide-react";
import { SITE_DATA } from "@/data";

export default function AboutPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              About {SITE_DATA.store.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Located in <strong>Paremnagar, Kasia, Kushinagar, Uttar Pradesh</strong>,{" "}
              Chauhan Medical Store was founded with a clear purpose: to make
              genuine, affordable medicines and healthcare essentials easily
              accessible to every family in our community.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              From critical prescription drugs and cold-chain insulin to baby care,
              Ayurvedic tonics, and home diagnostic devices, we maintain strict
              quality checks on every batch we stock.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Visit Our Store
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/images/hero-banner.jpg"
              alt="Chauhan Medical Store Interior"
              className="aspect-[16/10] w-full rounded-3xl border border-slate-200 object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sky-100 bg-sky-50/50 p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-slate-900">
              Our Mission
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              To deliver 100% authentic medicines, transparent pricing, and
              attentive pharmacist guidance to residents of Paremnagar, Kasia,
              and Kushinagar district every single day.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-emerald-50/50 p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-slate-900">
              Our Vision
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              To be Kushinagar&apos;s most trusted neighborhood healthcare hub,
              blending modern digital convenience with warm, personal pharmacy
              care.
            </p>
          </div>
        </div>

        {/* Healthcare Commitment */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">
            Our Healthcare Commitment
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Supply Chain",
                desc: "Direct procurement from authorized stockists with strict expiry tracking.",
              },
              {
                icon: HeartHandshake,
                title: "Patient-First Guidance",
                desc: "Polite, clear explanations for dosage, storage, and home monitoring devices.",
              },
              {
                icon: Award,
                title: "Fair & Transparent Billing",
                desc: "Honest discounts on MRP and clear itemized bills for every purchase.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
                <Icon className="h-8 w-8 text-emerald-600" />
                <h3 className="mt-3 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
