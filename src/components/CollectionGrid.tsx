"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { PRODUCTS, formatCurrency, type Product } from "@/data/catalog";
import { useStore } from "./StoreContext";

type CategoryFilter = "All" | Product["category"];

const CATEGORIES: CategoryFilter[] = ["All", "Audio", "Lighting", "Vinyl"];

export function CollectionGrid() {
  const { addToCart, openQuickView } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedFinishes, setSelectedFinishes] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.finishes[0].id])),
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleFinishSelect = (productId: string, finishId: string) => {
    setSelectedFinishes((prev) => ({ ...prev, [productId]: finishId }));
  };

  return (
    <section
      id="collection"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[rgba(23,21,19,0.12)]">
        <div className="space-y-3 max-w-xl">
          <p className="font-specs text-xs uppercase tracking-[0.16em] text-[#9B4426]">
            Autumn Atelier 2026
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171513]">
            Objects built for quiet rooms.
          </h2>
          <p className="text-sm sm:text-base text-[#524B43] leading-relaxed">
            Limited-run architectural instruments shaped from honed travertine,
            spun terracotta aluminum, and oiled walnut.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter collection by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] px-5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#171513] text-[#F7F4EE]"
                    : "bg-[#EDE8DF] text-[#524B43] hover:text-[#171513] hover:bg-[#E2DBD0]"
                }`}
              >
                {category === "All" ? "All Objects" : category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredProducts.map((product) => {
          const currentFinishId =
            selectedFinishes[product.id] ?? product.finishes[0].id;
          const currentFinish =
            product.finishes.find((f) => f.id === currentFinishId) ??
            product.finishes[0];

          return (
            <article
              key={product.id}
              data-reveal
              className="product-card product-card-container group rounded-3xl bg-[#FFFDF9] border border-[rgba(23,21,19,0.1)] overflow-hidden flex flex-col justify-between shadow-[0_14px_40px_-24px_rgba(23,21,19,0.22)]"
            >
              <div>
                <div className="product-card-media relative aspect-square bg-[#EDE8DF] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="font-specs px-3 py-1 rounded-full bg-[#FFFDF9]/92 text-[#171513] text-[11px] uppercase tracking-[0.12em]">
                      {product.badge}
                    </span>
                    <span className="font-specs px-3 py-1 rounded-full bg-[#171513]/85 text-[#F7F4EE] text-[11px] uppercase tracking-[0.12em]">
                      {product.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171513]">
                        {product.name}
                      </h3>
                      <p className="text-sm text-[#524B43] mt-1 leading-relaxed">
                        {product.tagline}
                      </p>
                    </div>
                    <p className="font-specs text-lg font-medium text-[#171513] shrink-0">
                      {formatCurrency(product.price)}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-2"
                      role="group"
                      aria-label={`Select finish for ${product.name}`}
                    >
                      {product.finishes.map((finish) => {
                        const isSelected = finish.id === currentFinish.id;
                        return (
                          <button
                            key={finish.id}
                            type="button"
                            aria-label={`${finish.name} finish`}
                            aria-pressed={isSelected}
                            onClick={() =>
                              handleFinishSelect(product.id, finish.id)
                            }
                            className={`w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer transition-transform ${
                              isSelected
                                ? "border-[#171513] scale-110 ring-2 ring-[#9B4426]/30"
                                : "border-[rgba(23,21,19,0.22)] hover:scale-105"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="w-5 h-5 rounded-full"
                              style={{ backgroundColor: finish.swatch }}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <span className="text-xs text-[#6C645A]">
                      {currentFinish.name}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <div className="product-card-actions grid grid-cols-1 gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(product, currentFinish.id, true)}
                    aria-label={`Add ${product.name} in ${currentFinish.name} to bag`}
                    className="min-h-[46px] px-6 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.13em] hover:bg-[#9B4426] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    aria-label={`Quick view ${product.name}`}
                    className="min-h-[46px] px-5 rounded-full border border-[rgba(23,21,19,0.2)] bg-[#F7F4EE] text-[#171513] text-xs font-semibold uppercase tracking-[0.13em] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
                  >
                    Quick View
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
