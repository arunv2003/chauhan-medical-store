import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function TentAboutPage() {
  return (
    <div className="bg-[#fffbeb] py-12 text-[#451a03] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-amber-200 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7f1d1d] px-3 py-1 text-xs font-bold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> About Chauhan Tent House
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Crafting Memorable Celebrations Across Kushinagar
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Chauhan Tent House, a proud division of Chauhan Group in
              Paremnagar, Kasia, Kushinagar, specializes in royal wedding tents,
              German hangers, floral mandap decor, catering counters, DJ sound
              systems, and silent generator power.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tent-house/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#7f1d1d] px-6 py-3 text-sm font-bold text-amber-100 hover:bg-[#5f1313]"
              >
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tent-house/booking"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
              >
                Book Enquiry
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/tent-hero-banner.jpg"
              alt="Chauhan Tent House"
              className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
