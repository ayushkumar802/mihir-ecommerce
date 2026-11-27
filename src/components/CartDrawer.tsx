"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PRODUCTS, formatCurrency } from "@/data/catalog";
import { useStore } from "./StoreContext";
import { useSwipeDrawer } from "./useSwipeDrawer";

const FREE_SHIPPING_THRESHOLD = 500;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    announce,
  } = useStore();

  const [checkoutDone, setCheckoutDone] = useState(false);

  const {
    dialogRef,
    scrollerRef,
    sheetRef,
    requestClose,
    handleBackdropClick,
  } = useSwipeDrawer({
    isOpen: isCartOpen,
    side: "right",
    onCloseComplete: () => {
      setCheckoutDone(false);
      closeCart();
    },
  });

  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressValue = Math.min(FREE_SHIPPING_THRESHOLD, cartSubtotal);

  const handleCheckout = () => {
    setCheckoutDone(true);
    clearCart();
    announce(
      "Atelier order reservation confirmed. Thank you for exploring Sōlène.",
    );
  };

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer"
      className="drawer-dialog drawer-dialog--right"
      aria-labelledby="cart-drawer-title"
      onClick={handleBackdropClick}
    >
      <div ref={scrollerRef} className="drawer-scroller drawer-scroller--right">
        <div ref={sheetRef} className="drawer-sheet">
          <div className="p-6 border-b border-[rgba(23,21,19,0.12)] flex items-center justify-between gap-4">
            <div>
              <h1
                id="cart-drawer-title"
                className="font-editorial text-2xl font-medium text-[#171513]"
              >
                Your Selection ({cartCount})
              </h1>
              <p className="text-xs text-[#524B43] mt-0.5">
                30-day home acoustic trial included
              </p>
            </div>
            <button
              type="button"
              onClick={requestClose}
              aria-label="Close shopping bag"
              autoFocus
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[rgba(23,21,19,0.16)] bg-[#F7F4EE] text-[#171513] hover:bg-[#EDE8DF] cursor-pointer"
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

          <div className="p-6 overflow-y-auto space-y-6">
            {checkoutDone ? (
              <div className="p-6 rounded-2xl bg-[#F7F4EE] border border-[rgba(23,21,19,0.12)] space-y-3">
                <p className="font-specs text-xs uppercase tracking-[0.14em] text-[#9B4426]">
                  Reservation Confirmed
                </p>
                <h2 className="font-editorial text-2xl text-[#171513]">
                  Your objects are being prepared.
                </h2>
                <p className="text-sm text-[#524B43] leading-relaxed">
                  In a production storefront this step connects to your payment
                  and white-glove courier scheduler. Thank you for previewing
                  Sōlène.
                </p>
                <button
                  type="button"
                  onClick={requestClose}
                  className="mt-2 inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="py-12 text-center space-y-4">
                <p className="font-editorial text-2xl text-[#171513]">
                  Your bag is currently empty.
                </p>
                <p className="text-sm text-[#524B43] max-w-xs mx-auto">
                  Explore Monolith acoustics, cordless travertine lighting, and
                  precision analog vinyl objects.
                </p>
                <a
                  href="#collection"
                  onClick={() => requestClose()}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  Explore Objects
                </a>
              </div>
            ) : (
              <>
                <div className="p-4 rounded-xl bg-[#F7F4EE] border border-[rgba(23,21,19,0.1)] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#524B43]">
                    <span>
                      {amountRemaining === 0
                        ? "Complimentary white-glove delivery unlocked"
                        : `${formatCurrency(amountRemaining)} away from complimentary delivery`}
                    </span>
                    <span className="font-specs font-medium text-[#171513]">
                      {Math.round(
                        (progressValue / FREE_SHIPPING_THRESHOLD) * 100,
                      )}
                      %
                    </span>
                  </div>
                  <progress
                    max={FREE_SHIPPING_THRESHOLD}
                    value={progressValue}
                    aria-label="Progress toward complimentary white-glove delivery"
                    className="w-full h-1.5 accent-[#9B4426] rounded-full overflow-hidden"
                  />
                </div>

                <ul className="space-y-4 list-none m-0 p-0">
                  {cart.map((item) => {
                    const product = PRODUCTS.find(
                      (p) => p.id === item.productId,
                    );
                    if (!product) return null;

                    return (
                      <li
                        key={`${item.productId}-${item.finishId}`}
                        className="flex gap-4 pb-4 border-b border-[rgba(23,21,19,0.1)]"
                      >
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          width={84}
                          height={84}
                          fetchPriority="low"
                          className="w-20 h-20 rounded-xl object-cover bg-[#EDE8DF] shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h2 className="font-medium text-sm text-[#171513]">
                                {product.name}
                              </h2>
                              <p className="text-xs text-[#524B43] mt-0.5">
                                {item.finishName}
                              </p>
                            </div>
                            <span className="font-specs text-sm font-medium text-[#171513]">
                              {formatCurrency(product.price * item.quantity)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3 mt-3">
                            <div className="inline-flex items-center rounded-full border border-[rgba(23,21,19,0.16)] bg-[#F7F4EE]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.finishId,
                                    -1,
                                  )
                                }
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-sm font-medium hover:bg-[#EDE8DF] rounded-l-full cursor-pointer"
                              >
                                −
                              </button>
                              <span className="font-specs px-2.5 text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.finishId,
                                    1,
                                  )
                                }
                                aria-label={`Increase quantity of ${product.name}`}
                                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-sm font-medium hover:bg-[#EDE8DF] rounded-r-full cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                removeItem(item.productId, item.finishId)
                              }
                              aria-label={`Remove ${product.name} in ${item.finishName}`}
                              className="text-xs text-[#524B43] hover:text-[#9E1C13] underline underline-offset-4 min-h-[36px] px-1 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>

          {cart.length > 0 && !checkoutDone && (
            <div className="p-6 border-t border-[rgba(23,21,19,0.12)] bg-[#F7F4EE] space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-[#524B43]">
                  <span>White-Glove Courier</span>
                  <span>
                    {amountRemaining === 0 ? "Complimentary" : "$45"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-[#171513]">
                  <span>Estimated Subtotal</span>
                  <span className="font-specs">
                    {formatCurrency(cartSubtotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full min-h-[48px] rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#9B4426] transition-colors cursor-pointer"
              >
                Reserve Order · {formatCurrency(cartSubtotal)}
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
