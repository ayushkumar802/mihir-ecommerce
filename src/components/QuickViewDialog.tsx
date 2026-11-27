"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/data/catalog";
import { useStore } from "./StoreContext";

export function QuickViewDialog() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [finishSelection, setFinishSelection] = useState<{
    productId: string;
    finishId: string;
  } | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (quickViewProduct) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [quickViewProduct]);

  // Fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      closeQuickView();
    };
    dialog.addEventListener("close", handleNativeClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleNativeClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeQuickView]);

  const activeFinishId =
    quickViewProduct && finishSelection?.productId === quickViewProduct.id
      ? finishSelection.finishId
      : quickViewProduct?.finishes[0]?.id;

  const activeFinish =
    quickViewProduct?.finishes.find((f) => f.id === activeFinishId) ??
    quickViewProduct?.finishes[0];

  return (
    <dialog
      ref={dialogRef}
      className="quickview-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {quickViewProduct && (
        <div className="grid md:grid-cols-2 overflow-y-auto">
          <div className="bg-[#EDE8DF] relative min-h-[260px] md:min-h-full">
            <Image
              src={quickViewProduct.image}
              alt={quickViewProduct.imageAlt}
              width={800}
              height={800}
              fetchPriority="low"
              className="w-full h-full object-cover"
            />
            <span className="font-specs absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFFDF9]/90 text-[#171513] text-[11px] uppercase tracking-[0.12em]">
              {quickViewProduct.badge}
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-specs text-xs uppercase tracking-[0.14em] text-[#9B4426]">
                    {quickViewProduct.category} · {quickViewProduct.leadTime}
                  </p>
                  <h1
                    id={titleId}
                    className="font-editorial text-3xl sm:text-4xl font-medium text-[#171513] mt-1"
                  >
                    {quickViewProduct.name}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close product details"
                  autoFocus
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[rgba(23,21,19,0.16)] bg-[#F7F4EE] text-[#171513] hover:bg-[#EDE8DF] shrink-0 cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="font-specs text-xl font-medium text-[#171513] mt-3">
                {formatCurrency(quickViewProduct.price)}
              </p>

              <p className="text-sm text-[#524B43] leading-relaxed mt-4">
                {quickViewProduct.description}
              </p>

              <fieldset className="mt-6 border-0 p-0 m-0">
                <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-[#171513] mb-2.5">
                  Finish:{" "}
                  <span className="font-normal text-[#524B43]">
                    {activeFinish?.name}
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {quickViewProduct.finishes.map((finish) => {
                    const checked = finish.id === activeFinish?.id;
                    return (
                      <label
                        key={finish.id}
                        className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-full border text-xs cursor-pointer transition-colors ${
                          checked
                            ? "border-[#171513] bg-[#F7F4EE] font-semibold text-[#171513]"
                            : "border-[rgba(23,21,19,0.16)] bg-transparent text-[#524B43] hover:border-[#171513]"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`quickview-finish-${quickViewProduct.id}`}
                          value={finish.id}
                          checked={checked}
                          onChange={() =>
                            setFinishSelection({
                              productId: quickViewProduct.id,
                              finishId: finish.id,
                            })
                          }
                          className="accent-[#9B4426] w-3.5 h-3.5"
                        />
                        <span
                          aria-hidden="true"
                          className="w-3.5 h-3.5 rounded-full border border-[rgba(23,21,19,0.2)]"
                          style={{ backgroundColor: finish.swatch }}
                        />
                        <span>{finish.name}</span>
                      </label>
                    );
                  })}
                </div>
                {activeFinish && (
                  <p className="text-xs text-[#6C645A] mt-2">
                    {activeFinish.accentNote}
                  </p>
                )}
              </fieldset>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-[rgba(23,21,19,0.12)]">
                {quickViewProduct.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="font-specs text-[11px] uppercase tracking-[0.1em] text-[#6C645A]">
                      {spec.label}
                    </dt>
                    <dd className="text-xs font-medium text-[#171513] mt-0.5">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[rgba(23,21,19,0.12)]">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, activeFinish?.id, true);
                  dialogRef.current?.close();
                }}
                className="flex-1 min-h-[48px] px-6 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#9B4426] transition-colors cursor-pointer"
              >
                Add to Bag — {formatCurrency(quickViewProduct.price)}
              </button>
              <span className="font-specs text-[11px] text-[#6C645A] self-center">
                {quickViewProduct.dimensions}
              </span>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
