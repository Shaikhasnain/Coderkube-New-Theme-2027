"use client";

import { useId, useRef, useState } from "react";
import { SERVICES } from "@/data/services";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const baseId = useId();
  const activeService = SERVICES[activeIndex];

  const activeSkill =
    hoveredSkill && activeService.skills.includes(hoveredSkill)
      ? hoveredSkill
      : activeService.skills[0];
  const activeSkillDetail = activeService.skillDetails[activeSkill];

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      const blades = section.querySelectorAll(".service-blade");
      gsap.fromTo(
        blades,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setHoveredSkill(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next = (idx + 1) % SERVICES.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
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
    handleSelect(next);
    document.getElementById(`${baseId}-blade-${next}`)?.focus();
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ "--sg": activeService.accent } as React.CSSProperties}
      className="services-panel-bg relative mx-5 overflow-hidden rounded-[40px] bg-[var(--pan)] py-[110px] text-[#eceeff] max-[860px]:mx-2 max-[860px]:rounded-[28px] max-[860px]:py-20"
    >
      <div className="wrap relative">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 max-[860px]:mb-10">
          <div>
            <SectionTag label="Our services" className="mt-0 text-[#9aa0c8]" />
            <AnimatedHeading className="font-display m-0 mt-4 text-[clamp(36px,5vw,70px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Our services
              <br />
              for your success
            </AnimatedHeading>
          </div>

          <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-[#8f96c2]">
            Select or hover any discipline to explore our craft, timelines, and
            technical capabilities.
          </p>
        </div>

        {/* Aesthetic & Minimal Interactive Expanding Blades */}
        <div className="flex h-[500px] gap-3 max-[1150px]:h-[520px] max-[960px]:h-auto max-[960px]:flex-col">
          {SERVICES.map((service, idx) => {
            const isOpen = idx === activeIndex;

            return (
              <div
                key={service.id}
                onMouseEnter={() => handleSelect(idx)}
                style={
                  isOpen
                    ? {
                        borderColor: `color-mix(in srgb, ${service.accent} 45%, rgba(255,255,255,0.12))`,
                      }
                    : undefined
                }
                className={`service-blade relative overflow-hidden rounded-[26px] border transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] max-[960px]:rounded-[20px] ${
                  isOpen
                    ? "flex-[4.4] bg-white/[0.045] max-[960px]:flex-none"
                    : "flex-[0.65] border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.035] max-[960px]:flex-none"
                }`}
              >
                {/* Collapsed Spine Trigger */}
                <button
                  id={`${baseId}-blade-${idx}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-panel-${idx}`}
                  tabIndex={isOpen ? -1 : 0}
                  onClick={() => handleSelect(idx)}
                  onFocus={() => handleSelect(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`flex h-full w-full cursor-pointer flex-col items-center justify-between border-0 bg-transparent px-3 py-7 text-left transition-opacity duration-300 max-[960px]:flex-row max-[960px]:px-5 max-[960px]:py-5 ${
                    isOpen
                      ? "pointer-events-none opacity-0 max-[960px]:hidden"
                      : "opacity-100"
                  }`}
                >
                  <div className="flex flex-col items-center gap-3 max-[960px]:flex-row">
                    <span className="font-display text-xs font-semibold tabular-nums text-[#7a80ad]">
                      {service.index}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: service.accent }}
                      className="h-1.5 w-1.5 rounded-full opacity-80"
                    />
                  </div>

                  <span className="font-display whitespace-nowrap text-[19px] font-semibold tracking-[-0.02em] text-[#a7add6] [writing-mode:vertical-rl] rotate-180 max-[960px]:[writing-mode:horizontal-tb] max-[960px]:rotate-0 max-[960px]:text-lg">
                    {service.title}
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-sm text-[#7a80ad] max-[960px]:ml-auto"
                  >
                    +
                  </span>
                </button>

                {/* Expanded Minimal Editorial Content */}
                <div
                  id={`${baseId}-panel-${idx}`}
                  inert={!isOpen}
                  className={`absolute inset-0 flex flex-col justify-between p-10 transition-opacity max-[960px]:static max-[960px]:p-6 ${
                    isOpen
                      ? "opacity-100 delay-150 duration-500"
                      : "pointer-events-none opacity-0 duration-150 max-[960px]:hidden"
                  }`}
                >
                  {/* Subtle top accent glow inside active blade */}
                  <div
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle at 88% 14%, color-mix(in srgb, ${service.accent} 24%, transparent), transparent 58%)`,
                    }}
                    className="pointer-events-none absolute inset-0 -z-10"
                  />

                  {/* Minimal outlined ghost monogram */}
                  <span
                    aria-hidden="true"
                    style={{
                      WebkitTextStroke: "1px rgba(255,255,255,0.09)",
                    }}
                    className="font-display pointer-events-none absolute -bottom-4 right-5 -z-10 select-none text-[180px] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent max-[960px]:text-[110px]"
                  >
                    {service.ghost}
                  </span>

                  {/* Fixed min-width prevents text reflow jitter during blade width animation */}
                  <div className="flex h-full min-w-[540px] flex-col justify-between max-[1200px]:min-w-[440px] max-[960px]:min-w-0 max-[960px]:gap-7">
                    {/* Top Index + Timeline */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          style={{ backgroundColor: service.accent }}
                          className="h-2 w-2 rounded-full"
                        />
                        <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#b4b9e0]">
                          {service.index} / 0{SERVICES.length}
                        </span>
                      </div>
                      <span className="text-xs text-[#8f96c2]">
                        {service.timeline}
                      </span>
                    </div>

                    {/* Title, Description & Minimal Interactive Pills */}
                    <div>
                      <h3 className="font-display m-0 mb-2.5 text-[clamp(30px,3vw,46px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
                        {service.title}
                      </h3>
                      <p className="m-0 mb-6 max-w-[480px] text-[16px] leading-relaxed text-[#a6acd4]">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {service.skills.map((skill) => {
                          const isHighlighted = activeSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onMouseEnter={() => setHoveredSkill(skill)}
                              onFocus={() => setHoveredSkill(skill)}
                              style={
                                isHighlighted
                                  ? {
                                      borderColor: service.accent,
                                      backgroundColor: `color-mix(in srgb, ${service.accent} 22%, transparent)`,
                                    }
                                  : undefined
                              }
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13.5px] transition-colors duration-200 ${
                                isHighlighted
                                  ? "text-white"
                                  : "border-white/12 bg-transparent text-[#b8bee6] hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>

                      {/* Quiet single-line capability micro-note */}
                      {activeSkillDetail && (
                        <p className="m-0 mt-4 text-[13px] text-[#8f96c2]">
                          <span className="font-medium text-white">
                            {activeSkill}
                          </span>{" "}
                          — {activeSkillDetail.summary}
                        </p>
                      )}
                    </div>

                    {/* Bottom Minimal Action */}
                    <div className="flex items-center justify-between gap-4">
                      <MagneticButton href="#contact">
                        Discuss {service.title.toLowerCase()}
                      </MagneticButton>
                      <span className="hidden text-xs text-[#7a80ad] sm:inline">
                        {service.bestFor}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
