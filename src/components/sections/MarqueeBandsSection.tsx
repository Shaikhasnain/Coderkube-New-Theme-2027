"use client";

import { useRef } from "react";
import {
  MARQUEE_STATEMENT_ITEMS,
  MARQUEE_TECH_ITEMS,
} from "@/data/testimonials";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const STATEMENT_REPEAT = [
  ...MARQUEE_STATEMENT_ITEMS,
  ...MARQUEE_STATEMENT_ITEMS,
  ...MARQUEE_STATEMENT_ITEMS,
];
const TECH_REPEAT = [
  ...MARQUEE_TECH_ITEMS,
  ...MARQUEE_TECH_ITEMS,
  ...MARQUEE_TECH_ITEMS,
];

export function MarqueeBandsSection() {
  const bandsRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const speedScaleRef = useRef(1);

  useGSAP(
    () => {
      const container = bandsRef.current;
      const t1 = track1Ref.current;
      const t2 = track2Ref.current;
      if (!container || !t1 || !t2) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tween1 = gsap.to(t1, {
          xPercent: -33.333,
          duration: 28,
          ease: "none",
          repeat: -1,
        });

        const tween2 = gsap.fromTo(
          t2,
          { xPercent: -33.333 },
          {
            xPercent: 0,
            duration: 26,
            ease: "none",
            repeat: -1,
          }
        );

        let velocityBoost = 0;

        const st = ScrollTrigger.create({
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity()) / 400;
            velocityBoost = Math.min(4, vel);
          },
        });

        const updateRates = () => {
          velocityBoost *= 0.92;
          const rate = (1 + velocityBoost) * speedScaleRef.current;
          tween1.timeScale(rate);
          tween2.timeScale(rate);
        };

        gsap.ticker.add(updateRates);

        return () => {
          gsap.ticker.remove(updateRates);
          st.kill();
          tween1.kill();
          tween2.kill();
        };
      });
    },
    { scope: bandsRef }
  );

  return (
    <div
      ref={bandsRef}
      aria-hidden="true"
      onMouseEnter={() => {
        speedScaleRef.current = 0.25;
      }}
      onMouseLeave={() => {
        speedScaleRef.current = 1;
      }}
      className="edge-mask-6 overflow-hidden border-y border-[var(--line)]"
    >
      <div className="overflow-hidden whitespace-nowrap pb-3.5 pt-9 max-[860px]:py-[18px]">
        <div
          ref={track1Ref}
          className="inline-flex will-change-transform"
        >
          {STATEMENT_REPEAT.map((item, idx) => (
            <span
              key={`${item.text}-${idx}`}
              className={`font-display inline-flex items-center gap-11 pr-11 text-[clamp(44px,6.4vw,104px)] font-extrabold leading-none tracking-[-0.04em] transition-colors duration-300 hover:text-[#2a3cff] ${
                item.outlined ? "outline-ink" : ""
              }`}
            >
              {item.text}
              <b className="hex-spin h-[0.46em] w-[0.46em] flex-none bg-[#2a3cff] [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-hidden whitespace-nowrap pb-9 pt-3.5 max-[860px]:py-[18px]">
        <div
          ref={track2Ref}
          className="inline-flex will-change-transform"
        >
          {TECH_REPEAT.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="mr-3 inline-flex items-center rounded-full border border-[var(--line)] px-6 py-3 text-lg leading-none text-[var(--mute)] transition-colors duration-300 hover:border-[#2a3cff] hover:bg-[#2a3cff] hover:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

