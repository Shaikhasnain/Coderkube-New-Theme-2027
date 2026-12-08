"use client";

import { useRef } from "react";
import { TICKER_TEXT } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

const ITEMS = Array.from({ length: 8 }, (_, idx) => idx);

export function TopTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        tweenRef.current = gsap.to(track, {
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
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.resume()}
      className="overflow-hidden whitespace-nowrap bg-[var(--ink)] py-2 text-[13px] text-[var(--bg)]"
    >
      <div
        ref={trackRef}
        className="inline-flex items-center gap-8 pl-8 will-change-transform"
      >
        {ITEMS.map((item) => (
          <span key={item} className="inline-flex items-center gap-8">
            <span>{TICKER_TEXT}</span>
            <span className="opacity-55">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
