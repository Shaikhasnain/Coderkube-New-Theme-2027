"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const active = TESTIMONIALS[index];

  useGSAP(
    () => {
      const el = quoteRef.current;
      if (!el || prefersReducedMotion()) return;

      gsap.fromTo(
        el,
        { opacity: 0, y: 26, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
        }
      );
    },
    { dependencies: [index], scope: quoteRef }
  );

  useEffect(() => {
    if (prefersReducedMotion() || isPaused) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () =>
    setIndex((prev) => (prev + TESTIMONIALS.length - 1) % TESTIMONIALS.length);
  const goNext = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section className="pb-[120px] pt-0 max-[860px]:pb-20">
      <div className="wrap">
        <div className="grid grid-cols-[200px_1fr] gap-10 max-[860px]:grid-cols-1 max-[860px]:gap-4">
          <SectionTag label="What our clients say" />

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="block"
          >
            <blockquote
              ref={quoteRef}
              className="font-display m-0 mb-11 text-[clamp(24px,3vw,44px)] font-semibold leading-[1.16] tracking-[-0.03em] before:mb-5 before:block before:font-display before:text-[clamp(90px,10vw,150px)] before:font-extrabold before:leading-[0.7] before:text-[var(--brand)] before:content-['\201C']"
            >
              {active.quote}
            </blockquote>

            <div className="flex flex-wrap items-center gap-[18px] border-t border-[var(--line)] pt-7">
              <span
                aria-hidden="true"
                style={{
                  background: `linear-gradient(140deg, ${active.colorStart}, ${active.colorEnd})`,
                }}
                className="font-display grid h-[62px] w-[62px] place-items-center rounded-full text-[26px] font-extrabold text-white transition-[background] duration-500"
              >
                {active.initial}
              </span>

              <div>
                <b className="font-display block text-xl font-semibold tracking-[-0.01em]">
                  {active.author}
                </b>
                <small className="text-[var(--mute)]">{active.role}</small>
              </div>

              <div className="ml-auto flex items-center gap-2.5 max-[860px]:ml-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:bg-[var(--brand)] hover:text-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:bg-[var(--brand)] hover:text-white"
                >
                  →
                </button>
                <span className="ml-2.5 text-sm text-[var(--mute)]">
                  {index + 1} / {TESTIMONIALS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

