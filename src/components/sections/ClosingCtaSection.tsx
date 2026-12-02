"use client";

import { useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

const HEADLINE_ROWS = ["let’s build", "something", "remarkable."];

interface ClosingCtaSectionProps {
  showHeadline?: boolean;
}

export function ClosingCtaSection({
  showHeadline = true,
}: ClosingCtaSectionProps) {
  const closingRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const container = closingRef.current;
      if (!container || prefersReducedMotion() || !supportsHover()) return;

      const letters = letterRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );

      const onMove = (e: MouseEvent) => {
        letters.forEach((letter) => {
          const rect = letter.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 280);

          gsap.to(letter, {
            y: -proximity * 34,
            scale: 1 + proximity * 0.2,
            color:
              proximity > 0.02
                ? `color-mix(in srgb, #2a3cff ${Math.round(proximity * 100)}%, var(--ink))`
                : "",
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };

      const onLeave = () => {
        gsap.to(letters, {
          y: 0,
          scale: 1,
          clearProps: "color",
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      container.addEventListener("mousemove", onMove, { passive: true });
      container.addEventListener("mouseleave", onLeave);

      return () => {
        container.removeEventListener("mousemove", onMove);
        container.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: closingRef }
  );

  let letterCounter = 0;

  return (
    <>
      {showHeadline && (
        <section
          ref={closingRef}
          className="pb-[var(--section-py)] pt-10 text-center"
        >
          <div className="wrap">
            <small className="mb-[26px] block text-lg text-[var(--mute)]">
              Got an idea at 2 a.m.? Send it over. We’re awake anyway.
            </small>

            <h2
              aria-label="Let’s build something remarkable."
              className="font-display m-0 mb-[54px] text-[clamp(60px,14.5vw,240px)] font-extrabold leading-[0.88] tracking-[-0.06em]"
            >
              {HEADLINE_ROWS.map((row) => (
                <span key={row} aria-hidden="true" className="block">
                  {row.split("").map((char, charIdx) => {
                    const idx = letterCounter++;
                    return (
                      <span
                        key={`${row}-${charIdx}`}
                        ref={(el) => {
                          letterRefs.current[idx] = el;
                        }}
                        className="inline-block will-change-transform"
                      >
                        {char === " " ? "\u00a0" : char}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>

            <MagneticButton href="#contact">Work with us</MagneticButton>
          </div>
        </section>
      )}

      <div id="contact" className="wrap">
        <div className="cta-orb relative mb-[var(--section-py)] flex flex-wrap items-center justify-between gap-[30px] overflow-hidden rounded-[var(--radius-card-lg)] bg-[#2a3cff] p-14 text-white after:pointer-events-none after:absolute after:-right-20 after:-top-[120px] after:h-[360px] after:w-[360px] after:rounded-full after:bg-white/[0.12] after:content-[''] max-[860px]:p-7">
          <h2 className="font-display relative z-[1] m-0 max-w-[760px] text-[clamp(30px,3.6vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
            Your website is your 24/7 salesperson. Don’t just settle for an
            ordinary one. Go beyond with CoderKube.
          </h2>
          <MagneticButton
            href="#footer-newsletter"
            variant="white"
            className="relative z-[1]"
          >
            Contact us
          </MagneticButton>
        </div>
      </div>
    </>
  );
}

