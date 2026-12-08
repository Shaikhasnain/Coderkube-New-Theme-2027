"use client";

import { useRef, useState } from "react";
import { useIconHover } from "@animateicons/react";
import {
  ClockIcon,
  DownloadIcon,
  EyeIcon,
  LayersIcon,
  LifeBuoyIcon,
  RotateCwIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TargetIcon,
  TrendingUpIcon,
  TrophyIcon,
  UsersIcon,
  WalletIcon,
} from "@animateicons/react/lucide";
import {
  ABOUT_HERO,
  ABOUT_MILESTONES,
  ABOUT_SECOND_STORY,
  ABOUT_STATS,
  COMPANY_BROCHURE,
  VISION_AND_MISSION,
  WHY_CHOOSE_PILLARS,
  type WhyChoosePillar,
} from "@/data/about";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MatterPhysicsStage,
  type PhysicsItem,
} from "@/components/ui/MatterPhysicsStage";
import { EditorialRow, SectionHeader } from "@/components/ui/SectionPrimitives";
import { SectionTag } from "@/components/ui/SectionTag";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { gsap, useGSAP } from "@/lib/gsap";

const LEAD_WORDS = ABOUT_HERO.lead.split(" ");
const APPROACH_WORDS = ABOUT_SECOND_STORY.statement.split(" ");

const CAPABILITY_NOTES: Record<string, string> = {
  "Web design": "Human-centered UI systems, wireframes, and interactive prototypes.",
  "Web development": "Custom WordPress, PHP/Laravel, React, and Next.js engineering.",
  "Android app development": "Native & cross-platform Android builds tuned for scale.",
  "iPhone app development": "Fluid iOS applications crafted to Apple HIG standards.",
  "Cloud services": "Resilient hosting, CI/CD pipelines, and scalable infrastructure.",
  "Digital marketing": "Conversion-oriented campaigns supporting product launches.",
  SEO: "Technical SEO, schema structure, and Core Web Vitals optimization.",
  "Quality assurance": "Automated & manual cross-device testing before every ship.",
  "Support & maintenance": "Proactive security updates, backups, and uptime care.",
};

const ABOUT_DNA_ITEMS: PhysicsItem[] = [
  ...ABOUT_HERO.capabilities.map((cap, idx) => ({
    id: `cap-${idx}`,
    label: cap,
    description: CAPABILITY_NOTES[cap] ?? "Core CoderKube capability.",
    accent:
      idx % 3 === 0 ? "#2a3cff" : idx % 3 === 1 ? "#0a8f7a" : "#6c2aff",
    shape: "pill" as const,
    tone: (idx % 4 === 1
      ? "soft"
      : idx % 4 === 2
        ? "dark"
        : "card") as PhysicsItem["tone"],
  })),
  {
    id: "dna-founded",
    label: "Est. 2015",
    sublabel: "Surat, IN",
    description: "Over 10 years building digital products for global clients.",
    shape: "card",
    tone: "brand",
  },
  {
    id: "dna-clutch",
    label: "Clutch ★",
    sublabel: "2019 Award",
    description: "Recognized among top B2B IT developers on Clutch.",
    shape: "circle",
    tone: "dark",
  },
  {
    id: "dna-team",
    label: "75+",
    sublabel: "Specialists",
    description: "Designers, full-stack engineers, mobile devs & QA.",
    shape: "circle",
    tone: "soft",
  },
];

