"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  LayersIcon,
  PauseIcon,
  PlayIcon,
} from "@animateicons/react/lucide";
import { TESTIMONIALS, type TestimonialItem } from "@/data/testimonials";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({
  testimonials = TESTIMONIALS,
}: TestimonialsSectionProps) {
  const items = testimonials;
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [isStackHovered, setIsStackHovered] = useState(false);
  const [isSectionPaused, setIsSectionPaused] = useState(false);
  const [isPinnedExpanded, setIsPinnedExpanded] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const toastTrayRef = useRef<HTMLDivElement>(null);
  const quoteRefs = useRef<(HTMLQuoteElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);
  const hasMountedRef = useRef(false);
  const baseId = useId();

  const activeIndex = count > 0 ? Math.min(index, count - 1) : 0;
  const active = items[activeIndex];
  const isFanned = isStackHovered || isPinnedExpanded;
  const isAutoPaused = isSectionPaused || isUserPaused || isPinnedExpanded;

  useEffect(() => {
    if (!isFanned && toastTrayRef.current && toastTrayRef.current.scrollTop > 0) {
      toastTrayRef.current.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }, [isFanned]);

  useGSAP(
    () => {
      if (count === 0) return;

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
        if (idx === activeIndex) {
          gsap.fromTo(
            el,
            { opacity: 0, y: reduced ? 0 : dir * 14 },
            {
              opacity: 1,
              y: 0,
              duration: reduced ? 0.01 : 0.45,
              delay: reduced ? 0 : 0.05,
              ease: "power3.out",
              overwrite: "auto",
            }
          );
        } else if (idx === prev && prev !== activeIndex) {
          gsap.to(el, {
            opacity: 0,
            y: reduced ? 0 : -dir * 10,
            duration: reduced ? 0.01 : 0.25,
            ease: "power2.in",
            overwrite: "auto",
          });
        } else {
          gsap.set(el, { opacity: 0, y: 0 });
        }
      });
    },
    { dependencies: [activeIndex, count], scope: sectionRef }
  );

  useEffect(() => {
    if (count <= 1 || prefersReducedMotion() || isAutoPaused) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => {
          prevIndexRef.current = prev;
          directionRef.current = 1;
          return (prev + 1) % count;
        });
      }
    }, 8000);
    return () => clearInterval(timer);
  }, [count, isAutoPaused]);

  if (count === 0 || !active) return null;

  const selectIndex = (nextIdx: number, dir?: 1 | -1) => {
    setIndex((prev) => {
      const target = (nextIdx + count) % count;
      if (target === prev) return prev;
      prevIndexRef.current = prev;
      directionRef.current = dir ?? (target > prev ? 1 : -1);
      return target;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    let dir: 1 | -1 = 1;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % count;
      dir = 1;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + count) % count;
      dir = -1;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
      dir = -1;
    } else if (e.key === "End") {
      e.preventDefault();
      next = count - 1;
      dir = 1;
    } else {
      return;
    }

    selectIndex(next, dir);
    if (isFanned && toastTrayRef.current && window.innerWidth > 960) {
      toastTrayRef.current.scrollTo({
        top: Math.max(0, next * 134 - 180),
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
    document.getElementById(`${baseId}-toast-${next}`)?.focus({ preventScroll: isFanned });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="pb-[var(--section-py)] pt-0"
    >
      <div className="wrap">
        <div
          onMouseEnter={() => setIsSectionPaused(true)}
          onMouseLeave={() => setIsSectionPaused(false)}
          onFocusCapture={() => setIsSectionPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsSectionPaused(false);
            }
          }}
          className={`testimonial-stage split-stage items-center ${
            isAutoPaused ? "is-paused" : ""
          }`}
        >
          {/* Left Column: Editorial Heading, Active Full Quote & Controls */}
          <div className="flex flex-col justify-between">
            <div>
              <SectionTag label="What our clients say" className="mt-0" />
              <AnimatedHeading className="type-section-title m-0 mt-4">
                Verified words from our partners
              </AnimatedHeading>

              {/* Locked-height full quote highlight synced with the active toast */}
              <div
                id={`${baseId}-spotlight`}
                role="tabpanel"
                aria-labelledby={`${baseId}-toast-${activeIndex}`}
                style={{
                  borderColor: active.colorStart,
                }}
                className="mt-8 border-l-2 pl-5 transition-[border-color] duration-300"
              >
                <div className="grid items-center">
                  {items.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <blockquote
                        key={`${item.author}-${idx}`}
                        ref={(el) => {
                          quoteRefs.current[idx] = el;
                        }}
                        aria-hidden={!isCurrent}
                        className={`font-display col-start-1 row-start-1 m-0 text-[clamp(18px,1.75vw,23px)] font-medium leading-[1.45] tracking-[-0.015em] text-[var(--ink)] ${
                          isCurrent
                            ? "relative z-10"
                            : "pointer-events-none select-none"
                        }`}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                  <strong className="font-display font-semibold text-[var(--ink)]">
                    {active.author}
                  </strong>
                  <span aria-hidden="true" className="text-[var(--line)]">
                    /
                  </span>
                  <span className="text-[var(--mute)]">
                    {active.position}, {active.company}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            {count > 1 && (
              <div className="mt-9 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex - 1, -1)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_12px_26px_-10px_rgba(13,16,48,0.18)] transition-[transform,background-color,color,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_16px_32px_-8px_rgba(42,60,255,0.4)]"
                >
                  <ArrowUpIcon size={16} aria-hidden="true" className="inline-flex" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex + 1, 1)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_12px_26px_-10px_rgba(13,16,48,0.18)] transition-[transform,background-color,color,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_16px_32px_-8px_rgba(42,60,255,0.4)]"
                >
                  <ArrowDownIcon size={16} aria-hidden="true" className="inline-flex" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPinnedExpanded((prev) => !prev)}
                  className={`hidden h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-medium shadow-[0_12px_26px_-10px_rgba(13,16,48,0.16)] transition-[transform,background-color,color,border-color,box-shadow] duration-250 hover:-translate-y-0.5 min-[961px]:inline-flex ${
                    isPinnedExpanded
                      ? "border-[var(--brand)] bg-[var(--soft)] text-[var(--ink)]"
                      : "border-[var(--line)] bg-[var(--card)] text-[var(--mute)] hover:border-[var(--brand)] hover:text-[var(--ink)]"
                  }`}
                >
                  <LayersIcon size={14} aria-hidden="true" className="inline-flex" />
                  <span>{isPinnedExpanded ? "Collapse stack" : "Fan out stack"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-label={
                    isUserPaused
                      ? "Play testimonial rotation"
                      : "Pause testimonial rotation"
                  }
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--mute)] shadow-[0_12px_26px_-10px_rgba(13,16,48,0.16)] transition-[transform,border-color,color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--ink)]"
                >
                  {isUserPaused ? (
                    <PlayIcon size={14} aria-hidden="true" className="inline-flex" />
                  ) : (
                    <PauseIcon size={14} aria-hidden="true" className="inline-flex" />
                  )}
                </button>

                <span className="ml-1 text-xs font-medium tabular-nums text-[var(--mute)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Layered Toast Notification Stack (scrollable tray when fanned out) */}
          <div className="relative">
            <div
              ref={toastTrayRef}
              data-lenis-prevent
              onMouseEnter={() => {
                if (supportsHover()) setIsStackHovered(true);
              }}
              onMouseLeave={() => {
                if (supportsHover()) setIsStackHovered(false);
              }}
              className={`toast-tray-scroll h-[540px] max-[960px]:h-auto ${
                isFanned
                  ? "min-[961px]:overflow-y-auto min-[961px]:overscroll-contain min-[961px]:pr-2"
                  : "min-[961px]:overflow-hidden"
              }`}
            >
              <div
                role="tablist"
                aria-label="Layered client testimonials"
                aria-orientation="vertical"
                style={
                  isFanned
                    ? { minHeight: `${Math.max(540, count * 134 - 8)}px` }
                    : undefined
                }
                className="relative h-full max-[960px]:flex max-[960px]:h-auto max-[960px]:flex-col max-[960px]:gap-3.5"
              >
                {items.map((item, idx) => {
                  const slot = (idx - activeIndex + count) % count;
                  const isFront = slot === 0;
                  const isVisibleLayer = slot < 4;
                  const isActiveHighlighted = isFanned ? idx === activeIndex : isFront;

                  // Desktop stacked vs fanned-out transforms via CSS custom properties
                  const ty = isFanned
                    ? idx * 134
                    : isVisibleLayer
                      ? 114 + slot * 24
                      : 186;
                  const ts = isFanned
                    ? 1
                    : isVisibleLayer
                      ? Math.max(0.86, 1 - slot * 0.042)
                      : 0.83;
                  const to = isFanned || isVisibleLayer ? 1 : 0;
                  const tz = isFanned
                    ? idx === activeIndex
                      ? 40
                      : 20 + idx
                    : isVisibleLayer
                      ? 40 - slot * 10
                      : 1;

                  // Subtle surface tint on rear stacked cards for crisp card-on-card separation
                  const stackedTint =
                    !isFanned && slot > 0
                      ? `color-mix(in srgb, var(--soft) ${Math.min(55, slot * 18)}%, var(--card))`
                      : "var(--card)";

                  return (
                    <button
                      key={`${item.author}-${idx}`}
                      id={`${baseId}-toast-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isFront}
                      aria-controls={`${baseId}-spotlight`}
                      tabIndex={isFront ? 0 : -1}
                      onClick={() => selectIndex(idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      style={
                        {
                          "--ty": `${ty}px`,
                          "--ts": ts,
                          "--to": to,
                          "--tz": tz,
                          backgroundColor: stackedTint,
                          borderColor: isActiveHighlighted
                            ? `color-mix(in srgb, ${item.colorStart} 45%, var(--line))`
                            : "var(--line)",
                        } as React.CSSProperties
                      }
                      className={`toast-stack-card theme-surface group flex min-h-[122px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border px-6 py-4 text-left max-[960px]:relative ${
                        !isFanned && !isVisibleLayer
                          ? "min-[961px]:pointer-events-none"
                          : ""
                      } ${
                        isActiveHighlighted
                          ? "shadow-[0_26px_60px_-20px_rgba(13,16,48,0.2)]"
                          : "shadow-[0_14px_32px_-18px_rgba(13,16,48,0.12)] hover:border-[var(--brand)]/45"
                      }`}
                    >
                      {/* Subtle ambient corner glow on active/highlighted toast */}
                      <span
                        aria-hidden="true"
                        style={{
                          background: `radial-gradient(circle at 96% 8%, color-mix(in srgb, ${item.colorStart} 14%, transparent), transparent 56%)`,
                        }}
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                          isActiveHighlighted ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Inner toast content fades cleanly on rear stacked cards so edges stay razor crisp */}
                      <div
                        className={`relative z-10 flex w-full flex-col justify-between gap-3 transition-opacity duration-300 ${
                          isFanned || isFront
                            ? "opacity-100"
                            : "opacity-20 max-[960px]:opacity-100"
                        }`}
                      >
                        {/* Toast Header: Squircle Avatar, Name + Position · Company, Rating */}
                        <div className="flex w-full items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span
                              aria-hidden="true"
                              style={{
                                background: `linear-gradient(135deg, ${item.colorStart}, ${item.colorEnd})`,
                              }}
                              className="font-display relative grid h-10 w-10 shrink-0 place-items-center rounded-[13px] text-sm font-extrabold text-white shadow-[0_6px_14px_-4px_rgba(13,16,48,0.28)]"
                            >
                              {item.initial}
                              <span
                                style={{ backgroundColor: item.colorStart }}
                                className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border-2 border-[var(--card)] text-white"
                              >
                                <CheckIcon size={9} aria-hidden="true" className="inline-flex" />
                              </span>
                            </span>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <b className="font-display truncate text-[15.5px] font-bold leading-tight tracking-[-0.01em] text-[var(--ink)]">
                                  {item.author}
                                </b>
                                <span
                                  aria-hidden="true"
                                  style={{ backgroundColor: item.colorStart }}
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-opacity ${
                                    isActiveHighlighted ? "opacity-100" : "opacity-0"
                                  }`}
                                />
                              </div>
                              <small className="mt-0.5 block truncate text-[12.5px] text-[var(--mute)]">
                                <span className="font-medium text-[var(--ink)]/75">
                                  {item.position}
                                </span>
                                <span aria-hidden="true" className="mx-1.5 opacity-45">
                                  ·
                                </span>
                                <span>{item.company}</span>
                              </small>
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-0.5">
                            <span
                              aria-label={`${item.rating} out of 5 stars`}
                              className="text-[11px] leading-none tracking-[1.5px] text-[#f5a623]"
                            >
                              ★★★★★
                            </span>
                            <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--mute)]">
                              {String(idx + 1).padStart(2, "0")} · {item.rating}
                            </span>
                          </div>
                        </div>

                        {/* Toast Body: Clean accented quote excerpt */}
                        <p
                          style={{
                            borderColor: isActiveHighlighted
                              ? `color-mix(in srgb, ${item.colorStart} 55%, transparent)`
                              : "var(--line)",
                          }}
                          className="m-0 line-clamp-2 border-l-2 pl-3 text-[14px] leading-[1.48] text-[var(--ink)]/85 transition-[border-color] duration-300"
                        >
                          &ldquo;{item.excerpt}&rdquo;
                        </p>
                      </div>

                      {/* Auto-cycle progress bar along active toast bottom */}
                      {isFront && count > 1 && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--line)]/35"
                        >
                          <span
                            key={`toast-progress-${activeIndex}-${isAutoPaused ? "paused" : "live"}`}
                            style={{ backgroundColor: item.colorStart }}
                            className={`testimonial-progress-fill is-active block h-full w-full ${
                              isAutoPaused ? "" : "is-running"
                            }`}
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="m-0 mt-2 text-center text-xs text-[var(--mute)] max-[960px]:hidden">
              {count > 4
                ? `Hover cards to fan out & scroll all ${count} · Click any toast to feature`
                : "Hover cards to fan out · Click any toast to bring it forward"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
