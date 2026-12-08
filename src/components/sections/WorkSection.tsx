"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  LayoutGridIcon,
  ListIcon,
} from "@animateicons/react/lucide";
import { WORK_PROJECTS, type ProjectItem } from "@/data/work";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { ViewCursor, type ViewCursorHandle } from "@/components/ui/ViewCursor";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

type WorkViewMode = "list" | "bento";

const PROJECT_OUTCOMES: Record<string, string> = {
  lynk: "40% faster dispatch",
  "acai-amsterdam": "+38% conversion lift",
  heu: "120K+ active wallets",
  peeq: "86% cohort completion",
};

const PROJECT_BACKDROPS: Record<string, string> = {
  lynk: "radial-gradient(circle at 20% 20%, rgba(255,214,84,0.45), transparent 58%), linear-gradient(145deg, #1b1606 0%, #3d2c02 45%, #c98f00 100%)",
  "acai-amsterdam":
    "radial-gradient(circle at 80% 22%, rgba(224,69,123,0.34), transparent 56%), linear-gradient(145deg, #0d0e17 0%, #1c1730 55%, #371e4e 100%)",
  heu: "radial-gradient(circle at 75% 20%, rgba(143,155,255,0.42), transparent 55%), linear-gradient(145deg, #09114a 0%, #1629b8 55%, #2a3cff 100%)",
  peeq: "radial-gradient(circle at 25% 20%, rgba(143,155,255,0.32), transparent 58%), linear-gradient(145deg, #130c29 0%, #2b1d57 52%, #4e3694 100%)",
};

