"use client";

import { useState } from "react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { SectionTag } from "@/components/ui/SectionTag";

interface OrbitTech {
  id: string;
  label: string;
  description: string;
  dotColor: string;
  serviceTarget: string;
  angleDeg: number;
}

const OUTER_ORBIT: OrbitTech[] = [
  {
    id: "nodejs",
    label: "Node JS",
    description: "Event-driven APIs, real-time sockets & resilient backends",
    dotColor: "#0a8f7a",
    serviceTarget: "JS development",
    angleDeg: -95,
  },
  {
    id: "android",
    label: "Android",
    description: "Polished native Android apps tuned across hardware tiers",
    dotColor: "#7a2aff",
    serviceTarget: "App development",
    angleDeg: -28,
  },
  {
    id: "ios",
    label: "iOS",
    description: "Fluid iPhone & iPad applications crafted to Apple HIG",
    dotColor: "#e0457b",
    serviceTarget: "App development",
    angleDeg: 36,
  },
  {
    id: "uiux",
    label: "UI/UX design",
    description: "Human-centered flows, tokenized systems & interactive UI",
    dotColor: "#e07b24",
    serviceTarget: "UI/UX design",
    angleDeg: 105,
  },
  {
    id: "reactjs",
    label: "React JS",
    description: "Interactive component interfaces & modern SPAs",
    dotColor: "#2a3cff",
    serviceTarget: "JS development",
    angleDeg: 180,
  },
];

const INNER_ORBIT: OrbitTech[] = [
  {
    id: "laravel",
    label: "Laravel",
    description: "Structured MVC platforms, clean REST APIs & admin portals",
    dotColor: "#e0457b",
    serviceTarget: "PHP development",
    angleDeg: -45,
  },
  {
    id: "webflow",
    label: "Webflow",
    description: "Visual-first marketing sites with semantic CMS & motion",
    dotColor: "#0a8f7a",
    serviceTarget: "WebFlow development",
    angleDeg: 28,
  },
  {
    id: "shopify",
    label: "Shopify",
    description: "High-converting e-commerce storefronts & custom checkouts",
    dotColor: "#d96b27",
    serviceTarget: "JS development",
    angleDeg: 98,
  },
  {
    id: "wordpress",
    label: "WordPress",
    description: "Custom block themes, WooCommerce stores & headless CMS",
    dotColor: "#2a3cff",
    serviceTarget: "WordPress development",
    angleDeg: 165,
  },
  {
    id: "php",
    label: "PHP",
    description: "Reliable enterprise backend services & API integrations",
    dotColor: "#6c2aff",
    serviceTarget: "PHP development",
    angleDeg: -120,
  },
];

function polarCoords(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = (50 + 50 * Math.cos(rad)).toFixed(3);
  const y = (50 + 50 * Math.sin(rad)).toFixed(3);
  return { left: `${x}%`, top: `${y}%` };
}

