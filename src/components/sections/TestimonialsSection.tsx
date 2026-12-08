"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PauseIcon,
  PlayIcon,
} from "@animateicons/react/lucide";
import { GLOBAL_CLIENTS } from "@/data/site";
import { TESTIMONIALS, type TestimonialItem } from "@/data/testimonials";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

const PARTNER_STRIP = GLOBAL_CLIENTS.slice(0, 8);

function shortCompanyWordmark(item: TestimonialItem): string {
  const firstWord = item.company.split(/[\s·&]+/)[0] ?? item.rating;
  if (firstWord.toLowerCase() === "verified") return `★ ${item.rating}`;
  return firstWord.toUpperCase();
}

export function TestimonialsSection({
  testimonials = TESTIMONIALS,
}: TestimonialsSectionProps) {
  const items = testimonials;
  const count = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const targetXRef = useRef(0);
  const currentXRef = useRef(0);
  const maxPanRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const isSlidingRef = useRef(false);
  const gsapProxyRef = useRef({ x: 0 });

  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startTargetX: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: 0,
    lockedHorizontal: false,
  });

  const isAutoPaused = !isInView || isHoverPaused || isUserPaused || isDragging;

  const stopMotion = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    gsap.killTweensOf(gsapProxyRef.current);
    isSlidingRef.current = false;
  }, []);

  const applyTrackX = useCallback((x: number) => {
    currentXRef.current = x;
    gsapProxyRef.current.x = x;
    const track = trackRef.current;
    if (track) {
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    }
  }, []);

  const measureBounds = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return 0;

    const maxPan = Math.max(0, track.scrollWidth - viewport.clientWidth);
    maxPanRef.current = maxPan;
    targetXRef.current = Math.max(-maxPan, Math.min(0, targetXRef.current));
    return maxPan;
  }, []);

  const ensureDragRaf = useCallback(() => {
    if (rafRef.current !== null) return;

    const step = () => {
      const target = targetXRef.current;
      const current = currentXRef.current;
      const diff = target - current;
      const reduced = prefersReducedMotion();

      if (reduced || Math.abs(diff) < 0.25) {
        applyTrackX(target);
        rafRef.current = null;
        return;
      }

      const ease = dragStateRef.current.active ? 0.36 : 0.14;
      applyTrackX(current + diff * ease);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyTrackX]);

  const panToCard = useCallback(
    (idx: number) => {
      const viewport = viewportRef.current;
      const card = cardRefs.current[idx];
      if (!viewport || !card) return;

      const maxPan = measureBounds();
      const clampedX = Math.max(-maxPan, Math.min(0, -card.offsetLeft));
      targetXRef.current = clampedX;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      if (prefersReducedMotion()) {
        gsap.killTweensOf(gsapProxyRef.current);
        isSlidingRef.current = false;
        applyTrackX(clampedX);
        return;
      }

      const distance = Math.abs(clampedX - currentXRef.current);
      if (distance < 0.5) {
        applyTrackX(clampedX);
        return;
      }

      const proxy = gsapProxyRef.current;
      proxy.x = currentXRef.current;
      gsap.killTweensOf(proxy);
      isSlidingRef.current = true;

      const duration = Math.min(0.9, Math.max(0.58, 0.52 + distance / 1800));
      gsap.to(proxy, {
        x: clampedX,
        duration,
        ease: "power3.inOut",
        overwrite: "auto",
        onUpdate: () => {
          applyTrackX(proxy.x);
        },
        onComplete: () => {
          isSlidingRef.current = false;
          applyTrackX(clampedX);
        },
      });
    },
    [applyTrackX, measureBounds]
  );

  const selectCard = useCallback(
    (nextIdx: number, shouldPan = true) => {
      const wrapped = (nextIdx + count) % count;
      setActiveIndex(wrapped);
      if (shouldPan) panToCard(wrapped);
    },
    [count, panToCard]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    measureBounds();
    const ro = new ResizeObserver(() => {
      const maxPan = measureBounds();
      if (currentXRef.current < -maxPan) {
        applyTrackX(-maxPan);
      }
    });
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);

    return () => {
      ro.disconnect();
      stopMotion();
    };
  }, [applyTrackX, measureBounds, stopMotion]);

  useEffect(() => {
    if (count <= 1 || prefersReducedMotion() || isAutoPaused) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => {
          const next = (prev + 1) % count;
          panToCard(next);
          return next;
        });
      }
    }, 6500);
    return () => clearInterval(timer);
  }, [count, isAutoPaused, panToCard]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    stopMotion();
    measureBounds();
    targetXRef.current = currentXRef.current;

    const now = performance.now();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTargetX: currentXRef.current,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      moved: 0,
      lockedHorizontal: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));

    if (!drag.lockedHorizontal) {
      if (drag.moved < 5) return;
      if (e.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx)) {
        // Yield vertical finger scroll naturally to the page
        drag.active = false;
        return;
      }
      drag.lockedHorizontal = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
    }

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVel = (e.clientX - drag.lastX) / dt;
    drag.velocityX = drag.velocityX * 0.6 + instantVel * 0.4;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const maxPan = maxPanRef.current;
    const rawX = drag.startTargetX + dx;
    // Soft rubber-band resistance only if dragged slightly past bounds, then clamps on release
    if (rawX > 0) {
      targetXRef.current = rawX * 0.25;
    } else if (rawX < -maxPan) {
      targetXRef.current = -maxPan + (rawX + maxPan) * 0.25;
    } else {
      targetXRef.current = rawX;
    }

    ensureDragRaf();
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasLocked = drag.lockedHorizontal;
    drag.active = false;
    drag.lockedHorizontal = false;
    setIsDragging(false);

    if (wasLocked && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const maxPan = maxPanRef.current;
    const throwDistance = prefersReducedMotion()
      ? 0
      : Math.max(-420, Math.min(420, drag.velocityX * 260));
    targetXRef.current = Math.max(
      -maxPan,
      Math.min(0, targetXRef.current + throwDistance)
    );
    ensureDragRaf();
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Allow trackpad / Shift+wheel horizontal panning seamlessly without blocking vertical scroll
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
          ? e.deltaY
          : 0;
    if (!delta) return;

    e.preventDefault();
    gsap.killTweensOf(gsapProxyRef.current);
    isSlidingRef.current = false;
    const maxPan = measureBounds();
    targetXRef.current = Math.max(
      -maxPan,
      Math.min(0, targetXRef.current - delta)
    );
    ensureDragRaf();
  };

  if (count === 0) return null;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-label="What our clients say"
      className="section-panel-dark"
    >
      <div
        aria-hidden="true"
        className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-25"
      />

      <div
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        className="relative z-10"
      >
        {/* Top Subtle Partner Logo Marquee Ribbon */}
        <div className="logo-marquee-wrap edge-mask-8 mb-10 overflow-hidden border-y border-white/10 py-5 max-[640px]:mb-8">
          <div className="logo-marquee-track flex w-max items-center gap-14 px-7">
            {[...PARTNER_STRIP, ...PARTNER_STRIP].map((partner, idx) => (
              <span
                key={`strip-${partner.name}-${idx}`}
                aria-hidden={idx >= PARTNER_STRIP.length ? "true" : undefined}
                className="font-display whitespace-nowrap text-[14px] font-extrabold uppercase tracking-[0.14em] text-white/55 transition-colors duration-200 hover:text-white max-[640px]:text-[12px]"
              >
                {partner.name}
              </span>
            ))}
          </div>
        </div>

        {/* Section Editorial Header & Slider Controls */}
        <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag
              label="What our clients say"
              className="mt-0 text-[#9aa0c8]"
            />
            <AnimatedHeading className="type-section-title m-0 mt-2.5 text-white">
              Verified words from our partners.
            </AnimatedHeading>
          </div>

          {count > 1 && (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-display text-xs font-semibold tabular-nums text-[#9aa0c8]">
                <strong className="mr-1 text-white">
                  {String(activeIndex + 1).padStart(2, "0")}
                </strong>
                / {String(count).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => selectCard(activeIndex - 1)}
                aria-label="Previous testimonial"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/14 bg-white/[0.05] text-white transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#6f7cff] hover:bg-[#2a3cff]"
              >
                <ArrowLeftIcon size={15} aria-hidden="true" className="inline-flex" />
              </button>

              <button
                type="button"
                onClick={() => selectCard(activeIndex + 1)}
                aria-label="Next testimonial"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/14 bg-white/[0.05] text-white transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#6f7cff] hover:bg-[#2a3cff]"
              >
                <ArrowRightIcon size={15} aria-hidden="true" className="inline-flex" />
              </button>

              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-label={
                  isUserPaused
                    ? "Play testimonial rotation"
                    : "Pause testimonial rotation"
                }
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#6f7cff] hover:bg-white/[0.1]"
              >
                {isUserPaused ? (
                  <PlayIcon size={12} aria-hidden="true" className="inline-flex" />
                ) : (
                  <PauseIcon size={12} aria-hidden="true" className="inline-flex" />
                )}
                <span>{isUserPaused ? "Play" : "Pause"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Wrap-Aligned Slider: starts cleanly inside .wrap, extends smoothly past .wrap on drag/pan */}
        <div className="wrap">
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onWheel={handleWheel}
            onFocusCapture={() => setIsHoverPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsHoverPaused(false);
              }
            }}
            style={{ touchAction: "pan-y" }}
            className={`relative select-none overflow-visible py-2 ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div
              ref={trackRef}
              role="listbox"
              aria-label="Client testimonials"
              className="flex w-max gap-5 will-change-transform max-[640px]:gap-4"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const mark = shortCompanyWordmark(item);

                return (
                  <button
                    key={`${item.author}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => {
                      if (!dragStateRef.current.active && !isSlidingRef.current) {
                        setActiveIndex(idx);
                      }
                    }}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      if (dragStateRef.current.moved > 6) return;
                      selectCard(idx);
                    }}
                    className={`group flex min-h-[296px] w-[356px] shrink-0 flex-col justify-between rounded-[22px] border p-7 text-left transition-[background-color,color,border-color,box-shadow] duration-300 max-[640px]:min-h-[268px] max-[640px]:w-[296px] max-[640px]:p-6 ${
                      isDragging ? "cursor-grabbing" : "cursor-pointer"
                    } ${
                      isActive
                        ? "border-transparent bg-white text-[#0d1030] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.72)]"
                        : "border-white/10 bg-white/[0.05] text-[#e2e5ff] hover:border-white/22 hover:bg-white/[0.085]"
                    }`}
                  >
                    {/* Quote Body */}
                    <p
                      className={`m-0 text-[15.5px] font-medium leading-[1.58] max-[640px]:text-[14.5px] ${
                        isActive ? "text-[#141838]" : "text-[#d9ddf7]"
                      }`}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    {/* Bottom Avatar, Author Meta & Bold Brand Wordmark */}
                    <div className="mt-8 flex items-end justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          style={{
                            background: `linear-gradient(135deg, ${item.colorStart}, ${item.colorEnd})`,
                          }}
                          className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-extrabold text-white shadow-[0_6px_14px_-4px_rgba(13,16,48,0.35)]"
                        >
                          {item.initial}
                        </span>

                        <div className="min-w-0">
                          <b
                            className={`font-display block truncate text-[11px] font-extrabold uppercase tracking-[0.06em] ${
                              isActive ? "text-[#0d1030]" : "text-white"
                            }`}
                          >
                            {item.author}
                          </b>
                          <small
                            className={`mt-0.5 block truncate text-[9.5px] font-semibold uppercase tracking-[0.06em] ${
                              isActive ? "text-[#5b6080]" : "text-[#9aa0c8]"
                            }`}
                          >
                            {item.position} · {item.company}
                          </small>
                        </div>
                      </div>

                      <span
                        className={`font-display shrink-0 text-[15px] font-extrabold tracking-[-0.04em] ${
                          isActive ? "text-[#0d1030]" : "text-white/35"
                        }`}
                      >
                        {mark}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="m-0 mt-5 text-xs font-medium text-[#8f96c2]">
            Drag horizontally, use arrows, or hover any card to highlight
          </p>
        </div>
      </div>
    </section>
  );
}