function PillarGridCell({ pillar }: { pillar: WhyChoosePillar }) {
  const { ref: iconRef, triggerProps } = useIconHover();

  const renderIcon = () => {
    const props = {
      ref: iconRef as React.RefObject<never>,
      size: 18,
      "aria-hidden": true as const,
      className: "inline-flex",
    };

    switch (pillar.icon) {
      case "users":
        return <UsersIcon {...props} />;
      case "layers":
        return <LayersIcon {...props} />;
      case "sparkles":
        return <SparklesIcon {...props} />;
      case "clock":
        return <ClockIcon {...props} />;
      case "award":
        return <TrophyIcon {...props} />;
      case "trending":
        return <TrendingUpIcon {...props} />;
      case "shield":
        return <ShieldCheckIcon {...props} />;
      case "wallet":
        return <WalletIcon {...props} />;
      case "lifebuoy":
        return <LifeBuoyIcon {...props} />;
    }
  };

  return (
    <article
      {...triggerProps}
      className="about-pillar-cell theme-surface group relative border-b border-r border-[var(--line)] bg-[var(--bg)] p-8 transition-colors duration-300 hover:bg-[var(--card)] max-[860px]:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <span
          style={{ color: pillar.accent }}
          className="font-display text-xs font-semibold tabular-nums"
        >
          {pillar.index}
        </span>

        <span
          style={{
            color: pillar.accent,
            backgroundColor: `color-mix(in srgb, ${pillar.accent} 10%, transparent)`,
          }}
          className="grid h-9 w-9 place-items-center rounded-[11px] transition-transform duration-300 group-hover:scale-105"
        >
          {renderIcon()}
        </span>
      </div>

      <h3 className="font-display m-0 mb-2.5 text-[19px] font-bold leading-[1.22] tracking-[-0.02em] text-[var(--ink)]">
        {pillar.title}
      </h3>

      <p className="m-0 text-[14.5px] leading-[1.6] text-[var(--mute)]">
        {pillar.description}
      </p>
    </article>
  );
}

