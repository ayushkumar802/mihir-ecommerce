"use client";

import React from "react";
import { HERO_PRODUCT_ID, PRODUCTS, formatCurrency } from "@/data/catalog";
import { useStore } from "./StoreContext";

export function HeroActions() {
  const { addToCart, openQuickView } = useStore();
  const flagship =
    PRODUCTS.find((p) => p.id === HERO_PRODUCT_ID) ?? PRODUCTS[0];

  return (
    <div className="flex flex-wrap items-center gap-3.5 pt-2">
      <button
        type="button"
        onClick={() => addToCart(flagship, flagship.finishes[0].id, true)}
        className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#9B4426] transition-colors cursor-pointer"
      >
        Acquire Monolith 01 · {formatCurrency(flagship.price)}
      </button>

      <button
        type="button"
        onClick={() => openQuickView(flagship)}
        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-[rgba(23,21,19,0.24)] bg-[#FFFDF9]/80 text-[#171513] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
      >
        Inspect Finishes &amp; Specs
      </button>
    </div>
  );
}
