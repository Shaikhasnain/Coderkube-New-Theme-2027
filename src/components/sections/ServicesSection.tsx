"use client";

import { useRef, useState } from "react";
import { CheckIcon } from "@animateicons/react/lucide";
import { SERVICES, type ServiceItem } from "@/data/services";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

function IsoCubeSvg({
  cx,
  cy,
  size = 26,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  size?: number;
  opacity?: number;
}) {
  const dx = size * 0.866;
  const dy = size * 0.5;
  const top = `${cx},${cy - size} ${cx + dx},${cy - dy} ${cx},${cy} ${cx - dx},${cy - dy}`;
  const left = `${cx - dx},${cy - dy} ${cx},${cy} ${cx},${cy + size} ${cx - dx},${cy + dy}`;
  const right = `${cx},${cy} ${cx + dx},${cy - dy} ${cx + dx},${cy + dy} ${cx},${cy + size}`;
  return (
    <g opacity={opacity}>
      <polygon points={top} fill="#ffffff" stroke="#e2e6f5" strokeWidth="1" />
      <polygon points={left} fill="#e8ecf8" stroke="#d5dcf0" strokeWidth="1" />
      <polygon points={right} fill="#d2d9ef" stroke="#c5cde6" strokeWidth="1" />
    </g>
  );
}

