"use client";

import { useRef, useState } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface OrbitTech {
  name: string;
  role: string;
  accent: string;
}

const OUTER_ORBIT: OrbitTech[] = [
  {
    name: "React JS",
    role: "Interactive component interfaces & modern SPAs",
    accent: "#2a3cff",
  },
  {
    name: "Node JS",
    role: "Event-driven APIs & real-time server runtimes",
    accent: "#0a8f7a",
  },
  {
    name: "Android",
    role: "Polished native Android experiences at scale",
    accent: "#6c2aff",
  },
  {
    name: "iOS",
    role: "Fluid iPhone & iPad apps built to Apple HIG",
    accent: "#e0457b",
  },
  {
    name: "UI/UX design",
    role: "Human-centered product flows & design systems",
    accent: "#d96b27",
  },
];

const INNER_ORBIT: OrbitTech[] = [
  {
    name: "WordPress",
    role: "Custom themes, Gutenberg blocks & WooCommerce",
    accent: "#2a3cff",
  },
  {
    name: "PHP",
    role: "Secure, battle-tested server-side web backends",
    accent: "#6c2aff",
  },
  {
    name: "Laravel",
    role: "Structured MVC platforms & enterprise APIs",
    accent: "#e0457b",
  },
  {
    name: "Webflow",
    role: "Visual-first marketing builds with clean CMS",
    accent: "#0a8f7a",
  },
  {
    name: "Shopify",
    role: "High-converting e-commerce storefronts",
    accent: "#d96b27",
  },
];

const OUTER_RADIUS_PCT = 43.5;
const INNER_RADIUS_PCT = 27.5;

