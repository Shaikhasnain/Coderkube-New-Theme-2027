"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToPosition } from "@/lib/smoothScroll";

export interface StoryChapter {
  id: string;
  label: string;
}

interface ScrollProgressProps {
  chapters?: StoryChapter[];
}

const DARK_SECTION_IDS = new Set(["hero", "services", "contact"]);
const SUBDIVISIONS = 3; // 2 intermediate ruler ticks between every chapter

export function ScrollProgress({ chapters = [] }: ScrollProgressProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "");
  const [isOverDark, setIsOverDark] = useState<boolean>(
    chapters[0]?.id === "hero"
  );

  const smoothPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const isOverDarkRef = useRef(isOverDark);

  const rulerItems = useMemo(() => {
    if (chapters.length === 0) return [];
    const totalTicks = (chapters.length - 1) * SUBDIVISIONS + 1;
    return Array.from({ length: totalTicks }, (_, idx) => {
      const isMajor = idx % SUBDIVISIONS === 0;
      const chapterIndex = Math.floor(idx / SUBDIVISIONS);
      return {
        tickIndex: idx,
        normalizedPos: idx / SUBDIVISIONS,
        chapter: isMajor ? chapters[chapterIndex] : undefined,
        chapterIndex: isMajor ? chapterIndex : undefined,
      };
    });
  }, [chapters]);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar) return;

    gsap.set(bar, { scaleX: 0 });
    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  });

  useEffect(() => {
    if (chapters.length === 0) return;

    let rafId = 0;
    let lastActiveId = chapters[0].id;
    let lastDarkState = isOverDarkRef.current;

    const paintTicks = (pos: number, overDark: boolean) => {
      const activeColor = overDark ? "#6f7cff" : "#2a3cff";
      const restRgb = overDark ? "255, 255, 255" : "13, 16, 48";

      rulerItems.forEach((item, idx) => {
        const el = tickRefs.current[idx];
        if (!el) return;

        const dist = Math.abs(item.normalizedPos - pos);
        const wave = Math.exp(-(dist * dist) / 0.24);
        const widthPx = 10 + 22 * wave;
        const heightPx = dist < 0.35 ? 2.5 : 1.5;

        el.style.width = `${widthPx.toFixed(1)}px`;
        el.style.height = `${heightPx}px`;

        if (wave > 0.72) {
          el.style.backgroundColor = activeColor;
          el.style.boxShadow = overDark
            ? "0 0 12px rgba(111, 124, 255, 0.58)"
            : "0 0 10px rgba(42, 60, 255, 0.32)";
        } else {
          const alpha = 0.22 + 0.45 * wave;
          el.style.backgroundColor = `rgba(${restRgb}, ${alpha.toFixed(2)})`;
          el.style.boxShadow = "none";
        }
      });
    };

    const computeScrollMetrics = () => {
      const focusY = window.innerHeight * 0.35;
      const midY = window.innerHeight * 0.5;

      const tops: number[] = [];
      let currentIdx = 0;
      let overDark = false;

      chapters.forEach((chapter, idx) => {
        const el = document.getElementById(chapter.id);
        if (!el) {
          tops.push(idx === 0 ? 0 : tops[idx - 1]);
          return;
        }
        const rect = el.getBoundingClientRect();
        tops.push(rect.top);
        if (rect.top <= focusY) {
          currentIdx = idx;
        }
        if (
          DARK_SECTION_IDS.has(chapter.id) &&
          rect.top <= midY &&
          rect.bottom >= midY
        ) {
          overDark = true;
        }
      });

      if (document.documentElement.getAttribute("data-theme") === "dark") {
        overDark = true;
      }

      let continuousPos = currentIdx;
      if (currentIdx < chapters.length - 1) {
        const curTop = tops[currentIdx];
        const nextTop = tops[currentIdx + 1];
        const span = Math.max(1, nextTop - curTop);
        const frac = Math.max(0, Math.min(1, (focusY - curTop) / span));
        continuousPos = currentIdx + frac;
      }

      targetPosRef.current = continuousPos;
      isOverDarkRef.current = overDark;

      const nextActiveId = chapters[currentIdx]?.id ?? chapters[0].id;
      if (nextActiveId !== lastActiveId) {
        lastActiveId = nextActiveId;
        setActiveId(nextActiveId);
      }
      if (overDark !== lastDarkState) {
        lastDarkState = overDark;
        setIsOverDark(overDark);
      }
    };

    const animateTicks = () => {
      rafId = 0;
      computeScrollMetrics();

      const target = targetPosRef.current;
      const current = smoothPosRef.current;
      const delta = target - current;

      if (prefersReducedMotion() || Math.abs(delta) < 0.002) {
        smoothPosRef.current = target;
        paintTicks(target, isOverDarkRef.current);
        return;
      }

      smoothPosRef.current = current + delta * 0.22;
      paintTicks(smoothPosRef.current, isOverDarkRef.current);
      rafId = window.requestAnimationFrame(animateTicks);
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animateTicks);
      }
    };

    computeScrollMetrics();
    smoothPosRef.current = targetPosRef.current;
    paintTicks(smoothPosRef.current, isOverDarkRef.current);

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });

    const themeObserver = new MutationObserver(scheduleTick);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      themeObserver.disconnect();
    };
  }, [chapters, rulerItems]);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] h-[3px] w-full origin-left bg-[#2a3cff] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />

      {rulerItems.length > 0 && (
        <nav
          aria-label="Page chapters"
          className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-[4px] min-[1280px]:flex"
        >
          {rulerItems.map((item) => {
            if (!item.chapter || item.chapterIndex === undefined) {
              return (
                <span
                  key={`sub-${item.tickIndex}`}
                  aria-hidden="true"
                  className="pointer-events-none flex h-1.5 w-9 items-center justify-end"
                >
                  <span
                    ref={(el) => {
                      tickRefs.current[item.tickIndex] = el;
                    }}
                    className="block h-[1.5px] w-2.5 rounded-full transition-colors duration-200"
                  />
                </span>
              );
            }

            const chapter = item.chapter;
            const chapterIdx = item.chapterIndex;
            const isActive = activeId === chapter.id;

            return (
              <button
                key={chapter.id}
                type="button"
                aria-label={`Jump to ${chapter.label}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveId(chapter.id);
                  scrollToPosition(`#${chapter.id}`, {
                    offset: chapter.id === "hero" ? 0 : -92,
                    duration: prefersReducedMotion() ? 0 : 0.9,
                  });
                }}
                className="group relative flex h-2.5 w-9 cursor-pointer items-center justify-end border-0 bg-transparent p-0"
              >
                <span
                  ref={(el) => {
                    tickRefs.current[item.tickIndex] = el;
                  }}
                  aria-hidden="true"
                  className="block h-[1.5px] w-3 rounded-full transition-colors duration-200 group-hover:!w-7"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[calc(100%+10px)] flex translate-x-1 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11.5px] font-medium text-[var(--ink)] opacity-0 shadow-[0_12px_28px_-10px_rgba(13,16,48,0.22)] transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  <span className="font-display text-[10px] font-bold tabular-nums text-[var(--brand)]">
                    {String(chapterIdx + 1).padStart(2, "0")}
                  </span>
                  <span>{chapter.label}</span>
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
