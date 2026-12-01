"use client";

import { useRef } from "react";
import { CLIENT_LOGOS } from "@/data/site";
import { ABOUT_STATEMENT } from "@/data/testimonials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, useGSAP } from "@/lib/gsap";

const WORDS = ABOUT_STATEMENT.split(" ");
const LOGOS_LOOP = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const logoTrackRef = useRef<HTMLDivElement>(null);
  const logoTweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const statementEl = statementRef.current;
      const trackEl = logoTrackRef.current;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (statementEl) {
          const wordEls = Array.from(
            statementEl.querySelectorAll<HTMLSpanElement>(".about-word")
          );
          gsap.set(wordEls, { opacity: 0.16 });

          gsap.to(wordEls, {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: statementEl,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          });
        }

        if (trackEl) {
          logoTweenRef.current = gsap.to(trackEl, {
            xPercent: -50,
            duration: 30,
            ease: "none",
            repeat: -1,
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className="wrap border-t border-[var(--line)]">
      <div className="grid grid-cols-[200px_1fr] gap-10 pt-[120px] max-[860px]:grid-cols-1 max-[860px]:gap-4 max-[860px]:pt-20">
        <SectionTag label="Who we are" />

        <div>
          <p
            ref={statementRef}
            className="font-display m-0 mb-9 text-[clamp(28px,3.9vw,52px)] font-semibold leading-[1.14] tracking-[-0.025em]"
          >
            {WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="about-word inline-block">{word}</span>
                {idx < WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <MagneticButton href="#services">About CoderKube</MagneticButton>
        </div>
      </div>

      <div
        onMouseEnter={() => logoTweenRef.current?.pause()}
        onMouseLeave={() => logoTweenRef.current?.resume()}
        className="edge-mask-8 mt-[90px] overflow-hidden whitespace-nowrap border-y border-[var(--line)] py-[30px]"
      >
        <small className="mb-[22px] block text-center text-sm text-[var(--mute)]">
          Recognized by leading clients worldwide
        </small>
        <div
          ref={logoTrackRef}
          aria-hidden="true"
          className="inline-flex gap-[90px] pl-[90px] will-change-transform"
        >
          {LOGOS_LOOP.map((brand, idx) => (
            <em
              key={`${brand}-${idx}`}
              className="font-display text-[26px] font-semibold not-italic tracking-[-0.02em] text-[var(--mute)] transition-colors duration-300 hover:text-[var(--ink)]"
            >
              {brand}
            </em>
          ))}
        </div>
      </div>
    </section>
  );
}

