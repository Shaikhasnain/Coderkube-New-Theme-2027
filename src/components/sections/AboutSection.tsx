"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  PauseIcon,
  PlayIcon,
  RotateCwIcon,
} from "@animateicons/react/lucide";
import { GLOBAL_CLIENTS, type GlobalClientItem } from "@/data/site";
import { ABOUT_STATEMENT } from "@/data/testimonials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const GRID_SLOTS = 8;
const STATEMENT_SPLIT_INDEX = ABOUT_STATEMENT.indexOf(". ");
const LEAD_WORDS = (
  STATEMENT_SPLIT_INDEX >= 0
    ? ABOUT_STATEMENT.slice(0, STATEMENT_SPLIT_INDEX + 1)
    : ABOUT_STATEMENT
).split(" ");
const SECONDARY_WORDS =
  STATEMENT_SPLIT_INDEX >= 0
    ? ABOUT_STATEMENT.slice(STATEMENT_SPLIT_INDEX + 2).split(" ")
    : [];

function PartnerMark({ name }: { name: string }) {
  const hash = Array.from(name).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const variant = hash % 6;

  return (
    <div
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--soft)_48%,var(--card))] text-[var(--brand)] transition-colors duration-300 group-hover:border-[var(--brand)]/40 group-hover:bg-[var(--brand)] group-hover:text-white"
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
        {variant === 0 && (
          <>
            <rect
              x="3"
              y="3"
              width="6"
              height="6"
              rx="1.5"
              fill="currentColor"
            />
            <rect
              x="11"
              y="11"
              width="6"
              height="6"
              rx="1.5"
              fill="currentColor"
              opacity="0.55"
            />
            <path
              d="M11 6h6M3 14h6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        )}
        {variant === 1 && (
          <path
            d="M10 2.5L17.5 10 10 17.5 2.5 10 10 2.5z"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.18"
          />
        )}
        {variant === 2 && (
          <>
            <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="10" cy="10" r="2.5" fill="currentColor" />
          </>
        )}
        {variant === 3 && (
          <path
            d="M4 15V7.5L10 3.5l6 4V15H4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.15"
          />
        )}
        {variant === 4 && (
          <>
            <circle cx="7.5" cy="10" r="4" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12.5" cy="10" r="4" stroke="currentColor" strokeWidth="1.6" />
          </>
        )}
        {variant === 5 && (
          <path
            d="M4 14l4.5-4.5 3 3L16 7m0 0h-4m4 0v4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
}

function updateCardSpotlight(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function splitOutcomeMetric(outcome: string): {
  metric: string | null;
  detail: string;
} {
  const match = outcome.match(/^([+\d.]+[%xK★+]*)\s+(.+)$/);
  if (!match) return { metric: null, detail: outcome };
  return { metric: match[1], detail: match[2] };
}

function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const partnerGridRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedSlotRef = useRef<number | null>(null);

  const [slotClients, setSlotClients] = useState<GlobalClientItem[]>(() =>
    GLOBAL_CLIENTS.slice(0, GRID_SLOTS)
  );
  const [recentSlot, setRecentSlot] = useState<number | null>(null);
  const [isRotationPaused, setIsRotationPaused] = useState(false);
  const isRotationPausedRef = useRef(false);
  const slotClientsRef = useRef(slotClients);
  useEffect(() => {
    slotClientsRef.current = slotClients;
  }, [slotClients]);
  useEffect(() => {
    isRotationPausedRef.current = isRotationPaused;
  }, [isRotationPaused]);

  const swapSingleSlot = (forceSlotIdx?: number) => {
    const currentVisible = slotClientsRef.current;
    const visibleNames = new Set(currentVisible.map((c) => c.name));
    const reserve = GLOBAL_CLIENTS.filter((c) => !visibleNames.has(c.name));
    if (reserve.length === 0) return;

    const slotIdx =
      forceSlotIdx ?? Math.floor(Math.random() * GRID_SLOTS);
    const nextClient = reserve[Math.floor(Math.random() * reserve.length)];
    const contentEl = contentRefs.current[slotIdx];

    if (!contentEl || prefersReducedMotion()) {
      setSlotClients((prev) =>
        prev.map((c, idx) => (idx === slotIdx ? nextClient : c))
      );
      return;
    }

    setRecentSlot(slotIdx);
    gsap.to(contentEl, {
      opacity: 0,
      y: -8,
      scale: 0.96,
      rotationX: -14,
      transformPerspective: 700,
      duration: 0.26,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => {
        setSlotClients((prev) =>
          prev.map((c, idx) => (idx === slotIdx ? nextClient : c))
        );

        setTimeout(() => {
          gsap.fromTo(
            contentEl,
            {
              opacity: 0,
              y: 10,
              scale: 0.96,
              rotationX: 14,
              transformPerspective: 700,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationX: 0,
              duration: 0.48,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }, 20);

        setTimeout(() => {
          setRecentSlot((prev) => (prev === slotIdx ? null : prev));
        }, 900);
      },
    });
  };

  useGSAP(
    () => {
      const statementEl = statementRef.current;
      const partnerGridEl = partnerGridRef.current;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (statementEl) {
          const wordEls = Array.from(
            statementEl.querySelectorAll<HTMLSpanElement>(".about-word")
          );
          gsap.set(wordEls, { opacity: 0.16 });

          gsap.to(wordEls, {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: statementEl,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          });
        }

        if (partnerGridEl) {
          const cards = partnerGridEl.querySelectorAll<HTMLElement>(
            ".partner-card"
          );
          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.045,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: partnerGridEl,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }
        }
      });
    },
    { scope: sectionRef }
  );

  // Independent random-sequence 3D-depth swaps across the 4x2 partner grid
  useEffect(() => {
    const gridEl = partnerGridRef.current;
    if (!gridEl || prefersReducedMotion()) return;
    if (GLOBAL_CLIENTS.length <= GRID_SLOTS) return;

    let isVisible = false;
    let queue = shuffleIndices(GRID_SLOTS);
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const swapRandomSlot = () => {
      if (
        !isVisible ||
        document.hidden ||
        prefersReducedMotion() ||
        isRotationPausedRef.current
      ) {
        return;
      }

      if (queue.length === 0) {
        queue = shuffleIndices(GRID_SLOTS);
      }

      let slotIdx = queue.shift()!;
      if (pausedSlotRef.current === slotIdx) {
        queue.push(slotIdx);
        slotIdx = queue.shift()!;
      }

      const contentEl = contentRefs.current[slotIdx];
      const currentVisible = slotClientsRef.current;
      const visibleNames = new Set(currentVisible.map((c) => c.name));
      const reserve = GLOBAL_CLIENTS.filter((c) => !visibleNames.has(c.name));
      if (reserve.length === 0) return;

      const nextClient = reserve[Math.floor(Math.random() * reserve.length)];

      if (!contentEl) {
        setSlotClients((prev) =>
          prev.map((c, idx) => (idx === slotIdx ? nextClient : c))
        );
        return;
      }

      setRecentSlot(slotIdx);
      gsap.to(contentEl, {
        opacity: 0,
        y: -8,
        scale: 0.96,
        rotationX: -14,
        transformPerspective: 700,
        duration: 0.28,
        ease: "power2.in",
        overwrite: "auto",
        onComplete: () => {
          setSlotClients((prev) =>
            prev.map((c, idx) => (idx === slotIdx ? nextClient : c))
          );

          const enterTimer = setTimeout(() => {
            gsap.fromTo(
              contentEl,
              {
                opacity: 0,
                y: 10,
                scale: 0.96,
                rotationX: 14,
                transformPerspective: 700,
              },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                rotationX: 0,
                duration: 0.48,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
          }, 24);
          timeouts.push(enterTimer);

          const clearPulseTimer = setTimeout(() => {
            setRecentSlot((prev) => (prev === slotIdx ? null : prev));
          }, 900);
          timeouts.push(clearPulseTimer);
        },
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(gridEl);

    const startTimer = setTimeout(() => {
      swapRandomSlot();
      intervalId = setInterval(swapRandomSlot, 1850);
    }, 2200);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
      timeouts.forEach(clearTimeout);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="wrap">
      <div className="editorial-row pt-[var(--section-py)]">
        <SectionTag label="Who we are" />

        <div>
          <p ref={statementRef} className="type-statement m-0 mb-9">
            <span className="text-[var(--ink)]">
              {LEAD_WORDS.map((word, idx) => (
                <span key={`lead-${word}-${idx}`}>
                  <span className="about-word inline-block">{word}</span>
                  {idx < LEAD_WORDS.length - 1 || SECONDARY_WORDS.length > 0
                    ? " "
                    : ""}
                </span>
              ))}
            </span>
            {SECONDARY_WORDS.length > 0 && (
              <span className="text-[var(--mute)]">
                {SECONDARY_WORDS.map((word, idx) => (
                  <span key={`sec-${word}-${idx}`}>
                    <span className="about-word inline-block">{word}</span>
                    {idx < SECONDARY_WORDS.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <MagneticButton href="/about-us">About CoderKube</MagneticButton>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-1.5 border-b border-[var(--line)] pb-1 text-[15px] font-medium text-[var(--ink)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <span>Contact us</span>
              <ArrowUpRightIcon
                size={15}
                aria-hidden="true"
                className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Global Partners 4 x 2 Architectural Proof Ledger */}
      <div className="mt-[84px] max-[860px]:mt-14">
        <div className="relative overflow-hidden rounded-[var(--radius-card-lg)] border border-[var(--line)] bg-[var(--card)] p-7 shadow-[var(--shadow-card)] max-[640px]:rounded-[22px] max-[640px]:p-4">
          {/* Header & Interactive Controls Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]"
                />
                Global clients &amp; partners
              </span>
              <span className="text-xs font-medium text-[var(--mute)]">
                {String(GLOBAL_CLIENTS.length).padStart(2, "0")} verified
                engagements · 25+ countries
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => swapSingleSlot()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--mute)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--ink)]"
              >
                <RotateCwIcon
                  size={12}
                  aria-hidden="true"
                  className="inline-flex"
                />
                <span>Shuffle</span>
              </button>
              <button
                type="button"
                onClick={() => setIsRotationPaused((prev) => !prev)}
                aria-label={
                  isRotationPaused
                    ? "Resume automatic partner rotation"
                    : "Pause automatic partner rotation"
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--ink)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                {isRotationPaused ? (
                  <PlayIcon
                    size={11}
                    aria-hidden="true"
                    className="inline-flex"
                  />
                ) : (
                  <PauseIcon
                    size={11}
                    aria-hidden="true"
                    className="inline-flex"
                  />
                )}
                <span>{isRotationPaused ? "Resume" : "Pause"}</span>
              </button>
            </div>
          </div>

          {/* Hairline 4 x 2 Matrix Frame */}
          <div
            ref={partnerGridRef}
            className="grid grid-cols-4 gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] max-[1060px]:grid-cols-2 max-[520px]:grid-cols-1"
          >
            {slotClients.map((client, idx) => {
              const isRecentlySwapped = recentSlot === idx;
              const { metric, detail } = splitOutcomeMetric(client.outcome);

              const innerContent = (
                <div
                  ref={(el) => {
                    contentRefs.current[idx] = el;
                  }}
                  className="relative z-10 flex h-full flex-col justify-between will-change-transform"
                >
                  {/* Top Row: Index + Mark + Sector */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <PartnerMark name={client.name} />
                      <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--mute)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--mute)]">
                        {client.sector}
                      </span>
                      {client.href && (
                        <ArrowUpRightIcon
                          size={14}
                          aria-hidden="true"
                          className="inline-flex text-[var(--brand)] opacity-0 transition-all duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      )}
                    </div>
                  </div>

                  {/* Bottom Row: Partner Display Title + Metric Outcome */}
                  <div className="mt-6">
                    <span className="font-display block text-[clamp(18px,1.5vw,21.5px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {client.name}
                    </span>

                    <div className="mt-3 flex items-baseline gap-2 border-t border-[var(--line)]/75 pt-2.5">
                      {metric && (
                        <strong className="font-display text-[15px] font-extrabold tracking-[-0.02em] text-[var(--brand)]">
                          {metric}
                        </strong>
                      )}
                      <span className="truncate text-[12.5px] font-medium text-[var(--mute)] transition-colors duration-300 group-hover:text-[var(--ink)]">
                        {detail}
                      </span>
                    </div>
                  </div>
                </div>
              );

              const cardClasses =
                "partner-card ck-spotlight group relative flex min-h-[182px] flex-col bg-[var(--card)] p-5 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--soft)_34%,var(--card))] max-[860px]:min-h-[160px]";

              if (client.href) {
                return (
                  <Link
                    key={`slot-${idx}`}
                    href={client.href}
                    onMouseMove={updateCardSpotlight}
                    onMouseEnter={() => {
                      pausedSlotRef.current = idx;
                    }}
                    onMouseLeave={() => {
                      if (pausedSlotRef.current === idx) {
                        pausedSlotRef.current = null;
                      }
                    }}
                    onFocus={() => {
                      pausedSlotRef.current = idx;
                    }}
                    onBlur={() => {
                      if (pausedSlotRef.current === idx) {
                        pausedSlotRef.current = null;
                      }
                    }}
                    className={cardClasses}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--brand)] transition-opacity duration-500 ${
                        isRecentlySwapped
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-65"
                      }`}
                    />
                    {innerContent}
                  </Link>
                );
              }

              return (
                <div
                  key={`slot-${idx}`}
                  onMouseMove={updateCardSpotlight}
                  onMouseEnter={() => {
                    pausedSlotRef.current = idx;
                  }}
                  onMouseLeave={() => {
                    if (pausedSlotRef.current === idx) {
                      pausedSlotRef.current = null;
                    }
                  }}
                  className={cardClasses}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--brand)] transition-opacity duration-500 ${
                      isRecentlySwapped
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-65"
                    }`}
                  />
                  {innerContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
