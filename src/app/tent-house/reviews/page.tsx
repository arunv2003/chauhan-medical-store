import { Star } from "lucide-react";
import { TENT_REVIEWS } from "@/data/tentHouseData";

export default function TentReviewsPage() {
  return (
    <div className="bg-[#fffbeb] py-12 text-[#451a03] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-[#7f1d1d] px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
            Client Feedback
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Chauhan Tent House Customer Reviews
          </h1>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TENT_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm"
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
