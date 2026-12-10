"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { CartItem } from "@/types";
import { PRODUCTS, SITE_DATA } from "@/data";

interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "info";
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  location: string;
  isHydrated: boolean;
  cartCount: number;
  wishlistCount: number;
  addToCart: (productId: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string) => void;
  setLocation: (loc: string) => void;
  showToast: (text: string, type?: "success" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  CART: "chauhan_pharma_cart_v1",
  WISHLIST: "chauhan_pharma_wishlist_v1",
  LOCATION: "chauhan_group_location_v1",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [location, setLocationState] = useState<string>(SITE_DATA.locations[0]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
      const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      const savedLoc = localStorage.getItem(STORAGE_KEYS.LOCATION);
      if (savedCart) setCart(JSON.parse(savedCart));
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
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart, isHydrated]);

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

  const addToCart = (productId: string, qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    showToast(`${product ? product.name : "Item"} added to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast("Removed from cart", "info");
  };

  const updateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const exists = wishlist.includes(productId);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`${product ? product.name : "Item"} removed from wishlist`, "info");
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`${product ? product.name : "Item"} saved to wishlist`);
    }
  };

  const moveWishlistToCart = (productId: string) => {
    addToCart(productId, 1);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const setLocation = (loc: string) => {
    setLocationState(loc);
    localStorage.setItem(STORAGE_KEYS.LOCATION, loc);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        location,
        isHydrated,
        cartCount,
        wishlistCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        setLocation,
        showToast,
      }}
    >
      {children}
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