export function MarqueeBandsSection() {
  const [activeTech, setActiveTech] = useState<OrbitTech>(OUTER_ORBIT[0]);

  const sectionRef = useRef<HTMLElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const speedScaleRef = useRef(1);

  useGSAP(
    () => {
      const container = sectionRef.current;
      const outerRing = outerRingRef.current;
      const innerRing = innerRingRef.current;
      if (!container || !outerRing || !innerRing) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const outerPills = outerRing.querySelectorAll(".outer-orbit-pill");
        const innerPills = innerRing.querySelectorAll(".inner-orbit-pill");

        // Clockwise outer orbit + counter-rotation to keep labels upright
        const outerTl = gsap
          .timeline({ repeat: -1 })
          .to(outerRing, { rotation: 360, duration: 36, ease: "none" }, 0)
          .to(outerPills, { rotation: -360, duration: 36, ease: "none" }, 0);

        // Anticlockwise inner orbit + counter-rotation to keep labels upright
        const innerTl = gsap
          .timeline({ repeat: -1 })
          .to(innerRing, { rotation: -360, duration: 26, ease: "none" }, 0)
          .to(innerPills, { rotation: 360, duration: 26, ease: "none" }, 0);

        let velocityBoost = 0;

        const st = ScrollTrigger.create({
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity()) / 420;
            velocityBoost = Math.min(3.5, vel);
          },
        });

        const updateRates = () => {
          velocityBoost *= 0.92;
          const rate = (1 + velocityBoost) * speedScaleRef.current;
          outerTl.timeScale(rate);
          innerTl.timeScale(rate);
        };

        gsap.ticker.add(updateRates);

        return () => {
          gsap.ticker.remove(updateRates);
          st.kill();
          outerTl.kill();
          innerTl.kill();
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our technology ecosystem"
      className="border-y border-[var(--line)] py-[110px] max-[860px]:py-20"
    >
      <div className="wrap">
        <div className="grid grid-cols-[0.88fr_1.25fr] items-center gap-12 max-[1060px]:grid-cols-1 max-[1060px]:gap-14">
          {/* Left Editorial Summary & Interactive Tech Readout */}
          <div>
            <SectionTag label="Tech ecosystem" className="mt-0" />
            <h2 className="font-display m-0 mt-4 text-[clamp(34px,4.5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Reliable partners in your digital journey
            </h2>
            <p className="m-0 mt-5 max-w-[460px] text-[17px] leading-relaxed text-[var(--mute)]">
              Transforming ideas into digital success across modern frontend,
              scalable backend, CMS, and native mobile platforms.
            </p>

            {/* Interactive Active Node Readout */}
            <div className="theme-surface mt-8 rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-6">
              <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[var(--mute)]">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: activeTech.accent }}
                    className="h-2 w-2 rounded-full"
                  />
                  Active in orbit
                </span>
                <span>Hover any pill</span>
              </div>
              <b className="font-display block text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                {activeTech.name}
              </b>
              <p className="m-0 mt-1 text-sm text-[var(--mute)]">
                {activeTech.role}
              </p>
            </div>

            {/* Orbit Legend */}
            <div className="mt-6 flex flex-wrap gap-6 text-xs text-[var(--mute)]">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border border-[var(--brand)]"
                />
                <span>Outer orbit · Clockwise</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-[var(--ink)]"
                />
                <span>Inner orbit · Anticlockwise</span>
              </div>
            </div>
          </div>

          {/* Right Concentric Dual-Orbit Circular Layout */}
          <div className="flex justify-center">
            <div
              onMouseEnter={() => {
                speedScaleRef.current = 0.25;
              }}
              onMouseLeave={() => {
                speedScaleRef.current = 1;
              }}
              className="relative aspect-square w-[min(680px,100%)] select-none"
            >
              {/* Subtle Radial Core Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_14%,transparent),transparent_70%)]"
              />

              {/* Outer Orbit Track (Clockwise) */}
              <div
                ref={outerRingRef}
                style={{
                  height: `${OUTER_RADIUS_PCT * 2}%`,
                  width: `${OUTER_RADIUS_PCT * 2}%`,
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--line)] will-change-transform"
              >
                {OUTER_ORBIT.map((tech, idx) => {
                  const angle = (2 * Math.PI * idx) / OUTER_ORBIT.length - Math.PI / 2;
                  const leftPct = 50 + 50 * Math.cos(angle);
                  const topPct = 50 + 50 * Math.sin(angle);
                  const isSelected = activeTech.name === tech.name;

                  return (
                    <div
                      key={tech.name}
                      style={{
                        left: `${leftPct.toFixed(3)}%`,
                        top: `${topPct.toFixed(3)}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTech(tech)}
                        onFocus={() => setActiveTech(tech)}
                        onClick={() => setActiveTech(tech)}
                        style={
                          isSelected
                            ? { borderColor: tech.accent }
                            : undefined
                        }
                        className={`outer-orbit-pill theme-surface flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--ink)] shadow-[0_12px_30px_-14px_rgba(20,30,120,0.28)] transition-[border-color,box-shadow] duration-200 max-[520px]:px-2.5 max-[520px]:py-1.5 max-[520px]:text-xs ${
                          isSelected
                            ? "ring-2 ring-[var(--brand)]/25"
                            : "border-[var(--line)] hover:border-[var(--ink)]/35"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: tech.accent }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span>{tech.name}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Inner Orbit Track (Anticlockwise) */}
              <div
                ref={innerRingRef}
                style={{
                  height: `${INNER_RADIUS_PCT * 2}%`,
                  width: `${INNER_RADIUS_PCT * 2}%`,
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--line)] will-change-transform"
              >
                {INNER_ORBIT.map((tech, idx) => {
                  const angle = (2 * Math.PI * idx) / INNER_ORBIT.length - Math.PI / 4;
                  const leftPct = 50 + 50 * Math.cos(angle);
                  const topPct = 50 + 50 * Math.sin(angle);
                  const isSelected = activeTech.name === tech.name;

                  return (
                    <div
                      key={tech.name}
                      style={{
                        left: `${leftPct.toFixed(3)}%`,
                        top: `${topPct.toFixed(3)}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTech(tech)}
                        onFocus={() => setActiveTech(tech)}
                        onClick={() => setActiveTech(tech)}
                        style={
                          isSelected
                            ? { borderColor: tech.accent }
                            : undefined
                        }
                        className={`inner-orbit-pill theme-surface flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border bg-[var(--card)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] shadow-[0_10px_24px_-12px_rgba(20,30,120,0.24)] transition-[border-color,box-shadow] duration-200 max-[520px]:px-2.5 max-[520px]:py-1 max-[520px]:text-[11px] ${
                          isSelected
                            ? "ring-2 ring-[var(--brand)]/25"
                            : "border-[var(--line)] hover:border-[var(--ink)]/35"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: tech.accent }}
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span>{tech.name}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Center Hub Medallion */}
              <div className="theme-surface pointer-events-none absolute left-1/2 top-1/2 grid h-[22%] w-[22%] min-h-[88px] min-w-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] shadow-[0_20px_50px_-18px_rgba(20,30,120,0.28)]">
                <div className="flex flex-col items-center gap-1 text-center">
                  <LogoMark />
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--mute)] max-[520px]:text-[9px]">
                    10+ yrs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