function ProjectMockupScene({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const scaleClass = compact ? "scale-[0.88]" : "scale-100";
  const backdrop = PROJECT_BACKDROPS[project.id] ?? project.color;

  return (
    <div
      style={{ background: backdrop }}
      className="relative grid h-full w-full place-items-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-50"
      />

      <span
        aria-hidden="true"
        style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.14)" }}
        className={`font-display pointer-events-none absolute -bottom-[7%] -right-[2%] select-none whitespace-nowrap font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent ${
          compact ? "text-[116px]" : "text-[168px]"
        }`}
      >
        {project.previewLabel}
      </span>

      {project.id === "lynk" && (
        <div
          className={`relative z-10 flex items-center gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] ${scaleClass}`}
        >
          <div className="h-[238px] w-[138px] -rotate-3 rounded-[26px] border border-white/25 bg-[#0a0d26] p-2 shadow-[0_30px_60px_-18px_rgba(0,0,0,0.65)]">
            <div className="flex h-full flex-col justify-between rounded-[20px] bg-[#12173d] p-3 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-white/65">
                  Driver Live
                </span>
                <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
              </div>

              <div className="rounded-xl bg-white/[0.08] p-2.5">
                <span className="block text-[9px] text-white/70">
                  Daily earnings
                </span>
                <b className="font-display text-lg font-extrabold text-[#f5b400]">
                  $1,240
                </b>
              </div>

              <svg
                viewBox="0 0 110 46"
                className="h-10 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 38 C28 36, 34 12, 58 18 C80 24, 86 8, 104 10"
                  stroke="#f5b400"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="6" cy="38" r="3.5" fill="#ffffff" />
                <circle cx="104" cy="10" r="4" fill="#4ade80" />
              </svg>

              <div className="flex items-center justify-between rounded-lg bg-[#f5b400] px-2.5 py-1.5 text-[10px] font-bold text-[#0d1030]">
                <span>Accept Ride</span>
                <span>2 min</span>
              </div>
            </div>
          </div>

          <div className="hidden flex-col gap-2.5 sm:flex">
            <div className="rounded-2xl border border-white/20 bg-[#0a0d26]/85 px-4 py-3 text-white shadow-xl backdrop-blur-md">
              <span className="block text-[10px] uppercase tracking-wider text-white/60">
                Uptime SLA
              </span>
              <b className="font-display text-lg font-extrabold text-white">
                99.95%
              </b>
            </div>
            <div className="rounded-2xl border border-white/20 bg-[#0a0d26]/85 px-4 py-3 text-white shadow-xl backdrop-blur-md">
              <span className="block text-[10px] uppercase tracking-wider text-white/60">
                Driver Rating
              </span>
              <b className="font-display text-lg font-extrabold text-[#f5b400]">
                4.8 ★
              </b>
            </div>
          </div>
        </div>
      )}

      {project.id === "acai-amsterdam" && (
        <div
          className={`relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] ${scaleClass}`}
        >
          <div className="w-[274px] rotate-2 rounded-[18px] border border-white/20 bg-[#0f111c] p-2.5 shadow-[0_32px_60px_-18px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:rotate-0">
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
              </div>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/75">
                acaiamsterdam.nl
              </span>
            </div>

            <div className="space-y-2 rounded-xl bg-white p-3 text-[#0d1030]">
              <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-[#5b2aff] via-[#9030ff] to-[#e0457b] p-3 text-white">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-white/80">
                    Organic Reserve
                  </span>
                  <b className="font-display text-sm font-extrabold leading-tight">
                    Pure Amazonian
                    <br />
                    Superfruits
                  </b>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 font-display text-[11px] font-bold text-[#0d1030]">
                  €34
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#f2f4fb] p-2">
                  <span className="block text-[9px] text-[#5b6080]">Speed</span>
                  <b className="font-display text-xs font-extrabold">
                    0.9s LCP
                  </b>
                </div>
                <div className="rounded-lg bg-[#eefaf6] p-2">
                  <span className="block text-[9px] text-[#0a8f7a]">
                    Retention
                  </span>
                  <b className="font-display text-xs font-extrabold text-[#0a8f7a]">
                    +62%
                  </b>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.id === "heu" && (
        <div
          className={`relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] ${scaleClass}`}
        >
          <div className="h-[244px] w-[144px] -rotate-3 rounded-[28px] border border-white/25 bg-[#0a0d26] p-2 shadow-[0_32px_60px_-18px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:rotate-0">
            <div className="flex h-full flex-col justify-between rounded-[22px] bg-white p-3 text-[#0d1030]">
              <div className="flex items-center justify-between">
                <b className="font-display text-xs font-extrabold">Heu Wallet</b>
                <span className="rounded-full bg-[#e2e5ff] px-2 py-0.5 text-[9px] font-bold text-[#1c3bff]">
                  2.4x
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="rounded-xl bg-[#0d1030] p-2.5 text-white shadow-md">
                  <span className="block text-[8px] text-white/65">
                    PLATINUM CARD
                  </span>
                  <b className="font-mono text-[10px] tracking-wider">
                    •••• 4291
                  </b>
                </div>
                <div className="-mt-2 rounded-xl bg-[#1c3bff] p-2.5 text-white shadow-md">
                  <span className="block text-[8px] text-white/75">
                    NEARBY PERK
                  </span>
                  <b className="font-display text-[11px] font-bold">
                    25% Off · 120m
                  </b>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#e6e8f5] pt-2 text-[9px] font-medium text-[#5b6080]">
                <span>Sub-200ms API</span>
                <span className="text-[#1c3bff]">Live →</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.id === "peeq" && (
        <div
          className={`relative z-10 flex items-center gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] ${scaleClass}`}
        >
          <div className="w-[290px] rotate-1 rounded-[18px] border border-white/20 bg-[#120d26] p-2.5 shadow-[0_32px_60px_-18px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:rotate-0">
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
              </div>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/75">
                peeq.coaching
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl bg-[#1e153e] p-3 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-[9px] text-[#b4bcff]">
                    Executive Cohort
                  </span>
                  <b className="font-display text-sm font-extrabold">
                    Emotional IQ
                  </b>
                </div>
                <span className="rounded-full bg-[#6c2aff] px-2.5 py-0.5 font-display text-[11px] font-bold">
                  86% Done
                </span>
              </div>

              <svg
                viewBox="0 0 220 52"
                className="h-12 w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="peeqGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8f9bff" />
                    <stop offset="100%" stopColor="#ff7ab8" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 44 C42 42, 58 20, 96 24 C132 28, 152 8, 214 10"
                  stroke="url(#peeqGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="214" cy="10" r="4" fill="#ffffff" />
              </svg>

              <div className="flex items-center justify-between text-[10px] text-[#b4bcff]">
                <span>25+ Enterprise Teams</span>
                <span className="font-semibold text-white">Laravel + React</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkSection() {
  const [viewMode, setViewMode] = useState<WorkViewMode>("list");
  const [activePreview, setActivePreview] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const viewCursorRef = useRef<ViewCursorHandle>(null);
  const posRef = useRef({ px: 0, py: 0, tx: 0, ty: 0, active: false });

  useGSAP(
    () => {
      const previewEl = previewRef.current;
      if (!previewEl || !supportsHover()) return;

      const reduced = prefersReducedMotion();
      const setX = gsap.quickSetter(previewEl, "x", "px");
      const setY = gsap.quickSetter(previewEl, "y", "px");
      const setRot = gsap.quickSetter(previewEl, "rotation", "deg");

      const tick = (_time: number, deltaMs: number) => {
        const state = posRef.current;
        const dt = Math.min(0.05, deltaMs / 1000);
        const factor = reduced ? 1 : 1 - Math.exp(-9 * dt);
        state.px += (state.tx - state.px) * factor;
        state.py += (state.ty - state.py) * factor;
        const tilt = reduced
          ? 0
          : Math.max(-6, Math.min(6, (state.tx - state.px) * 0.045));
        setX(state.px);
        setY(state.py);
        setRot(tilt);
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (viewMode !== "bento") return;
      const gridEl = bentoGridRef.current;
      if (!gridEl) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gridEl.querySelectorAll<HTMLElement>(".bento-work-card");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: gridEl,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [viewMode] }
  );

  const updateCardSpotlight = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const aimPreview = (clientX: number, clientY: number, snap = false) => {
    const previewEl = previewRef.current;
    if (!previewEl) return;
    const width = previewEl.offsetWidth || 380;
    const height = previewEl.offsetHeight || 475;
    let tx = clientX + 34;
    if (tx + width > window.innerWidth - 20) {
      tx = clientX - width - 34;
    }
    const ty = Math.max(
      12,
      Math.min(window.innerHeight - height - 12, clientY - height / 2)
    );
    posRef.current.tx = tx;
    posRef.current.ty = ty;
    if (snap) {
      posRef.current.px = tx;
      posRef.current.py = ty;
    }
  };

  const switchMode = (nextMode: WorkViewMode) => {
    if (nextMode === viewMode) return;
    posRef.current.active = false;
    setActivePreview(null);
    viewCursorRef.current?.leave();
    setViewMode(nextMode);
  };

  return (
    <section id="work" ref={sectionRef} className="section-pad">
      <ViewCursor ref={viewCursorRef} label="View" />
      <div className="wrap">
        <div
          style={{ marginBottom: "var(--section-header-mb)" }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div>
            <SectionTag label="Our work" className="mb-[18px] mt-0" />
            <AnimatedHeading className="font-display m-0 text-[clamp(40px,6vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              <span className="text-[var(--ink)]">A glimpse</span>
              <br />
              <span className="text-[var(--mute)]">of our work</span>
            </AnimatedHeading>
          </div>

          <div className="flex flex-col items-end gap-4 max-[860px]:items-start">
            <p className="m-0 max-w-[340px] text-right text-[var(--mute)] max-[860px]:text-left">
              Four recent builds across mobility, e-commerce, fintech and
              coaching.
            </p>

            {/* Editorial List / Asymmetric Bento View Switcher */}
            <div
              role="group"
              aria-label="Work layout view"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--card)] p-1 shadow-[0_10px_24px_-14px_rgba(13,16,48,0.16)]"
            >
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                onClick={() => switchMode("list")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  viewMode === "list"
                    ? "bg-[var(--brand)] text-white"
                    : "bg-transparent text-[var(--mute)] hover:text-[var(--ink)]"
                }`}
              >
                <ListIcon size={14} aria-hidden="true" className="inline-flex" />
                <span>List</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "bento"}
                onClick={() => switchMode("bento")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  viewMode === "bento"
                    ? "bg-[var(--brand)] text-white"
                    : "bg-transparent text-[var(--mute)] hover:text-[var(--ink)]"
                }`}
              >
                <LayoutGridIcon
                  size={14}
                  aria-hidden="true"
                  className="inline-flex"
                />
                <span>Bento</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "list" ? (
          <div
            className="work-list border-b border-[var(--line)]"
            onMouseLeave={() => {
              posRef.current.active = false;
              setActivePreview(null);
              viewCursorRef.current?.leave();
            }}
          >
            {WORK_PROJECTS.map((project, idx) => (
              <Link
                key={project.id}
                href={project.href}
                style={{ "--c": project.color } as React.CSSProperties}
                onMouseEnter={(e) => {
                  if (!supportsHover()) return;
                  aimPreview(e.clientX, e.clientY, !posRef.current.active);
                  posRef.current.active = true;
                  setActivePreview(idx);
                  viewCursorRef.current?.enter(e.clientX, e.clientY);
                }}
                onMouseMove={(e) => {
                  if (!supportsHover()) return;
                  aimPreview(e.clientX, e.clientY, false);
                  viewCursorRef.current?.move(e.clientX, e.clientY);
                }}
                className="work-row group grid grid-cols-[1.3fr_1fr_56px] items-center gap-[30px] border-t border-[var(--line)] py-10 transition-[opacity,padding] duration-300 max-[860px]:grid-cols-[1fr_48px] max-[860px]:gap-3.5 max-[860px]:border-l-[6px] max-[860px]:border-l-[var(--c)] max-[860px]:py-7 max-[860px]:pl-[18px]"
              >
                <div className="max-[860px]:col-start-1 max-[860px]:row-start-1">
                  <small className="mb-2 block text-[15px] text-[var(--mute)]">
                    {project.category}
                  </small>
                  <h3 className="font-display m-0 text-[clamp(44px,7vw,112px)] font-extrabold leading-[0.95] tracking-[-0.045em]">
                    {project.title}
                  </h3>
                </div>

                <div className="max-[860px]:col-span-full max-[860px]:row-start-2">
                  <div className="mb-4 hidden h-[210px] overflow-hidden rounded-[20px] border border-[var(--line)] max-[860px]:block">
                    <ProjectMockupScene project={project} compact />
                  </div>

                  <p className="m-0 mb-4 max-w-[480px] text-[var(--mute)]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--line)] px-[13px] py-[5px] text-[13px] text-[var(--mute)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="grid h-[52px] w-[52px] place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_12px_26px_-12px_rgba(13,16,48,0.18)] transition-[background-color,color,transform,border-color,box-shadow] duration-300 group-hover:rotate-12 group-hover:border-[#2a3cff] group-hover:bg-[#2a3cff] group-hover:text-white group-hover:shadow-[0_18px_36px_-10px_rgba(42,60,255,0.42)] group-focus-visible:rotate-12 group-focus-visible:border-[#2a3cff] group-focus-visible:bg-[#2a3cff] group-focus-visible:text-white max-[860px]:col-start-2 max-[860px]:row-start-1 max-[860px]:h-[46px] max-[860px]:w-[46px]"
                >
                  <ArrowUpRightIcon size={20} className="inline-flex" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          /* Asymmetric 12-Column Editorial Bento Showcase */
          <div
            ref={bentoGridRef}
            className="grid grid-cols-12 gap-6 max-[960px]:grid-cols-1"
          >
            {WORK_PROJECTS.map((project, idx) => {
              const isWide = idx === 0 || idx === 3;
              const outcome = PROJECT_OUTCOMES[project.id];

              return (
                <Link
                  key={project.id}
                  href={project.href}
                  onMouseMove={updateCardSpotlight}
                  className={`bento-work-card ck-card-lg ck-spotlight group flex flex-col overflow-hidden transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/45 hover:shadow-[var(--shadow-card-hover)] ${
                    isWide
                      ? "col-span-7 max-[960px]:col-span-1"
                      : "col-span-5 max-[960px]:col-span-1"
                  }`}
                >
                  {/* Full-Bleed Atmospheric Artwork Canvas with Floating Pill Bar */}
                  <div className="relative h-[320px] w-full overflow-hidden max-[640px]:h-[250px]">
                    <ProjectMockupScene project={project} compact />

                    {/* Top Floating Overlay Bar */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md">
                        <span className="font-display tabular-nums opacity-75">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span aria-hidden="true" className="opacity-45">
                          ·
                        </span>
                        <span>{project.category}</span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-[background-color,color,transform,border-color] duration-300 group-hover:rotate-12 group-hover:border-white group-hover:bg-white group-hover:text-[#0d1030]"
                      >
                        <ArrowUpRightIcon size={17} className="inline-flex" />
                      </span>
                    </div>
                  </div>

                  {/* Clean Editorial Footer */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 p-7 max-[640px]:p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display m-0 text-[clamp(24px,2.2vw,32px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                          {project.title}
                        </h3>
                        {outcome && (
                          <span className="rounded-full border border-[var(--brand)]/20 bg-[var(--soft)] px-3 py-1 text-xs font-semibold text-[var(--ink)]">
                            {outcome}
                          </span>
                        )}
                      </div>

                      <p className="m-0 mt-2.5 line-clamp-2 text-[15px] leading-[1.58] text-[var(--mute)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                      <span className="text-xs font-medium text-[var(--mute)]">
                        {project.tags.join(" · ")}
                      </span>
                      <span className="font-display inline-flex items-center gap-1 text-xs font-bold text-[var(--brand)] opacity-80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                        <span>View build</span>
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Cursor-following floating preview card (List mode desktop) */}
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-40 aspect-[4/5] w-[min(32vw,420px)] overflow-hidden rounded-[26px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] transition-[opacity,scale] duration-300 max-[860px]:hidden ${
            viewMode === "list" && activePreview !== null
              ? "scale-100 opacity-100"
              : "scale-[0.8] opacity-0"
          }`}
        >
          {WORK_PROJECTS.map((project, idx) => {
            const isShown = viewMode === "list" && activePreview === idx;
            return (
              <div
                key={project.id}
                style={{
                  clipPath: isShown
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(100% 0% 0% 0%)",
                  zIndex: isShown ? 2 : 1,
                }}
                className="absolute inset-0 transition-[clip-path] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              >
                <ProjectMockupScene project={project} />
              </div>
            );
          })}
        </div>

        {/* Centered Spotlight Prompt Above "More projects" CTA */}
        <div className="mx-auto mt-20 flex max-w-[640px] flex-col items-center text-center max-[860px]:mt-14">
          <h3
            style={{
              backgroundImage:
                "linear-gradient(100deg, var(--ink) 0%, var(--brand) 58%, #9aa4ff 100%)",
            }}
            className="font-display m-0 bg-clip-text text-[clamp(36px,4.5vw,58px)] font-extrabold leading-[1.02] tracking-[-0.04em] text-transparent"
          >
            Explore more of our
            <br />
            projects
          </h3>

          <p className="m-0 mb-8 mt-4 max-w-[360px] text-[15px] leading-[1.55] text-[var(--mute)]">
            See all recent builds in detail on our dedicated case-study
            showcase.
          </p>

          <MagneticButton href="/portfolio" size="lg">
            More projects
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
