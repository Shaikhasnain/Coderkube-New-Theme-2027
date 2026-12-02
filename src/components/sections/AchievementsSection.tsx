"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ACHIEVEMENT_HIGHLIGHTS,
  ACHIEVEMENT_STATEMENT,
  ACHIEVEMENT_STATS,
  type AchievementStat,
} from "@/data/testimonials";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

const REST_POSES = [
  { rot: -5.5, y: 14 },
  { rot: 2.5, y: -6 },
  { rot: -2.2, y: 8 },
  { rot: 5, y: 16 },
] as const;

interface CardTheme {
  surface: string;
  indexText: string;
  pill: string;
  dotColor?: string;
  numberText: string;
  suffixColor: string;
  titleText: string;
  detailText: string;
}

const CARD_THEMES: CardTheme[] = [
  {
    surface: "border-white/[0.12] bg-[var(--pan)] text-[#eceeff]",
    indexText: "text-[#9aa0c8]",
    pill: "border-white/[0.15] bg-white/[0.06] text-[#c7ccf0]",
    dotColor: "#6f7cff",
    numberText: "text-white",
    suffixColor: "#6f7cff",
    titleText: "text-white",
    detailText: "text-[#9aa0c8]",
  },
  {
    surface: "border-white/20 bg-[#2a3cff] text-white",
    indexText: "text-white/75",
    pill: "border-white/25 bg-white/15 text-white",
    dotColor: "#ffffff",
    numberText: "text-white",
    suffixColor: "#dbe0ff",
    titleText: "text-white",
    detailText: "text-white/80",
  },
  {
    surface: "border-[var(--line)] bg-[var(--card)] text-[var(--ink)]",
    indexText: "text-[var(--mute)]",
    pill: "border-[var(--line)] bg-[var(--bg)]/70 text-[var(--mute)]",
    numberText: "text-[var(--ink)]",
    suffixColor: "#0a8f7a",
    titleText: "text-[var(--ink)]",
    detailText: "text-[var(--mute)]",
  },
  {
    surface: "border-[var(--line)] bg-[var(--soft)] text-[var(--ink)]",
    indexText: "text-[var(--mute)]",
    pill: "border-[var(--brand)]/20 bg-[var(--card)]/60 text-[var(--ink)]",
    numberText: "text-[var(--ink)]",
    suffixColor: "var(--brand)",
    titleText: "text-[var(--ink)]",
    detailText: "text-[var(--mute)]",
  },
];

interface AchievementsSectionProps {
  stats?: AchievementStat[];
  showIntro?: boolean;
  className?: string;
}

