"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ChapterBridgeProps {
  leftLabel: string;
  rightLabel: string;
}

export function ChapterBridge({ leftLabel, rightLabel }: ChapterBridgeProps) {
  const bridgeRef = useRef<HTMLDivElement>(null);
  const traceRef = useRef<HTMLSpanElement>(null);
  const glyphRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const bridge = bridgeRef.current;
      const trace = traceRef.current;
      const glyph = glyphRef.current;
      if (!bridge || !trace || !glyph) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          trace,
          { scaleX: 0.08, opacity: 0.35 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: bridge,
              start: "top 90%",
              end: "top 35%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          glyph,
          { rotate: 0 },
          {
            rotate: 180,
            ease: "none",
            scrollTrigger: {
              trigger: bridge,
              start: "top 90%",
              end: "top 35%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: bridgeRef }
  );

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="wrap py-9 max-[860px]:py-6"
    >
      <div className="relative flex items-center justify-center">
        {/* Base horizontal divider */}
        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--line)]" />

        {/* Scroll-scrubbed brand energy line */}
        <span
          ref={traceRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-center bg-gradient-to-r from-transparent via-[var(--brand)] to-transparent will-change-transform"
        />

        {/* Centered floating chapter medallion */}
        <div className="theme-surface relative z-10 inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 shadow-[0_14px_34px_-18px_rgba(13,16,48,0.2)]">
          <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--mute)]">
            {leftLabel}
          </span>

          <span
            ref={glyphRef}
            className="grid h-6 w-6 place-items-center rounded-full bg-[var(--soft)] font-display text-xs font-bold leading-none text-[var(--brand)] will-change-transform"
          >
            ✳
          </span>

          <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
            {rightLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

