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
  Tag,
} from "lucide-react";
import { PRODUCTS } from "@/data";
import { useStore } from "@/context/StoreContext";

const COUPONS: Record<string, number> = {
  CHAUHAN18: 0.18,
  IMMUNE15: 0.15,
  DEVICE25: 0.25,
};

export default function PharmaCartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, showToast } =
    useStore();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const detailedItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const mrpTotal = detailedItems.reduce(
    (sum, i) => sum + i.product.mrp * i.quantity,
    0
  );
  const sellingSubtotal = detailedItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const productSavings = mrpTotal - sellingSubtotal;
  const couponDiscount = appliedCoupon
    ? Math.round(sellingSubtotal * (COUPONS[appliedCoupon] || 0))
    : 0;
  const totalAmount = Math.max(0, sellingSubtotal - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      showToast(`Coupon ${code} applied!`);
    } else {
      showToast("Invalid coupon. Try CHAUHAN18, IMMUNE15, or DEVICE25", "info");
    }
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
          Order Request Saved!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for choosing Chauhan Pharma. Your order summary has been
          saved.
        </p>
        <Link
          href="/pharma/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Chauhan Pharma Cart ({detailedItems.length})
        </h1>

        {detailedItems.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center">
            <ShoppingBag className="mx-auto h-14 w-14 text-slate-300" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Browse medicines, vitamins, and health devices to add items.
            </p>
            <Link
              href="/pharma/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
            >
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {detailedItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-20 w-20 rounded-xl border border-slate-100 object-cover"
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
                      <div className="mt-1.5 flex items-baseline gap-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          ₹{product.price}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.mrp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-2 text-slate-700"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-2 text-slate-700"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="w-20 text-right text-sm font-extrabold text-slate-900">
                      ₹{product.price * quantity}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Bill Summary
                </h2>
                <form onSubmit={handleApplyCoupon} className="mt-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon (CHAUHAN18)"
                      className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-xs font-semibold uppercase outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
                  >
                    Apply
                  </button>
                </form>

                <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Total MRP</span>
                    <span>₹{mrpTotal}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span>-₹{productSavings}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Coupon ({appliedCoupon})</span>
                      <span>-₹{couponDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-slate-900">
                    <span>Total</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setOrderPlaced(true);
                  }}
                  className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  Confirm Order Summary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
