"use client";

import { useId, useRef, useState } from "react";
import { SERVICES } from "@/data/services";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const activeService = SERVICES[activeIndex];

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel || prefersReducedMotion()) return;

      gsap.fromTo(
        panel,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: "power2.out" }
      );

      const chips = panel.querySelectorAll(".service-chip");
      gsap.fromTo(
        chips,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.out",
        }
      );
    },
    { dependencies: [activeIndex], scope: panelRef }
  );

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % SERVICES.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + SERVICES.length) % SERVICES.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = SERVICES.length - 1;
    } else {
      return;
    }
    setActiveIndex(next);
    const nextBtn = document.getElementById(`${baseId}-tab-${next}`);
    nextBtn?.focus();
  };

  return (
    <section
      id="services"
      style={{ "--sg": activeService.accent } as React.CSSProperties}
      className="services-panel-bg relative mx-5 overflow-hidden rounded-[40px] bg-[var(--pan)] py-[120px] text-[#eceeff] max-[860px]:mx-2 max-[860px]:rounded-[28px] max-[860px]:py-20"
    >
      <div className="wrap relative">
        <div className="flex justify-center">
          <SectionTag label="Our services" className="text-[#9aa0c8]" />
        </div>

        <AnimatedHeading className="font-display mb-[60px] mt-[18px] text-center text-[clamp(36px,5vw,72px)] font-extrabold leading-none tracking-[-0.04em]">
          Our services for your success
        </AnimatedHeading>

        <div className="services-grid grid min-h-[380px] grid-cols-[1fr_1.4fr] gap-[60px] max-[860px]:grid-cols-1 max-[860px]:gap-8">
          <div
            role="tablist"
            aria-label="Service categories"
            className="flex flex-col"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  id={`${baseId}-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onAnimationEnd={(e) => {
                    if (
                      e.pseudoElement === "::after" &&
                      !prefersReducedMotion()
                    ) {
                      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
                    }
                  }}
                  className={`service-tab relative flex w-full cursor-pointer items-center justify-between border-0 border-b bg-transparent py-6 text-left font-display text-[clamp(22px,2.4vw,34px)] font-semibold tracking-[-0.02em] transition-[color,padding] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6f7cff] ${
                    isSelected
                      ? "is-active border-[#6f7cff] pl-3.5 text-white"
                      : "border-[#262a52] text-[#6b7199] hover:pl-3.5 hover:text-white"
                  }`}
                >
                  <span className="flex items-baseline">
                    <em className="mr-5 min-w-6 font-sans text-sm font-medium not-italic text-[#6b7199]">
                      {service.index}
                    </em>
                    <span>{service.title}</span>
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              );
            })}
          </div>

          <div
            ref={panelRef}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeIndex}`}
            tabIndex={0}
            className="relative isolate min-h-[400px] overflow-hidden rounded-[28px] border border-[#2b3060] bg-white/[0.05] p-11 backdrop-blur-[8px] max-[860px]:min-h-0 max-[860px]:p-[26px]"
          >
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -bottom-[34px] right-[22px] -z-10 whitespace-nowrap text-[230px] font-extrabold leading-none tracking-[-0.06em] text-white/[0.06] max-[860px]:text-[130px]"
            >
              {activeService.ghost}
            </span>

            <h3 className="font-display m-0 mb-3 text-[clamp(30px,3.4vw,48px)] font-extrabold tracking-[-0.03em] text-white">
              {activeService.title}
            </h3>
            <p className="m-0 mb-7 max-w-[520px] text-[#9aa0c8]">
              {activeService.description}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {activeService.skills.map((skill) => (
                <span
                  key={skill}
                  className="service-chip rounded-full border border-[#2b3060] px-[18px] py-[9px] text-[15px] text-[#cfd3f5] transition-[background-color,transform,color] duration-200 hover:-translate-y-[3px] hover:bg-[#6f7cff] hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-[30px]">
              <MagneticButton href="#contact">
                Discuss {activeService.title.toLowerCase()}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