function ServiceSculpturalStage({ service }: { service: ServiceItem }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden">
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 52% 44%, color-mix(in srgb, ${service.accent} 16%, transparent), transparent 62%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* 01 WordPress: Isometric 3x3 Matte Cube Matrix + Iridescent Sphere */}
      {service.id === "wordpress" && (
        <svg
          viewBox="0 0 360 320"
          className="h-[78%] w-[78%] drop-shadow-[0_32px_48px_rgba(13,16,48,0.18)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="wpSphere" cx="35%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#ffc2e2" />
              <stop offset="48%" stopColor="#8592ff" />
              <stop offset="100%" stopColor="#2a3cff" />
            </radialGradient>
            <radialGradient id="wpFloor" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0d1030" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0d1030" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="242" rx="92" ry="22" fill="url(#wpFloor)" />
          {[
            [0, 0],
            [1, 0],
            [0, 1],
            [2, 0],
            [0, 2],
            [2, 1],
            [1, 2],
            [2, 2],
          ].map(([gx, gy]) => {
            const stepX = 34;
            const stepY = 19.6;
            const cx = 180 + (gx - gy) * stepX;
            const cy = 122 + (gx + gy) * stepY;
            return <IsoCubeSvg key={`${gx}-${gy}`} cx={cx} cy={cy} size={28} />;
          })}
          <circle cx="180" cy="138" r="44" fill="url(#wpSphere)" />
          <ellipse cx="164" cy="120" rx="14" ry="8" fill="#ffffff" opacity="0.42" />
        </svg>
      )}

      {/* 02 PHP: Exploded Isometric Cubes + Soft Iridescent Capsule Core */}
      {service.id === "php" && (
        <svg
          viewBox="0 0 360 320"
          className="h-[78%] w-[78%] drop-shadow-[0_32px_48px_rgba(13,16,48,0.18)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="phpCore" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="#ffc2e2" />
              <stop offset="48%" stopColor="#7b86ff" />
              <stop offset="100%" stopColor="#2a3cff" />
            </linearGradient>
            <radialGradient id="phpFloor" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0d1030" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0d1030" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="264" rx="84" ry="18" fill="url(#phpFloor)" />
          <IsoCubeSvg cx={116} cy={112} size={22} opacity={0.92} />
          <IsoCubeSvg cx={246} cy={104} size={20} opacity={0.92} />
          <IsoCubeSvg cx={180} cy={84} size={18} opacity={0.85} />
          <rect
            x="138"
            y="88"
            width="84"
            height="148"
            rx="42"
            fill="url(#phpCore)"
          />
          <ellipse cx="166" cy="116" rx="14" ry="26" fill="#ffffff" opacity="0.32" />
          <IsoCubeSvg cx={96} cy={196} size={25} />
          <IsoCubeSvg cx={256} cy={190} size={26} />
          <IsoCubeSvg cx={132} cy={246} size={20} />
          <IsoCubeSvg cx={224} cy={242} size={22} />
        </svg>
      )}

      {/* 03 JS: Precision Isometric Tray Holding 3 Matte & Iridescent Pillars */}
      {service.id === "javascript" && (
        <div className="relative grid h-full w-full place-items-center">
          <div className="relative flex items-center justify-center rounded-[36px] border border-white/95 bg-[linear-gradient(145deg,#ffffff_0%,#dfe5f5_100%)] p-5 shadow-[0_38px_72px_-20px_rgba(13,16,48,0.22)] [transform:perspective(820px)_rotateX(36deg)_rotateZ(-26deg)] max-[640px]:scale-[0.76]">
            <div className="flex gap-3.5">
              <div className="h-[174px] w-[54px] rounded-[27px] border border-white bg-[linear-gradient(160deg,#ffffff_0%,#e6ebf9_100%)] shadow-[inset_0_2px_10px_rgba(255,255,255,0.95),0_12px_24px_-8px_rgba(13,16,48,0.16)]" />
              <div className="h-[174px] w-[54px] rounded-[27px] bg-[linear-gradient(160deg,#c5b4ff_0%,#7b86ff_45%,#2a3cff_100%)] shadow-[0_18px_36px_-10px_rgba(42,60,255,0.45)]" />
              <div className="h-[174px] w-[54px] rounded-[27px] bg-[linear-gradient(160deg,#ffe0b2_0%,#e89b48_68%,#bf6715_100%)] shadow-[0_18px_36px_-10px_rgba(217,130,43,0.4)]" />
            </div>
          </div>
        </div>
      )}

      {/* 04 Mobile: Clean Matte White + Iridescent Gradient Pair Capsules */}
      {service.id === "mobile" && (
        <div className="relative grid h-full w-full place-items-center">
          <div
            aria-hidden="true"
            className="absolute bottom-[20%] h-10 w-52 rounded-full bg-[#0d1030]/12 blur-xl"
          />
          <div className="relative flex items-end justify-center">
            <div className="relative h-[228px] w-[108px] -translate-y-7 translate-x-5 rounded-full border border-white bg-[radial-gradient(circle_at_35%_22%,#ffffff_0%,#edf0f7_62%,#d7dde9_100%)] shadow-[0_30px_58px_-16px_rgba(13,16,48,0.2)]" />
            <div
              style={{
                background:
                  "radial-gradient(circle at 36% 22%, #ffbae3 0%, #9fa5ff 42%, #4755ff 86%, #2a3cff 100%)",
              }}
              className="relative h-[204px] w-[102px] -translate-x-4 translate-y-4 rounded-full shadow-[0_32px_60px_-14px_rgba(71,85,255,0.45)]"
            >
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 h-10 w-6 rounded-full bg-white/30 blur-[2px]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 05 WebFlow: Clean Floating Sculptural Glass Layers */}
      {service.id === "webflow" && (
        <div className="relative grid h-full w-full place-items-center">
          <div className="relative h-[204px] w-[248px] [transform:perspective(820px)_rotateX(34deg)_rotateZ(-22deg)] max-[640px]:scale-[0.78]">
            <div className="absolute inset-0 translate-y-8 rounded-[28px] border border-white/80 bg-white/65 shadow-lg" />
            <div className="absolute inset-0 translate-y-4 rounded-[28px] border border-white/90 bg-white/82 shadow-xl" />
            <div className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-white bg-[linear-gradient(145deg,#ffffff_0%,#e6eaf8_100%)] p-5 shadow-[0_34px_64px_-18px_rgba(13,16,48,0.22)]">
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-16 rounded-full bg-[#d3d9f0]" />
                <span className="h-5 w-5 rounded-full bg-[#e0457b]" />
              </div>
              <div className="h-14 rounded-2xl bg-[linear-gradient(90deg,#2a3cff_0%,#8f9bff_55%,#e0457b_100%)]" />
              <div className="grid grid-cols-3 gap-2">
                <span className="h-8 rounded-xl bg-[#e9edf8]" />
                <span className="h-8 rounded-xl bg-[#e9edf8]" />
                <span className="h-8 rounded-xl bg-[#e9edf8]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const activeIdxRef = useRef(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      // Desktop Pinned Single-Service Cross-Fade Choreography
      mm.add(
        "(min-width: 961px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
        () => {
          const total = SERVICES.length;

          const st = ScrollTrigger.create({
            trigger: section,
            start: "top 76px",
            end: () => `+=${total * 460}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = Math.max(0, Math.min(1, self.progress));
              const nextIdx = Math.min(
                total - 1,
                Math.floor(progress * total * 0.9999)
              );
              if (nextIdx !== activeIdxRef.current) {
                activeIdxRef.current = nextIdx;
                setActiveIndex(nextIdx);
              }
            },
          });

          return () => {
            st.kill();
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <div className="services-pin-root">
      <section
        id="services"
        ref={sectionRef}
        aria-label="Our services"
        className="section-panel-dark min-[961px]:flex min-[961px]:min-h-[calc(100svh-92px)] min-[961px]:flex-col min-[961px]:justify-center min-[961px]:py-12"
      >
        <div
          aria-hidden="true"
          className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-25"
        />

        <div className="wrap relative z-10 w-full">
          {/* Desktop Reference Split: Top-Left Title + Bottom-Left Fading Service + Full-Height Right Stage */}
          <div className="hidden grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] items-stretch gap-16 max-[1180px]:gap-10 min-[961px]:grid">
            {/* Left Column: Header at Top + Single Fading Service at Bottom */}
            <div className="flex min-h-[clamp(440px,66vh,580px)] flex-col justify-between py-2">
              <div>
                <SectionTag
                  label="Our services"
                  className="mt-0 text-[#9aa0c8]"
                />
                <AnimatedHeading className="font-display m-0 mt-4 max-w-[560px] text-[clamp(34px,3.9vw,54px)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
                  Capabilities that scale with
                  <br />
                  your vision.
                </AnimatedHeading>
              </div>

              {/* Single Active Service (100% Pure Fade Transition) */}
              <div className="mt-12 grid grid-cols-1 grid-rows-1 items-end">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  const visibleSkills = service.skills.slice(0, 6);

                  return (
                    <article
                      key={service.id}
                      aria-hidden={!isActive}
                      className={`[grid-area:1/1] transition-opacity duration-500 ease-out ${
                        isActive
                          ? "pointer-events-auto opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    >
                      <span className="font-display block text-[14px] italic font-medium tabular-nums text-[#9aa0c8]">
                        {service.index}
                      </span>

                      <h3 className="font-display m-0 mt-2.5 text-[clamp(24px,2.2vw,30px)] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                        {service.title}
                      </h3>

                      <p className="m-0 mt-2.5 max-w-[440px] text-[14.5px] leading-[1.6] text-[#9aa0c8]">
                        {service.description}
                      </p>

                      <ul className="m-0 mt-6 grid max-w-[440px] list-none grid-cols-2 gap-x-8 gap-y-2.5 p-0">
                        {visibleSkills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#d4d8f2]"
                          >
                            <CheckIcon
                              size={13}
                              aria-hidden="true"
                              className="inline-flex shrink-0 text-[#9aa0c8]"
                            />
                            <span className="truncate">{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right Clean Gallery Visual Container */}
            <div className="relative min-h-[clamp(440px,66vh,580px)] w-full overflow-hidden rounded-[var(--radius-card-lg)] border border-white/12 bg-[radial-gradient(circle_at_50%_40%,#eff2f8_0%,#e2e7f1_55%,#d2dae8_100%)] shadow-[0_36px_90px_-30px_rgba(0,0,0,0.65)]">
              {SERVICES.map((service, idx) => {
                const isShown = idx === activeIndex;
                return (
                  <div
                    key={service.id}
                    aria-hidden={!isShown}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      isShown
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <ServiceSculpturalStage service={service} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Clean Stacked Cards (<= 960px) */}
          <div className="flex flex-col gap-5 min-[961px]:hidden">
            <div className="mb-2">
              <SectionTag label="Our services" className="mt-0 text-[#9aa0c8]" />
              <AnimatedHeading className="font-display m-0 mt-3 text-[clamp(30px,6vw,40px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                Capabilities that scale with your vision.
              </AnimatedHeading>
            </div>

            {SERVICES.map((service) => {
              const visibleSkills = service.skills.slice(0, 6);
              return (
                <article
                  key={`mobile-${service.id}`}
                  className="rounded-[24px] border border-white/12 bg-white/[0.04] p-6"
                >
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-display italic font-medium tabular-nums text-[#9aa0c8]">
                      {service.index}
                    </span>
                    <span className="text-[#8f96c2]">{service.timeline}</span>
                  </div>

                  <h3 className="font-display m-0 text-[22px] font-bold leading-tight text-white">
                    {service.title}
                  </h3>
                  <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#9aa0c8]">
                    {service.description}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 max-[480px]:grid-cols-1">
                    {visibleSkills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 text-[13px] text-[#d4d8f2]"
                      >
                        <CheckIcon
                          size={13}
                          aria-hidden="true"
                          className="inline-flex shrink-0 text-[#9aa0c8]"
                        />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <MagneticButton
                      onClick={() => openProjectInquiryModal(service.title)}
                      size="sm"
                    >
                      Discuss {service.title.split(" ")[0].toLowerCase()}
                    </MagneticButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
