"use client";

import { useRef } from "react";
import { TICKER_TEXT } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

const ITEMS = Array.from({ length: 8 }, (_, idx) => idx);

export function TopTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(track, {
          xPercent: -50,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      id="top"
      ref={containerRef}
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap bg-[var(--ink)] py-2 text-[13px] text-[var(--bg)]"
    >
      <div
        ref={trackRef}
        className="inline-flex gap-14 pl-14 will-change-transform"
      >
        {ITEMS.map((item) => (
          <span key={item}>{TICKER_TEXT}</span>
        ))}
      </div>
    </div>
  );
}

