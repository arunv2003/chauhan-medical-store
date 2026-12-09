"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { PRODUCTS, SITE_DATA } from "@/data";

interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "info";
}

interface StoreContextValue {
  wishlist: string[];
  location: string;
  isHydrated: boolean;
  wishlistCount: number;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  setLocation: (loc: string) => void;
  showToast: (text: string, type?: "success" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  WISHLIST: "chauhan_medical_wishlist_v1",
  LOCATION: "chauhan_medical_location_v1",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [location, setLocationState] = useState<string>(SITE_DATA.locations[0]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      const savedLoc = localStorage.getItem(STORAGE_KEYS.LOCATION);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedLoc) setLocationState(savedLoc);
    } catch {
      // Ignore storage parse errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist, isHydrated]);

  const showToast = (text: string, type: "success" | "info" = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const exists = wishlist.includes(productId);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`${product ? product.name : "Item"} removed from saved list`, "info");
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`${product ? product.name : "Item"} saved to wishlist`);
    }
  };

  const setLocation = (loc: string) => {
    setLocationState(loc);
    localStorage.setItem(STORAGE_KEYS.LOCATION, loc);
    showToast(`Store area set to ${loc}`, "info");
  };

  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        location,
        isHydrated,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
        setLocation,
        showToast,
      }}
    >
      {children}
      {/* Toast Notifications */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all ${
              t.type === "success" ? "bg-emerald-600" : "bg-sky-700"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            {t.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
