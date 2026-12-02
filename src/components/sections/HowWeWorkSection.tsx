"use client";

import { useRef, useState } from "react";
import { HOW_WE_WORK_STEPS } from "@/data/process";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";
import { ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToPosition } from "@/lib/smoothScroll";

export function HowWeWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStep = HOW_WE_WORK_STEPS[activeIndex] ?? HOW_WE_WORK_STEPS[0];

  useGSAP(
    () => {
      const listEl = listRef.current;
      if (!listEl) return;

      const updateActiveFromScroll = () => {
        const focusY = window.innerHeight * 0.44;
        let closestIdx = 0;
        let smallestDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - focusY);
          if (distance < smallestDistance) {
            smallestDistance = distance;
            closestIdx = idx;
          }
        });

        setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      };

      updateActiveFromScroll();

      const st = ScrollTrigger.create({
        trigger: listEl,
        start: "top bottom",
        end: "bottom top",
        invalidateOnRefresh: true,
        onUpdate: updateActiveFromScroll,
        onRefresh: updateActiveFromScroll,
      });

      return () => {
        st.kill();
      };
    },
    { scope: sectionRef }
  );

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const targetCard = cardRefs.current[idx];
    if (!targetCard) return;

    const top =
      targetCard.getBoundingClientRect().top +
      window.scrollY -
      window.innerHeight * 0.34;
    scrollToPosition(Math.max(0, top), {
      duration: prefersReducedMotion() ? 0 : 0.75,
    });
  };

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      aria-label="How we work"
      className="border-t border-[var(--line)] py-[120px] max-[860px]:py-20"
    >
      <div className="wrap">
        <div className="grid grid-cols-[0.88fr_1.12fr] items-start gap-16 max-[980px]:grid-cols-1 max-[980px]:gap-10">
          {/* Left Sticky Header + Sequential Vertical-Rolling Counter (01 -> 05) */}
          <div className="sticky top-[116px] self-start max-[980px]:static">
            <SectionTag
              label="How we work"
              className="mt-0 text-xs font-semibold uppercase tracking-[0.12em]"
            />

            <AnimatedHeading className="font-display m-0 mt-5 text-[clamp(36px,4.5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              From brief
              <br />
              to live site,
              <br />
              in five clear steps.
            </AnimatedHeading>

            {/* Exact 1em-per-step vertical rolling counter (01 through 05) */}
            <div
              aria-live="polite"
              aria-label={`Step ${activeStep.index} of 0${HOW_WE_WORK_STEPS.length}: ${activeStep.eyebrow}`}
              style={{ color: activeStep.accent }}
              className="font-display mt-10 flex select-none items-start text-[clamp(96px,11vw,160px)] font-extrabold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-300 max-[980px]:mt-7"
            >
              <span className="inline-block h-[1em] leading-none">
                0
              </span>
              <span className="relative inline-block h-[1em] min-w-[0.68em] overflow-hidden leading-none">
                <span
                  style={{
                    transform: `translate3d(0, -${activeIndex}em, 0)`,
                  }}
                  className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                >
                  {HOW_WE_WORK_STEPS.map((step, idx) => (
                    <span
                      key={step.id}
                      className={`flex h-[1em] items-center leading-none transition-opacity duration-300 ${
                        idx === activeIndex ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      {idx + 1}
                    </span>
                  ))}
                </span>
              </span>
            </div>
          </div>

          {/* Right Scrolling Stack of 5 Sequential Step Cards */}
          <div ref={listRef} className="flex flex-col gap-5">
            {HOW_WE_WORK_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;

              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-current={isActive ? "step" : undefined}
                  style={
                    isActive
                      ? {
                          borderColor: `color-mix(in srgb, ${step.accent} 42%, var(--line))`,
                        }
                      : undefined
                  }
                  className={`theme-surface w-full cursor-pointer rounded-[22px] border bg-[var(--card)] p-9 text-left transition-[border-color,box-shadow,opacity] duration-400 max-[860px]:rounded-[18px] max-[860px]:p-6 ${
                    isActive
                      ? "opacity-100 shadow-[0_24px_60px_-30px_rgba(13,16,48,0.16)]"
                      : "border-[var(--line)] opacity-45 hover:border-[var(--mute)]/40 hover:opacity-85"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
                      {step.eyebrow}
                    </span>
                    <span
                      style={isActive ? { color: step.accent } : undefined}
                      className={`font-display text-xs font-bold tabular-nums transition-colors duration-300 ${
                        isActive ? "" : "text-[var(--mute)]"
                      }`}
                    >
                      {step.index}
                    </span>
                  </div>

                  <h3 className="font-display m-0 mb-3 text-[clamp(24px,2.35vw,32px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
                    {step.title}
                  </h3>

                  <p className="m-0 max-w-[560px] text-[15px] leading-[1.6] text-[var(--mute)]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
