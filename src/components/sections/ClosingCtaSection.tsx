"use client";

import { useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

const HEADLINE_ROWS = ["let’s build", "something", "remarkable."];

interface ClosingCtaSectionProps {
  showHeadline?: boolean;
}

export function ClosingCtaSection({
  showHeadline = true,
}: ClosingCtaSectionProps) {
  const closingRef = useRef<HTMLElement>(null);
  const portalWrapRef = useRef<HTMLDivElement>(null);
  const portalCardRef = useRef<HTMLDivElement>(null);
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

  useGSAP(
    () => {
      const wrapEl = portalWrapRef.current;
      const cardEl = portalCardRef.current;
      if (!wrapEl || !cardEl) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cardEl,
          { scale: 0.92, borderRadius: 48 },
          {
            scale: 1,
            borderRadius: 28,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: wrapEl,
              start: "top 92%",
              end: "top 46%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: portalWrapRef }
  );

  let letterCounter = 0;

  return (
    <>
      {showHeadline && (
        <section
          ref={closingRef}
          className="relative overflow-hidden pb-[var(--section-py)] pt-20 text-center max-[860px]:pt-12"
        >
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse, color-mix(in srgb, var(--brand) 12%, transparent), transparent 68%)",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[440px] w-[min(780px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />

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

            <MagneticButton onClick={() => openProjectInquiryModal()}>
              Work with us
            </MagneticButton>
          </div>
        </section>
      )}

      <div id="contact" ref={portalWrapRef} className="wrap">
        <div
          ref={portalCardRef}
          style={{
            background:
              "linear-gradient(135deg, #070918 0%, #14218a 54%, #2a3cff 100%)",
          }}
          className="cta-orb relative mb-[var(--section-py)] flex flex-wrap items-center justify-between gap-[30px] overflow-hidden rounded-[var(--radius-card-lg)] border border-white/15 p-14 text-white shadow-[0_38px_90px_-32px_rgba(13,16,48,0.55)] will-change-transform after:pointer-events-none after:absolute after:-right-20 after:-top-[120px] after:h-[380px] after:w-[380px] after:rounded-full after:bg-white/[0.12] after:content-[''] max-[860px]:p-7"
        >
          <div
            aria-hidden="true"
            className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
          />

          <div className="relative z-[1] max-w-[760px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/95 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#4ade80]"
              />
              <span>24/7 Digital Partner · Avg. reply &lt; 4 hrs</span>
            </div>
            <h2 className="font-display m-0 text-[clamp(30px,3.6vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
              <span className="text-white">
                Your website is your 24/7 salesperson.
              </span>{" "}
              <span className="text-[#c9d2ff]">
                Don’t just settle for an ordinary one. Go beyond with
                CoderKube.
              </span>
            </h2>
          </div>

          <div className="relative z-[1] flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={() => openProjectInquiryModal()}
              variant="white"
              size="lg"
            >
              Start a project
            </MagneticButton>
            <a
              href="#footer-newsletter"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.16]"
            >
              <span>Newsletter</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
