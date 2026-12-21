"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { PRODUCTS } from "@/data";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { useStore } from "@/context/StoreContext";

export default function PharmaCartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const detailedItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const totalUnits = detailedItems.reduce((sum, i) => sum + i.quantity, 0);

  const whatsappSummary = encodeURIComponent(
    `Hello Chauhan Pharma, I would like to enquire about:\n` +
      detailedItems
        .map((i) => `- ${i.product.name} (${i.product.packSize}) x ${i.quantity}`)
        .join("\n")
  );

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Medicine List Saved
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for choosing Chauhan Pharma. Visit our counter in
          Paremnagar, Kasia, or message us on WhatsApp to confirm availability.
        </p>
        <Link
          href="/pharma/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
        >
          Browse More Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Selected Medicines ({detailedItems.length})
        </h1>

        {detailedItems.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <ShoppingBag className="mx-auto h-14 w-14 text-slate-300" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Browse medicines, vitamins, and health devices to add items.
            </p>
            <Link
              href="/pharma/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
            >
              Continue Browsing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {detailedItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-20 w-20 rounded-lg border border-slate-100 object-cover"
                    />
                    <div>
                      <Link
                        href={`/pharma/products/${product.slug}`}
                        className="text-sm font-bold text-slate-900 hover:text-sky-700"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {product.brand} • {product.packSize}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-2 text-slate-700"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-2 text-slate-700"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                  Enquiry Summary
                </h2>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Distinct Products</span>
                    <span className="font-semibold text-slate-900">
                      {detailedItems.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Quantity</span>
                    <span className="font-semibold text-slate-900">
                      {totalUnits}
                    </span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${GROUP_CONTACT.pharma.whatsappNumber}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setOrderPlaced(true);
                  }}
                  className="mt-3 w-full rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Clear &amp; Save Summary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
