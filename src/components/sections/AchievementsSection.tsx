"use client";

import { useRef } from "react";
import { ACHIEVEMENT_STATEMENT, ACHIEVEMENT_STATS } from "@/data/testimonials";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, useGSAP } from "@/lib/gsap";

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        numberRefs.current.forEach((el, idx) => {
          if (!el) return;
          const target = ACHIEVEMENT_STATS[idx].target;
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.value));
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        numberRefs.current.forEach((el, idx) => {
          if (!el) return;
          el.textContent = String(ACHIEVEMENT_STATS[idx].target);
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-[120px] max-[860px]:py-20">
      <div className="wrap">
        <div className="grid grid-cols-[200px_1fr] gap-10 max-[860px]:grid-cols-1 max-[860px]:gap-4">
          <SectionTag label="Our achievements" />
          <p className="font-display m-0 text-[clamp(28px,3.9vw,52px)] font-semibold leading-[1.14] tracking-[-0.025em]">
            {ACHIEVEMENT_STATEMENT}
          </p>
        </div>

        <div className="mt-[70px] grid grid-cols-4 gap-[30px] border-t border-[var(--line)] pt-10 max-[860px]:grid-cols-2">
          {ACHIEVEMENT_STATS.map((stat, idx) => (
            <div key={stat.label}>
              <b className="font-display block text-[clamp(48px,6vw,92px)] font-extrabold leading-none tracking-[-0.05em]">
                <i
                  ref={(el) => {
                    numberRefs.current[idx] = el;
                  }}
                  className="not-italic"
                >
                  {stat.target}
                </i>
                <sup className="text-[0.5em] text-[var(--brand)]">
                  {stat.suffix}
                </sup>
              </b>
              <span className="text-[var(--mute)]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

