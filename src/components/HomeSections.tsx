"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Copy, Check } from "lucide-react";
import { CATEGORIES, SITE_DATA } from "@/data";
import { useStore } from "@/context/StoreContext";
import ImageWithSkeleton from "@/components/shared/ImageWithSkeleton";
import { submitEnquiry } from "@/lib/submitEnquiry";

const CATEGORY_GROUPS = [
  "All (22)",
  "Medicines",
  "Wellness & Care",
  "Devices & First Aid",
  "Personal & Baby",
] as const;

export function CategoryBrowser() {
  const [group, setGroup] = useState<string>("All (22)");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    group === "All (22)"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.group === group);

  const visible = showAll || group !== "All (22)" ? filtered : filtered.slice(0, 12);

  return (
    <section id="categories" className="bg-slate-50/70 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Shop by Categories
          </h2>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  group === g
                    ? "bg-sky-700 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visible.map((cat) => (
            <Link
              key={cat.id}
              href={`/pharma/products?category=${cat.id}`}
              className="group flex flex-col items-center rounded-lg border border-slate-200 bg-white p-3 text-center transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-50">
                <ImageWithSkeleton
                  src={cat.image}
                  alt={cat.name}
                  width={300}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-xs font-semibold text-slate-800 group-hover:text-emerald-700 sm:text-sm">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>

        {group === "All (22)" && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              {showAll ? "Show Fewer Categories" : `View All ${CATEGORIES.length} Categories`}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function OffersStrip() {
  const { showToast } = useStore();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedId(id);
    showToast(`Coupon ${code} copied!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Exclusive Pharmacy Deals
            </h2>
          </div>
          <Link
            href="/offers"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
          >
            View All Offers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                <span className="inline-block rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-extrabold text-white">
                  {offer.discountText}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {offer.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {offer.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-800">
                  {offer.code}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(offer.id, offer.code)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-800"
                >
                  {copiedId === offer.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        enquiryType: "Newsletter Subscription",
        email: email.trim(),
        serviceOrProduct: "Health Tips & Pharmacy Offers",
        message: "Visitor subscribed to newsletter updates.",
        website: honeypot,
      });
      setSubscribed(true);
      setEmail("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Subscription failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-sky-900 py-10 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-white/10">
          <Mail className="h-6 w-6 text-emerald-300" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
          Subscribe for Health Tips &amp; Pharmacy Offers
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-sky-100">
          Get seasonal wellness advice, medicine discount alerts, and store
          updates from Chauhan Medical Store, Paremnagar, Kasia.
        </p>

        {subscribed ? (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow">
            <CheckCircle2 className="h-5 w-5" />
            Thank you for subscribing to Chauhan Medical Store updates!
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 rounded-xl border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-400"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}
        {error && !subscribed && (
          <p className="mt-3 text-xs font-semibold text-rose-200">{error}</p>
        )}
      </div>
    </section>
  );
}
