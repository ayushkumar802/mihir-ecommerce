"use client";

import { useCallback, useEffect, useRef } from "react";

interface UseSwipeDrawerOptions {
  isOpen: boolean;
  side: "left" | "right";
  onCloseComplete: () => void;
}

/**
 * Coordinates a modal <dialog> scroll-snap swipe drawer with IntersectionObserver
 * state tracking and CSS scroll-timeline / scroll-initial-target fallbacks.
 */
export function useSwipeDrawer({
  isOpen,
  side,
  onCloseComplete,
}: UseSwipeDrawerOptions) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const isClosingRef = useRef(false);
  const isOpeningRef = useRef(false);

  const getClosedLeft = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    return side === "left" ? scroller.offsetWidth : 0;
  }, [side]);

  const getOpenLeft = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    return side === "left" ? 0 : scroller.offsetWidth;
  }, [side]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog?.open || !scroller) return;
    isOpeningRef.current = false;
    isClosingRef.current = true;
    scroller.scrollTo({ left: getClosedLeft(), behavior: "auto" });
  }, [getClosedLeft]);

  // Open the modal dialog and scroll the sheet into view
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (isOpen && !dialog.open) {
      isClosingRef.current = false;
      isOpeningRef.current = true;
      dialog.showModal();

      const openSequence = async () => {
        if (!CSS.supports("scroll-initial-target", "nearest")) {
          scroller.scrollTo({ left: getClosedLeft(), behavior: "instant" });
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
        }
        if (dialog.open) {
          scroller.scrollTo({ left: getOpenLeft(), behavior: "auto" });
        }
      };

      void openSequence();
    } else if (!isOpen && dialog.open && !isClosingRef.current) {
      requestClose();
    }
  }, [isOpen, getClosedLeft, getOpenLeft, requestClose]);

  // IntersectionObserver detects when the sheet has fully left the dialog viewport
  useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !sheet) return;

    const visibleThreshold = Math.max(0.001, 1 / (window.innerWidth || 1000));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio >= 0.5) {
          isOpeningRef.current = false;
        }
        if (
          entry.intersectionRatio < visibleThreshold &&
          dialog.open &&
          !isOpeningRef.current
        ) {
          isClosingRef.current = false;
          dialog.close();
          onCloseComplete();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.5, 1] },
    );

    observer.observe(sheet);
    return () => observer.disconnect();
  }, [onCloseComplete]);

  // Backdrop opacity scroll fallback when animation-timeline: scroll() is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    if (CSS.supports("animation-timeline: scroll()")) return;

    const updateBackdrop = () => {
      const sheetWidth = sheet.offsetWidth || 1;
      const ratio =
        side === "left"
          ? 1 - scroller.scrollLeft / sheetWidth
          : scroller.scrollLeft / sheetWidth;
      dialog.style.setProperty(
        "--drawer-backdrop",
        String(Math.min(1, Math.max(0, ratio))),
      );
    };

    scroller.addEventListener("scroll", updateBackdrop, { passive: true });
    return () => scroller.removeEventListener("scroll", updateBackdrop);
  }, [side]);

  // Handle Escape (cancel event) and native close sync
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        requestClose();
      }
    };

    const handleNativeClose = () => {
      if (isOpen) {
        onCloseComplete();
      }
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleNativeClose);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, [isOpen, onCloseComplete, requestClose]);

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDialogElement>) => {
      if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
        requestClose();
      }
    },
    [requestClose],
  );

  return {
    dialogRef,
    scrollerRef,
    sheetRef,
    requestClose,
    handleBackdropClick,
  };
}
