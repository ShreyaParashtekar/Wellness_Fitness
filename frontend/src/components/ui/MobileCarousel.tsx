"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCarouselProps {
  children: React.ReactNode;
  itemCount: number;
  desktopGridClassName?: string;
  darkControls?: boolean;
  ariaLabel?: string;
}

export function MobileCarousel({
  children,
  itemCount,
  desktopGridClassName = "md:grid md:grid-cols-3 md:gap-6",
  darkControls = false,
  ariaLabel = "Swipeable cards",
}: MobileCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || itemCount <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const nextIdx = Math.round(ratio * (itemCount - 1));
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(itemCount - 1, idx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - 16, behavior: "smooth" });
      setActiveIndex(clamped);
    }
  };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        aria-label={ariaLabel}
        className={`no-scrollbar flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:overflow-visible md:pb-0 ${desktopGridClassName}`}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className="mt-4 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: itemCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx
                    ? darkControls
                      ? "w-6 bg-[#D8B58A]"
                      : "w-6 bg-[#244D3D]"
                    : darkControls
                    ? "w-2 bg-white/30"
                    : "w-2 bg-[#244D3D]/25"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition disabled:opacity-35 ${
                darkControls
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-[#244D3D]/20 bg-white text-[#244D3D]"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === itemCount - 1}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition disabled:opacity-35 ${
                darkControls
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-[#244D3D]/20 bg-white text-[#244D3D]"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
