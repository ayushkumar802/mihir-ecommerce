"use client";

import React from "react";
import { useStore } from "./StoreContext";
import { useSwipeDrawer } from "./useSwipeDrawer";

const NAV_LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#craft", label: "Materiality" },
  { href: "#spaces", label: "Spaces" },
  { href: "#journal", label: "Private Dispatch" },
];

export function SiteHeader() {
  const { cartCount, isNavOpen, openNav, closeNav, openCart } = useStore();

  const {
    dialogRef,
    scrollerRef,
    sheetRef,
    requestClose,
    handleBackdropClick,
  } = useSwipeDrawer({
    isOpen: isNavOpen,
    side: "left",
    onCloseComplete: closeNav,
  });

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="bg-[#171513] text-[#F7F4EE] text-xs tracking-[0.14em] uppercase py-2.5 px-4 text-center">
        <span>
          Complimentary white-glove delivery on orders over $500 · Autumn
          Atelier Release
        </span>
      </div>

      <header className="site-header">
        <div className="site-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openNav}
              aria-label="Open navigation menu"
              aria-expanded={isNavOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[rgba(23,21,19,0.16)] bg-[#FFFDF9] text-[#171513] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="14" y2="17" />
              </svg>
            </button>

            <a
              href="#"
              className="font-editorial text-2xl sm:text-[1.75rem] tracking-[0.18em] uppercase font-medium text-[#171513] no-underline inline-flex items-center min-h-[44px]"
            >
              SŌLÈNE
            </a>
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 list-none m-0 p-0">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium tracking-[0.06em] uppercase text-[#524B43] hover:text-[#171513] transition-colors py-2 inline-flex items-center min-h-[44px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#collection"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#171513] hover:bg-[#EDE8DF] transition-colors"
            >
              Showrooms
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag, ${cartCount} ${
                cartCount === 1 ? "item" : "items"
              }`}
              className="inline-flex items-center gap-2.5 min-h-[44px] px-4 sm:px-5 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#2E2A26] transition-colors cursor-pointer"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              <span>Bag</span>
              <span className="font-specs inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#B85D3B] text-[#FFFDF9] text-[11px]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="drawer-dialog drawer-dialog--left"
        aria-label="Navigation drawer"
        onClick={handleBackdropClick}
      >
        <div ref={scrollerRef} className="drawer-scroller drawer-scroller--left">
          <nav
            ref={sheetRef}
            className="drawer-sheet p-6 sm:p-8"
            aria-label="Mobile"
          >
            <div className="flex items-center justify-between pb-6 border-b border-[rgba(23,21,19,0.12)]">
              <span className="font-editorial text-2xl tracking-[0.18em] uppercase">
                SŌLÈNE
              </span>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close navigation menu"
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

            <ul className="py-8 flex flex-col gap-2 list-none m-0 p-0">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => requestClose()}
                    className="font-editorial text-3xl text-[#171513] hover:text-[#9B4426] py-2.5 flex items-center justify-between border-b border-[rgba(23,21,19,0.08)] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-base font-sans">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-[rgba(23,21,19,0.12)] text-xs text-[#524B43] space-y-2">
              <p className="font-semibold uppercase tracking-[0.12em] text-[#171513]">
                Atelier Studios
              </p>
              <p>Copenhagen · Kyoto · New York</p>
              <p>30-Day Home Acoustic Trial · 5-Year Warranty</p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
