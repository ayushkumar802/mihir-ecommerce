"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { PRODUCTS, type Product } from "@/data/catalog";

export interface CartItem {
  productId: string;
  finishId: string;
  finishName: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isNavOpen: boolean;
  quickViewProduct: Product | null;
  liveAnnouncement: string;
  openCart: () => void;
  closeCart: () => void;
  openNav: () => void;
  closeNav: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, finishId?: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, finishId: string, delta: number) => void;
  removeItem: (productId: string, finishId: string) => void;
  clearCart: () => void;
  announce: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const INITIAL_CART: CartItem[] = [
  {
    productId: "lumina-orb-02",
    finishId: "terracotta-opal",
    finishName: "Terracotta & Opal Glass",
    quantity: 1,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const announce = useCallback((message: string) => {
    setLiveAnnouncement("");
    requestAnimationFrame(() => {
      setLiveAnnouncement(message);
    });
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openNav = useCallback(() => setIsNavOpen(true), []);
  const closeNav = useCallback(() => setIsNavOpen(false), []);

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const addToCart = useCallback(
    (product: Product, finishId?: string, openDrawer = true) => {
      const selectedFinish =
        product.finishes.find((f) => f.id === finishId) ?? product.finishes[0];

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.finishId === selectedFinish.id,
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + 1,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            finishId: selectedFinish.id,
            finishName: selectedFinish.name,
            quantity: 1,
          },
        ];
      });

      announce(`Added ${product.name} in ${selectedFinish.name} to bag.`);
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [announce],
  );

  const updateQuantity = useCallback(
    (productId: string, finishId: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.finishId === finishId
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const removeItem = useCallback(
    (productId: string, finishId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) =>
        prev.filter(
          (item) =>
            !(item.productId === productId && item.finishId === finishId),
        ),
      );
      if (product) {
        announce(`Removed ${product.name} from bag.`);
      }
    },
    [announce],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isNavOpen,
      quickViewProduct,
      liveAnnouncement,
      openCart,
      closeCart,
      openNav,
      closeNav,
      openQuickView,
      closeQuickView,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      announce,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isNavOpen,
      quickViewProduct,
      liveAnnouncement,
      openCart,
      closeCart,
      openNav,
      closeNav,
      openQuickView,
      closeQuickView,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      announce,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="visually-hidden" aria-live="polite" role="status">
        {liveAnnouncement}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
