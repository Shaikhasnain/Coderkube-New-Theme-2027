"use client";

import { useRef, useState, type ReactNode } from "react";
import { HOW_WE_WORK_STEPS, type WorkflowStep } from "@/data/process";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToPosition } from "@/lib/smoothScroll";

interface HowWeWorkSectionProps {
  id?: string;
  eyebrow?: string;
  headline?: ReactNode;
  lead?: string;
  ctaLabel?: string;
  ctaHref?: string;
  steps?: WorkflowStep[];
  className?: string;
}

export function HowWeWorkSection({
  id = "how-we-work",
  eyebrow = "How we work",
  headline,
  lead,
  ctaLabel,
  ctaHref = "#contact",
  steps = HOW_WE_WORK_STEPS,
  className = "",
}: HowWeWorkSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStep = steps[activeIndex] ?? steps[0];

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

      const railEl = railFillRef.current;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!railEl) return;
        gsap.fromTo(
          railEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: listEl,
              start: "top 68%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      });

      return () => {
        mm.revert();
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
      id={id}
      ref={sectionRef}
      aria-label={eyebrow}
      className={`section-divider section-pad ${className}`}
    >
      <div className="wrap">
        <div className="split-stage items-start">
          {/* Left Sticky Header + Sequential Vertical-Rolling Counter */}
          <div className="sticky top-[112px] self-start max-[980px]:static">
            <SectionTag
              label={eyebrow}
              className="mt-0 text-xs font-semibold uppercase tracking-[0.12em]"
            />

            <AnimatedHeading className="type-section-title m-0 mt-5">
              {headline ?? (
                <>
                  From brief
                  <br />
                  to live site,
                  <br />
                  in five clear steps.
                </>
              )}
            </AnimatedHeading>

            {lead && (
              <p className="m-0 mt-5 max-w-[400px] text-[15.5px] leading-[1.6] text-[var(--mute)]">
                {lead}
              </p>
            )}

            {ctaLabel && (
              <div className="mt-6">
                <MagneticButton href={ctaHref}>{ctaLabel}</MagneticButton>
              </div>
            )}

            {/* Exact 1em-per-step vertical rolling counter (01 through 0N) */}
            {activeStep && (
              <>
                <div
                  aria-live="polite"
                  aria-label={`Step ${activeStep.index} of ${String(steps.length).padStart(2, "0")}: ${activeStep.eyebrow}`}
                  style={{ color: activeStep.accent }}
                  className="font-display mt-9 flex select-none items-start text-[clamp(88px,10vw,148px)] font-extrabold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-300 max-[980px]:mt-7"
                >
                  <span className="inline-block h-[1em] leading-none">0</span>
                  <span className="relative inline-block h-[1em] min-w-[0.68em] overflow-hidden leading-none">
                    <span
                      style={{
                        transform: `translate3d(0, -${activeIndex}em, 0)`,
                      }}
                      className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    >
                      {steps.map((step, idx) => (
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

                {/* Live Step Progress Indicator */}
                <div className="mt-5 max-w-[300px]">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.1em] text-[var(--mute)]">
                    <span>{activeStep.eyebrow}</span>
                    <span className="font-display tabular-nums text-[var(--ink)]">
                      {activeStep.index} / {String(steps.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
                    <span
                      aria-hidden="true"
                      style={{
                        width: `${((activeIndex + 1) / steps.length) * 100}%`,
                        backgroundColor: activeStep.accent,
                      }}
                      className="block h-full rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Scrolling Stack of Sequential Step Cards with Kinetic Timeline Rail */}
          <div ref={listRef} className="relative flex flex-col gap-5 pl-9 max-[640px]:pl-7">
            {/* Vertical Timeline Track + Scroll-Scrubbed Fill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-[7px] top-10 w-[2px] overflow-hidden rounded-full bg-[var(--line)]"
            >
              <span
                ref={railFillRef}
                className="block h-full w-full origin-top bg-[var(--brand)] will-change-transform"
              />
            </div>

            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isReached = idx <= activeIndex;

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
                  className={`theme-surface relative w-full cursor-pointer rounded-[22px] border bg-[var(--card)] p-9 text-left transition-[border-color,box-shadow,opacity] duration-400 max-[860px]:rounded-[18px] max-[860px]:p-6 ${
                    isActive
                      ? "opacity-100 shadow-[0_24px_60px_-30px_rgba(13,16,48,0.16)]"
                      : "border-[var(--line)] opacity-45 hover:border-[var(--mute)]/40 hover:opacity-85"
                  }`}
                >
                  {/* Milestone Node Dot */}
                  <span
                    aria-hidden="true"
                    style={
                      isReached
                        ? {
                            backgroundColor: step.accent,
                            borderColor: step.accent,
                          }
                        : undefined
                    }
                    className={`absolute -left-[35px] top-10 h-3 w-3 rounded-full border-2 transition-[transform,background-color,border-color] duration-300 max-[640px]:-left-[27px] ${
                      isActive
                        ? "scale-125 shadow-[0_0_0_5px_color-mix(in_srgb,var(--brand)_18%,transparent)]"
                        : isReached
                          ? "scale-100"
                          : "border-[var(--line)] bg-[var(--bg)]"
                    }`}
                  />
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
