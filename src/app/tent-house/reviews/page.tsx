import type { Metadata } from "next";
import { Star } from "lucide-react";
import { TENT_REVIEWS } from "@/data/tentHouseData";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Client Reviews - Chauhan Tent House",
  description:
    "Read genuine reviews from families and institutions who booked Chauhan Tent House in Kasia and Kushinagar.",
  path: "/tent-house/reviews",
});

export default function TentReviewsPage() {
  return (
    <div className="bg-[#fffbeb] py-8 text-[#451a03] sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Client Reviews
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Feedback from families and institutions who booked Chauhan Tent
            House.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {TENT_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm"
            >
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                &ldquo;{rev.comment}&rdquo;
              </p>
              <p className="mt-4 text-sm font-bold text-[#451a03]">
                {rev.author}
              </p>
              <p className="text-xs font-semibold text-[#7f1d1d]">
                {rev.location} • {rev.date}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
