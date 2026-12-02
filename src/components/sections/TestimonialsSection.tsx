"use client";

import { useEffect, useId, useRef, useState } from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const quoteRefs = useRef<(HTMLQuoteElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);
  const hasMountedRef = useRef(false);
  const baseId = useId();

  const active = TESTIMONIALS[index];
  const isPaused = isHoverPaused || isUserPaused;

  useGSAP(
    () => {
      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        quoteRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.set(el, {
            opacity: idx === 0 ? 1 : 0,
            y: 0,
          });
        });
        return;
      }

      const prev = prevIndexRef.current;
      const dir = directionRef.current;
      const reduced = prefersReducedMotion();

      quoteRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx === index) {
          gsap.fromTo(
            el,
            { opacity: 0, y: reduced ? 0 : dir * 16 },
            {
              opacity: 1,
              y: 0,
              duration: reduced ? 0.01 : 0.48,
              delay: reduced ? 0 : 0.06,
              ease: "power3.out",
              overwrite: "auto",
            }
          );
        } else if (idx === prev && prev !== index) {
          gsap.to(el, {
            opacity: 0,
            y: reduced ? 0 : -dir * 12,
            duration: reduced ? 0.01 : 0.28,
            ease: "power2.in",
            overwrite: "auto",
          });
        } else {
          gsap.set(el, { opacity: 0, y: 0 });
        }
      });
    },
    { dependencies: [index], scope: sectionRef }
  );

  useEffect(() => {
    if (prefersReducedMotion() || isPaused) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => {
          prevIndexRef.current = prev;
          directionRef.current = 1;
          return (prev + 1) % TESTIMONIALS.length;
        });
      }
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const selectIndex = (nextIdx: number, dir?: 1 | -1) => {
    setIndex((prev) => {
      const target = (nextIdx + TESTIMONIALS.length) % TESTIMONIALS.length;
      if (target === prev) return prev;
      prevIndexRef.current = prev;
      directionRef.current = dir ?? (target > prev ? 1 : -1);
      return target;
    });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    let dir: 1 | -1 = 1;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % TESTIMONIALS.length;
      dir = 1;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      dir = -1;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
      dir = -1;
    } else if (e.key === "End") {
      e.preventDefault();
      next = TESTIMONIALS.length - 1;
      dir = 1;
    } else {
      return;
    }

    selectIndex(next, dir);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="pb-[120px] pt-0 max-[860px]:pb-20"
    >
      <div className="wrap">
        {/* Consistent Section Header matching Work, Services & Tech Ecosystem */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 max-[860px]:mb-8">
          <div>
            <SectionTag label="What our clients say" className="mt-0" />
            <AnimatedHeading className="font-display m-0 mt-4 text-[clamp(34px,4.5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Trusted by partners
              <br />
              around the world
            </AnimatedHeading>
          </div>

          <div className="theme-surface inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--ink)]">
            <span aria-hidden="true" className="text-sm tracking-[2px] text-[#f5a623]">
              ★★★★★
            </span>
            <span className="h-3.5 w-px bg-[var(--line)]" aria-hidden="true" />
            <span className="text-[var(--mute)]">
              <strong className="font-semibold text-[var(--ink)]">4.9 / 5.0</strong>{" "}
              Verified feedback
            </span>
          </div>
        </div>

        {/* 2-Column Interactive Split Stage */}
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={() => setIsHoverPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsHoverPaused(false);
            }
          }}
          className={`testimonial-stage grid grid-cols-[1.4fr_0.95fr] items-stretch gap-5 max-[980px]:grid-cols-1 ${
            isPaused ? "is-paused" : ""
          }`}
        >
          {/* Left: Featured Spotlight Card with locked quote height */}
          <div
            id={`${baseId}-spotlight`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${index}`}
            style={{
              borderColor: `color-mix(in srgb, ${active.colorStart} 34%, var(--line))`,
            }}
            className="theme-surface relative flex flex-col justify-between overflow-hidden rounded-[28px] border bg-[var(--card)] p-9 shadow-[0_24px_60px_-34px_rgba(20,30,120,0.16)] max-[860px]:rounded-[24px] max-[860px]:p-6"
          >
            {/* Dynamic corner glow */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 96% 6%, color-mix(in srgb, ${active.colorStart} 13%, transparent), transparent 58%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-[background] duration-500"
            />

            {/* Spotlight Card Top Meta */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  style={{
                    color: active.colorStart,
                    borderColor: `color-mix(in srgb, ${active.colorStart} 28%, var(--line))`,
                    backgroundColor: `color-mix(in srgb, ${active.colorStart} 8%, transparent)`,
                  }}
                  className="font-display grid h-10 w-10 place-items-center rounded-full border text-2xl font-extrabold leading-none pt-2 transition-[color,background-color,border-color] duration-300"
                >
                  &ldquo;
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium tabular-nums text-[var(--mute)]">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: active.colorStart }}
                    className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                  />
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(TESTIMONIALS.length).padStart(2, "0")}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--mute)]">
                <span aria-hidden="true" className="text-[11px] tracking-[1px] text-[#f5a623]">
                  ★★★★★
                </span>
                <span>Verified Review</span>
              </span>
            </div>

            {/* Locked-height grid stack: height stays constant across short & long quotes */}
            <div className="relative z-10 my-8 grid items-center max-[860px]:my-6">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === index;
                return (
                  <blockquote
                    key={`${item.author}-${idx}`}
                    ref={(el) => {
                      quoteRefs.current[idx] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`font-display col-start-1 row-start-1 m-0 text-[clamp(20px,2.05vw,28px)] font-medium leading-[1.42] tracking-[-0.02em] text-[var(--ink)] ${
                      isActive
                        ? "relative z-10"
                        : "pointer-events-none select-none"
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                );
              })}
            </div>

            {/* Spotlight Card Footer: Author + Navigation + Pause Control */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  style={{
                    background: `linear-gradient(140deg, ${active.colorStart}, ${active.colorEnd})`,
                  }}
                  className="font-display grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl font-extrabold text-white transition-[background] duration-500"
                >
                  {active.initial}
                </span>
                <div>
                  <b className="font-display block text-lg font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
                    {active.author}
                  </b>
                  <small className="text-sm text-[var(--mute)]">{active.role}</small>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-label={
                    isUserPaused
                      ? "Play testimonial rotation"
                      : "Pause testimonial rotation"
                  }
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-transparent px-3.5 text-xs font-medium text-[var(--mute)] transition-colors hover:border-[var(--brand)] hover:text-[var(--ink)]"
                >
                  <span aria-hidden="true" className="text-[10px] leading-none">
                    {isUserPaused ? "▶" : "❚❚"}
                  </span>
                  <span>{isUserPaused ? "Play" : "Pause"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => selectIndex(index - 1, -1)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(index + 1, 1)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Client Selector Rail */}
          <div
            role="tablist"
            aria-label="Select a client testimonial"
            aria-orientation="vertical"
            className="flex flex-col justify-between gap-3.5"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === index;
              return (
                <button
                  key={`${item.author}-${idx}`}
                  id={`${baseId}-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-spotlight`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  style={
                    isSelected
                      ? {
                          borderColor: `color-mix(in srgb, ${item.colorStart} 50%, var(--line))`,
                        }
                      : undefined
                  }
                  className={`theme-surface group relative flex flex-1 cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border p-5 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 ${
                    isSelected
                      ? "bg-[var(--card)] shadow-[0_20px_48px_-28px_rgba(20,30,120,0.22)]"
                      : "border-[var(--line)] bg-[var(--card)]/70 hover:-translate-y-0.5 hover:border-[var(--mute)]/40 hover:bg-[var(--card)]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        style={{
                          background: `linear-gradient(140deg, ${item.colorStart}, ${item.colorEnd})`,
                        }}
                        className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white transition-transform duration-300 ${
                          isSelected ? "scale-105" : "opacity-85 group-hover:opacity-100"
                        }`}
                      >
                        {item.initial}
                      </span>
                      <div>
                        <b className="font-display block text-[15px] font-semibold leading-tight tracking-[-0.01em] text-[var(--ink)]">
                          {item.author}
                        </b>
                        <small className="block text-xs text-[var(--mute)]">
                          {item.role}
                        </small>
                      </div>
                    </div>

                    <span
                      className={`font-display text-xs font-semibold tabular-nums transition-colors ${
                        isSelected ? "text-[var(--ink)]" : "text-[var(--mute)]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="m-0 mt-3.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--mute)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Auto-advance progress strip on active selector */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--line)]/40"
                  >
                    {isSelected && (
                      <span
                        key={`progress-${index}-${isUserPaused ? "paused" : "live"}`}
                        style={{ backgroundColor: item.colorStart }}
                        className={`testimonial-progress-fill is-active block h-full w-full ${
                          isUserPaused ? "" : "is-running"
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