export function AboutPageContent() {
  const [selectedDna, setSelectedDna] = useState<PhysicsItem>(ABOUT_DNA_ITEMS[0]);
  const [dnaZeroG, setDnaZeroG] = useState(false);
  const [dnaBurst, setDnaBurst] = useState(0);

  const pageRef = useRef<HTMLDivElement>(null);
  const leadParagraphRef = useRef<HTMLParagraphElement>(null);
  const approachParagraphRef = useRef<HTMLParagraphElement>(null);
  const { ref: downloadRef, triggerProps: downloadTrigger } = useIconHover();
  const { ref: visionIconRef, triggerProps: visionTrigger } = useIconHover();
  const { ref: missionIconRef, triggerProps: missionTrigger } = useIconHover();

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          root.querySelectorAll(".about-hero-reveal"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          }
        );

        // Word-by-word opacity scrub for Who We Are & Our Approach statements
        [leadParagraphRef.current, approachParagraphRef.current].forEach(
          (paraEl) => {
            if (!paraEl) return;
            const words = Array.from(
              paraEl.querySelectorAll<HTMLSpanElement>(".scrub-word")
            );
            gsap.set(words, { opacity: 0.16 });
            gsap.to(words, {
              opacity: 1,
              stagger: 0.04,
              ease: "none",
              scrollTrigger: {
                trigger: paraEl,
                start: "top 86%",
                end: "bottom 50%",
                scrub: true,
              },
            });
          }
        );

        const cells = root.querySelectorAll(".about-pillar-cell");
        if (cells.length > 0) {
          gsap.fromTo(
            cells,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.04,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cells[0],
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="relative">
      {/* 1. Reference Editorial Hero: "• Company" + Stacked Giant "About / us" + Hexagons */}
      <section className="wrap relative overflow-hidden pb-20 pt-14 max-[860px]:pb-12 max-[860px]:pt-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="hex-spin pointer-events-none absolute right-[5%] top-6 h-[180px] w-[180px] text-[var(--soft)] opacity-90 max-[860px]:h-[108px] max-[860px]:w-[108px]"
        >
          <polygon
            points="60,6 108,33 108,87 60,114 12,87 12,33"
            fill="currentColor"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          style={{ animationDirection: "reverse", animationDuration: "14s" }}
          className="hex-spin pointer-events-none absolute right-[24%] top-[54%] h-[76px] w-[76px] text-[var(--soft)] opacity-85 max-[860px]:hidden"
        >
          <polygon
            points="60,6 108,33 108,87 60,114 12,87 12,33"
            fill="currentColor"
          />
        </svg>

        <div className="about-hero-reveal">
          <SectionTag label={ABOUT_HERO.eyebrow} className="mt-0" />
        </div>

        <h1 className="type-page-hero about-hero-reveal relative z-10 m-0 mt-6">
          <span className="block text-[var(--ink)]">{ABOUT_HERO.topLine}</span>
          <span className="block text-[var(--brand)]">
            {ABOUT_HERO.bottomLine}
          </span>
        </h1>
      </section>

      {/* 2. Who We Are Intro with Scroll-Scrubbed Copy + Capability Pills */}
      <section className="wrap section-divider section-pad">
        <EditorialRow tag="Who we are">
          <p
            ref={leadParagraphRef}
            className="type-statement m-0 max-w-[960px] text-[var(--ink)]"
          >
            {LEAD_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="scrub-word inline-block">{word}</span>
                {idx < LEAD_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          {/* Interactive Matter.js Studio DNA & Capabilities Arena */}
          <div className="mt-10 max-w-[960px]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
                  {selectedDna.label}
                </span>
                <span aria-hidden="true" className="text-[var(--line)]">
                  ·
                </span>
                <span className="text-sm text-[var(--mute)]">
                  {selectedDna.description}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={dnaZeroG}
                  onClick={() => setDnaZeroG((prev) => !prev)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    dnaZeroG
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--brand)]"
                  }`}
                >
                  <SparklesIcon size={13} aria-hidden="true" className="inline-flex" />
                  <span>{dnaZeroG ? "Float: On" : "Float"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDnaBurst((n) => n + 1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  <RotateCwIcon size={13} aria-hidden="true" className="inline-flex" />
                  <span>Shake</span>
                </button>
              </div>
            </div>

            <MatterPhysicsStage
              items={ABOUT_DNA_ITEMS}
              selectedId={selectedDna.id}
              onSelectItem={setSelectedDna}
              zeroGravity={dnaZeroG}
              burstSignal={dnaBurst}
              variant="light"
              heightClassName="h-[340px] max-[640px]:h-[320px]"
              hint="Drag · Toss · Click any capability"
              watermark="STUDIO DNA"
            />
          </div>
        </EditorialRow>
      </section>

      {/* 3. Homepage Interactive Fanned "Numbers" Deck */}
      <AchievementsSection
        showIntro={false}
        stats={ABOUT_STATS}
        className="section-divider"
      />

      {/* 4. Our Approach Story + 2015 / 2019 / Today Timeline */}
      <section className="wrap section-divider section-pad">
        <EditorialRow tag={ABOUT_SECOND_STORY.eyebrow}>
          <p
            ref={approachParagraphRef}
            className="type-statement m-0 max-w-[960px] text-[var(--ink)]"
          >
            {APPROACH_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="scrub-word inline-block">{word}</span>
                {idx < APPROACH_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-[var(--line)] pt-10 max-[740px]:grid-cols-1 max-[740px]:gap-6">
            {ABOUT_MILESTONES.map((milestone) => (
              <div key={milestone.year}>
                <b className="font-display block text-[clamp(30px,3vw,42px)] font-extrabold leading-none tracking-[-0.03em] text-[var(--ink)]">
                  {milestone.year}
                </b>
                <p className="m-0 mt-2.5 max-w-[270px] text-[14.5px] leading-[1.55] text-[var(--mute)]">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </EditorialRow>
      </section>

      {/* 5. Dark --pan Vision & Mission Panel matching site panel standard */}
      <section className="services-panel-bg section-panel-dark">
        <div className="wrap relative">
          <SectionHeader
            tag="Vision & Mission"
            tagClassName="text-[#9aa0c8]"
            title={
              <>
                Driven by purpose,
                <br />
                guided by craft.
              </>
            }
          />

          <div className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1">
            {VISION_AND_MISSION.map((item) => {
              const isVision = item.key === "vision";
              const trigger = isVision ? visionTrigger : missionTrigger;
              return (
                <div
                  key={item.key}
                  {...trigger}
                  style={{
                    borderColor: `color-mix(in srgb, ${item.accent} 34%, rgba(255,255,255,0.12))`,
                  }}
                  className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card-lg)] border bg-white/[0.04] p-10 transition-colors duration-300 hover:bg-white/[0.06] max-[860px]:p-7"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span
                      style={{
                        color: item.accent,
                        backgroundColor: `color-mix(in srgb, ${item.accent} 16%, transparent)`,
                      }}
                      className="grid h-12 w-12 place-items-center rounded-[15px] border border-white/10"
                    >
                      {isVision ? (
                        <EyeIcon
                          ref={visionIconRef}
                          size={22}
                          aria-hidden="true"
                          className="inline-flex"
                        />
                      ) : (
                        <TargetIcon
                          ref={missionIconRef}
                          size={22}
                          aria-hidden="true"
                          className="inline-flex"
                        />
                      )}
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#8f96c2]">
                      {item.index}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display m-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#a6acd4]">
                      {item.label}
                    </h3>
                    <p className="font-display m-0 text-[clamp(20px,2vw,26px)] font-semibold leading-[1.38] tracking-[-0.02em] text-white">
                      {item.statement}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Choose CoderKube + Company Brochure Banner */}
      <section id="why-choose" className="wrap section-pad">
        <div
          style={{ marginBottom: "var(--section-header-mb)" }}
          className="editorial-row items-start"
        >
          <SectionTag label="Why choose CoderKube" className="mt-2" />
          <AnimatedHeading className="type-section-title m-0 max-w-[820px]">
            Choosing the right partner is crucial for your success.
          </AnimatedHeading>
        </div>

        <div className="grid grid-cols-3 overflow-hidden rounded-[var(--radius-card)] border-l border-t border-[var(--line)] max-[1060px]:grid-cols-2 max-[640px]:grid-cols-1">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <PillarGridCell key={pillar.index} pillar={pillar} />
          ))}
        </div>

        {/* Company Brochure Callout Banner */}
        <div
          {...downloadTrigger}
          className="ck-card-lg mt-14 flex flex-wrap items-center justify-between gap-8 p-10 max-[920px]:flex-col max-[920px]:items-start max-[860px]:mt-10 max-[860px]:p-6"
        >
          <div className="flex flex-1 items-center gap-8 max-[680px]:flex-col max-[680px]:items-start max-[680px]:gap-6">
            <div
              aria-hidden="true"
              className="flex h-[136px] w-[114px] shrink-0 -rotate-6 flex-col justify-between rounded-[16px] bg-[#2a3cff] p-4 text-white shadow-[0_20px_42px_-12px_rgba(42,60,255,0.48)] transition-transform duration-300 hover:rotate-0"
            >
              <span className="inline-block h-2 w-7 rounded-full bg-white/40" />
              <div>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Profile
                </span>
                <b className="font-display block text-sm font-extrabold tracking-tight">
                  CoderKube
                </b>
              </div>
            </div>

            <div className="max-w-[600px]">
              <SectionTag label={COMPANY_BROCHURE.eyebrow} className="mt-0" />
              <p className="font-display m-0 mt-3 text-[clamp(20px,2.1vw,27px)] font-bold leading-[1.28] tracking-[-0.025em] text-[var(--ink)]">
                {COMPANY_BROCHURE.title}
              </p>
            </div>
          </div>

          <MagneticButton
            href="#contact"
            size="lg"
            icon={
              <DownloadIcon
                ref={downloadRef}
                size={18}
                aria-hidden="true"
                className="inline-flex shrink-0"
              />
            }
          >
            {COMPANY_BROCHURE.ctaLabel}
          </MagneticButton>
        </div>
      </section>

      {/* 7. Homepage "The Way We Work" Scroll Stage reused */}
      <HowWeWorkSection />
    </div>
  );
}