export function TechEcosystemSection() {
  const [activeTech, setActiveTech] = useState<OrbitTech>(OUTER_ORBIT[4]);

  return (
    <section
      id="ecosystem"
      aria-label="Our technology ecosystem"
      className="section-pad overflow-x-clip"
    >
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-12 max-[980px]:grid-cols-1 max-[980px]:gap-12">
          {/* Left Column: Editorial Intro + Active Orbit Readout */}
          <div>
            <SectionTag label="Tech ecosystem" className="mt-0" />
            <AnimatedHeading className="type-section-title m-0 mt-4 max-w-[540px]">
              Reliable partners in your digital journey
            </AnimatedHeading>

            <p className="m-0 mt-5 max-w-[450px] text-[15.5px] leading-[1.6] text-[var(--mute)]">
              Transforming ideas into digital success across modern frontend,
              scalable backend, CMS, and native mobile platforms.
            </p>

            {/* Active in Orbit Inspection Card */}
            <div className="mt-8 max-w-[480px] rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[0_14px_34px_-22px_rgba(13,16,48,0.16)]">
              <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--mute)]">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: activeTech.dotColor }}
                    className="h-2 w-2 rounded-full transition-colors duration-250"
                  />
                  <span>Active in orbit</span>
                </span>
                <span>Hover any pill</span>
              </div>

              <h3 className="font-display m-0 mt-3 text-[22px] font-extrabold tracking-[-0.025em] text-[var(--ink)]">
                {activeTech.label}
              </h3>
              <p className="m-0 mt-1 text-[13.5px] leading-[1.55] text-[var(--mute)]">
                {activeTech.description}
              </p>
            </div>

            {/* Subtle Orbit Legend */}
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[11.5px] font-medium text-[var(--mute)]">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border border-[var(--brand)]/50"
                />
                <span>Outer orbit · Clockwise</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border border-dashed border-[var(--mute)]/65"
                />
                <span>Inner orbit · Anticlockwise</span>
              </span>
            </div>
          </div>

          {/* Right Column: Concentric Dual-Ring Orbit Stage */}
          <div className="grid place-items-center py-4">
            <div className="orbit-arena relative grid aspect-square w-full max-w-[520px] place-items-center max-[560px]:max-w-[340px] max-[380px]:max-w-[296px]">
              {/* Soft Ambient Aura behind Center Medallion */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--brand) 22%, transparent), transparent 60%)",
                }}
                className="pointer-events-none absolute inset-[22%] rounded-full blur-2xl"
              />

              {/* Outer Orbit Ring (Clockwise) */}
              <div className="orbit-ring-outer pointer-events-none absolute inset-0 rounded-full border border-[var(--line)]">
                {OUTER_ORBIT.map((tech) => {
                  const pos = polarCoords(tech.angleDeg);
                  const isSelected = activeTech.id === tech.id;
                  return (
                    <div
                      key={tech.id}
                      style={pos}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTech(tech)}
                        onFocus={() => setActiveTech(tech)}
                        onClick={() => {
                          setActiveTech(tech);
                          openProjectInquiryModal(tech.serviceTarget);
                        }}
                        className={`orbit-pill-counter-cw inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-display text-[13px] font-bold tracking-[-0.015em] transition-[border-color,box-shadow,transform] duration-200 max-[560px]:px-3 max-[560px]:py-1.5 max-[560px]:text-[11.5px] ${
                          isSelected
                            ? "border-[var(--brand)] bg-[var(--card)] text-[var(--ink)] ring-4 ring-[var(--brand)]/15 shadow-[0_14px_30px_-10px_rgba(42,60,255,0.28)]"
                            : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_10px_24px_-12px_rgba(13,16,48,0.16)] hover:border-[var(--brand)]/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: tech.dotColor }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span>{tech.label}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Inner Orbit Ring (Anticlockwise) */}
              <div className="orbit-ring-inner pointer-events-none absolute inset-[20%] rounded-full border border-dashed border-[var(--line)]">
                {INNER_ORBIT.map((tech) => {
                  const pos = polarCoords(tech.angleDeg);
                  const isSelected = activeTech.id === tech.id;
                  return (
                    <div
                      key={tech.id}
                      style={pos}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTech(tech)}
                        onFocus={() => setActiveTech(tech)}
                        onClick={() => {
                          setActiveTech(tech);
                          openProjectInquiryModal(tech.serviceTarget);
                        }}
                        className={`orbit-pill-counter-ccw inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-display text-[12.5px] font-bold tracking-[-0.015em] transition-[border-color,box-shadow,transform] duration-200 max-[560px]:px-2.5 max-[560px]:py-1 max-[560px]:text-[11px] ${
                          isSelected
                            ? "border-[var(--brand)] bg-[var(--card)] text-[var(--ink)] ring-4 ring-[var(--brand)]/15 shadow-[0_14px_30px_-10px_rgba(42,60,255,0.28)]"
                            : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_10px_24px_-12px_rgba(13,16,48,0.16)] hover:border-[var(--brand)]/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: tech.dotColor }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span>{tech.label}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Center Medallion Hub */}
              <div className="relative z-10 grid h-[126px] w-[126px] place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] shadow-[0_24px_60px_-16px_rgba(42,60,255,0.28)] max-[560px]:h-[96px] max-[560px]:w-[96px]">
                <div className="flex flex-col items-center justify-center text-center">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="mb-1.5 text-[var(--brand)]"
                  >
                    <path
                      d="M12 2.5L20 7.1v9.8L12 21.5l-8-4.6V7.1L12 2.5z"
                      fill="currentColor"
                      fillOpacity="0.18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 2.5L20 7.1 12 11.7 4 7.1 12 2.5z"
                      fill="currentColor"
                    />
                    <path
                      d="M12 11.7v9.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                  <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--ink)] max-[560px]:text-[10px]">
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
