"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, Tag, ArrowRight } from "lucide-react";
import { SITE_DATA } from "@/data";
import { useStore } from "@/context/StoreContext";

export default function OffersPage() {
  const { showToast } = useStore();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (id: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedId(id);
    showToast(`Coupon ${code} copied!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
            Special Offers
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Pharmacy Discounts &amp; Promo Codes
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Save on prescription refills, health devices, and seasonal immunity
            essentials at Chauhan Medical Store.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SITE_DATA.offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-xl bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                    {offer.discountText}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Valid till: {offer.validTill}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-slate-900">
                  {offer.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {offer.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2 font-mono text-sm font-bold text-slate-900">
                  <Tag className="h-4 w-4 text-sky-600" />
                  {offer.code}
                </div>
                <button
                  type="button"
                  onClick={() => copyCode(offer.id, offer.code)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
                >
                  {copiedId === offer.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            Shop Eligible Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
