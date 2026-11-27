"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PRODUCTS, SPACE_SLIDES } from "@/data/catalog";
import { useStore } from "./StoreContext";

export function SpacesCarousel() {
  const { openQuickView } = useStore();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pendingTargetRef = useRef<number | null>(null);
  const settledIndexRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let nearestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(trackCenter - slideCenter);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIdx = idx;
      }
    });

    return nearestIdx;
  }, []);

  const scrollToSlide = useCallback((targetIndex: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[targetIndex];
    if (!track || !slide) return;

    const targetLeft =
      slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;

    pendingTargetRef.current = targetIndex;
    setActiveIndex(targetIndex);

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "auto",
    });
  }, []);

  const handleStep = (direction: -1 | 1) => {
    const base =
      pendingTargetRef.current !== null
        ? pendingTargetRef.current
        : getNearestSlideIndex();
    const total = SPACE_SLIDES.length;
    const nextIndex = (base + direction + total) % total;
    scrollToSlide(nextIndex);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleSettle = () => {
      const nearest = getNearestSlideIndex();
      pendingTargetRef.current = null;
      setActiveIndex(nearest);

      if (nearest !== settledIndexRef.current) {
        settledIndexRef.current = nearest;
        const slide = SPACE_SLIDES[nearest];
        setStatusMessage(
          `Slide ${nearest + 1} of ${SPACE_SLIDES.length}: ${slide.roomName}, ${slide.city}`,
        );
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null) {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          const nearest = getNearestSlideIndex();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }

      if (!("onscrollend" in window)) {
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = setTimeout(handleSettle, 140);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if ("onscrollend" in window) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [getNearestSlideIndex]);

  return (
    <section
      id="spaces"
      aria-roledescription="carousel"
      aria-label="Spaces featuring Sōlène objects"
      className="py-20 sm:py-28 bg-[#EDE8DF]/75 border-y border-[rgba(23,21,19,0.1)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <p className="font-specs text-xs uppercase tracking-[0.16em] text-[#9B4426]">
              Spatial Monograph
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171513]">
              Inhabited by light &amp; resonance.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous slide"
              className="min-w-[46px] min-h-[46px] px-4 rounded-full border border-[rgba(23,21,19,0.22)] bg-[#FFFDF9] text-[#171513] hover:bg-[#171513] hover:text-[#F7F4EE] transition-colors inline-flex items-center justify-center cursor-pointer"
              style={{ touchAction: "manipulation" }}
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next slide"
              className="min-w-[46px] min-h-[46px] px-4 rounded-full border border-[rgba(23,21,19,0.22)] bg-[#FFFDF9] text-[#171513] hover:bg-[#171513] hover:text-[#F7F4EE] transition-colors inline-flex items-center justify-center cursor-pointer"
              style={{ touchAction: "manipulation" }}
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
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Slides"
          className="carousel-track rounded-3xl"
        >
          {SPACE_SLIDES.map((slide, idx) => {
            const product = PRODUCTS.find(
              (p) => p.id === slide.featuredProductId,
            );
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${SPACE_SLIDES.length}`}
                className="carousel-slide rounded-3xl bg-[#FFFDF9] border border-[rgba(23,21,19,0.1)] overflow-hidden grid md:grid-cols-12 shadow-[0_18px_48px_-28px_rgba(23,21,19,0.28)]"
              >
                <div className="md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[420px] bg-[#EDE8DF]">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    width={1000}
                    height={700}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-specs uppercase tracking-[0.14em] text-[#6C645A]">
                      <span>{slide.city}</span>
                      <span>
                        0{idx + 1} / 0{SPACE_SLIDES.length}
                      </span>
                    </div>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171513] leading-tight">
                      {slide.roomName}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#9B4426] font-semibold">
                      Architecture by {slide.architect}
                    </p>
                    <p className="text-sm text-[#524B43] leading-relaxed">
                      {slide.caption}
                    </p>
                  </div>

                  {product && (
                    <div className="pt-4 border-t border-[rgba(23,21,19,0.1)]">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="min-h-[46px] px-6 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.13em] hover:bg-[#9B4426] transition-colors cursor-pointer"
                      >
                        {slide.featuredProductLabel}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {statusMessage}
        </p>

        <nav
          className="carousel-markers flex items-center justify-center gap-2 mt-6"
          aria-label="Choose a slide"
        >
          {SPACE_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}: ${slide.roomName}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