export function AchievementsSection({
  stats = ACHIEVEMENT_STATS,
  showIntro = true,
  className = "",
}: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLElement | null)[]>([]);
  const hasEnteredRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isDesktopDeck = () =>
    typeof window !== "undefined" &&
    window.innerWidth > 900 &&
    !prefersReducedMotion();

  const animateDeck = useCallback((hoveredIdx: number | null) => {
    setActiveIndex(hoveredIdx);
    if (!isDesktopDeck()) return;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pose = REST_POSES[idx] ?? { rot: 0, y: 0 };

      if (hoveredIdx === null) {
        gsap.to(el, {
          x: 0,
          y: pose.y,
          rotation: pose.rot,
          scale: 1,
          opacity: 1,
          zIndex: idx + 1,
          duration: 0.56,
          ease: "power3.out",
          overwrite: "auto",
          force3D: true,
        });
        return;
      }

      if (idx === hoveredIdx) {
        gsap.to(el, {
          x: 0,
          y: -20,
          rotation: 0,
          scale: 1.07,
          opacity: 1,
          zIndex: 30,
          duration: 0.44,
          ease: "power3.out",
          overwrite: "auto",
          force3D: true,
        });
      } else {
        const dist = idx - hoveredIdx;
        const dir = Math.sign(dist);
        const spreadX = dir * (38 + Math.abs(dist) * 14);
        const tilt = pose.rot + dir * 1.4;

        gsap.to(el, {
          x: spreadX,
          y: pose.y + 4,
          rotation: tilt,
          scale: 0.98,
          opacity: 0.96,
          zIndex: 10 - Math.abs(dist),
          duration: 0.48,
          ease: "power3.out",
          overwrite: "auto",
          force3D: true,
        });
      }
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
        const cards = cardRefs.current.filter(
          (el): el is HTMLDivElement => el !== null
        );

        cards.forEach((card, idx) => {
          const pose = REST_POSES[idx] ?? { rot: 0, y: 0 };
          gsap.set(card, {
            opacity: 0,
            y: pose.y + 44,
            rotation: pose.rot * 1.4,
            scale: 0.92,
            zIndex: idx + 1,
            force3D: true,
          });
        });

        if (cards.length > 0) {
          gsap.to(cards, {
            opacity: 1,
            y: (idx) => REST_POSES[idx]?.y ?? 0,
            rotation: (idx) => REST_POSES[idx]?.rot ?? 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            force3D: true,
            onComplete: () => {
              hasEnteredRef.current = true;
            },
            scrollTrigger: {
              trigger: cards[0],
              start: "top 85%",
              once: true,
            },
          });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", () => {
        const cards = cardRefs.current.filter(
          (el): el is HTMLDivElement => el !== null
        );
        gsap.set(cards, { clearProps: "x,y,rotation,scale,zIndex" });

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cards[0],
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        numberRefs.current.forEach((el, idx) => {
          if (!el || !stats[idx]) return;
          const target = stats[idx].target;
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.35,
            delay: idx * 0.08,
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
        const cards = cardRefs.current.filter(
          (el): el is HTMLDivElement => el !== null
        );
        gsap.set(cards, { clearProps: "transform,opacity,zIndex" });
        numberRefs.current.forEach((el, idx) => {
          if (!el || !stats[idx]) return;
          el.textContent = String(stats[idx].target);
        });
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth <= 900) {
        cardRefs.current.forEach((card) => {
          if (card) gsap.set(card, { clearProps: "transform,zIndex" });
        });
        setActiveIndex(null);
      } else if (hasEnteredRef.current) {
        animateDeck(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [animateDeck]);

  return (
    <section
      ref={sectionRef}
      className={`section-pad ${className}`}
    >
      <div className="wrap">
        {showIntro && (
          <div className="editorial-row">
            <div>
              <SectionTag label="Our achievements" />
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)]">
                <span aria-hidden="true" className="text-[11px] text-[#f5a623]">
                  ★
                </span>
                <span>Clutch Award · 2019</span>
              </div>
            </div>

            <div>
              <p className="type-statement m-0">
                {ACHIEVEMENT_STATEMENT}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-[13px] font-medium text-[var(--mute)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Interactive Fanned Card Deck matching the video interaction & CoderKube tokens */}
        <div
          onMouseLeave={() => {
            if (supportsHover()) animateDeck(null);
          }}
          className={`${
            showIntro
              ? "mt-20 py-8 max-[900px]:mt-12"
              : "mt-0 py-4"
          } flex items-center justify-center max-[900px]:grid max-[900px]:grid-cols-2 max-[900px]:gap-4 max-[900px]:py-0 max-[540px]:grid-cols-1`}
        >
          {stats.map((stat, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const isHighlighted = activeIndex === idx;

            return (
              <div
                key={stat.label}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                tabIndex={0}
                onMouseEnter={() => {
                  if (supportsHover()) animateDeck(idx);
                }}
                onFocus={() => animateDeck(idx)}
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node | null)) {
                    animateDeck(null);
                  }
                }}
                style={{
                  boxShadow: isHighlighted
                    ? "0 36px 76px -22px rgba(13, 16, 48, 0.36)"
                    : "0 22px 48px -22px rgba(13, 16, 48, 0.22)",
                }}
                className={`theme-surface relative -ml-7 flex min-h-[296px] w-[268px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border p-7 transition-[box-shadow,border-color] duration-300 first:ml-0 focus-visible:outline-2 focus-visible:outline-[var(--brand)] max-[1140px]:-ml-8 max-[1140px]:min-h-[268px] max-[1140px]:w-[232px] max-[1140px]:p-6 max-[900px]:ml-0 max-[900px]:min-h-[230px] max-[900px]:w-full ${theme.surface}`}
              >
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-display font-semibold uppercase tracking-[0.1em] tabular-nums ${theme.indexText}`}
                  >
                    {stat.index}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${theme.pill}`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: theme.dotColor ?? stat.accent }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    {stat.tag}
                  </span>
                </div>

                {/* Giant Metric */}
                <div className="mt-8 max-[900px]:mt-5">
                  <b
                    className={`font-display block text-[clamp(44px,4.4vw,66px)] font-extrabold leading-none tracking-[-0.05em] tabular-nums ${theme.numberText}`}
                  >
                    <i
                      ref={(el) => {
                        numberRefs.current[idx] = el;
                      }}
                      className="not-italic"
                    >
                      {stat.target}
                    </i>
                    <sup
                      style={{ color: theme.suffixColor }}
                      className="ml-0.5 inline-block text-[0.48em]"
                    >
                      {stat.suffix}
                    </sup>
                  </b>

                  <h3
                    className={`font-display mb-1.5 mt-4 text-[19px] font-semibold tracking-[-0.02em] ${theme.titleText}`}
                  >
                    {stat.label}
                  </h3>
                  <p className={`m-0 text-[13px] leading-snug ${theme.detailText}`}>
                    {stat.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
