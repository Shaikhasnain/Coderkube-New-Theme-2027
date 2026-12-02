"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRightIcon } from "@animateicons/react/lucide";
import { WORK_PROJECTS } from "@/data/work";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

export function WorkSection() {
  const [activePreview, setActivePreview] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ px: 0, py: 0, tx: 0, ty: 0, active: false });

  useGSAP(
    () => {
      const previewEl = previewRef.current;
      if (!previewEl || !supportsHover()) return;

      const reduced = prefersReducedMotion();
      const setX = gsap.quickSetter(previewEl, "x", "px");
      const setY = gsap.quickSetter(previewEl, "y", "px");
      const setRot = gsap.quickSetter(previewEl, "rotation", "deg");

      const tick = () => {
        const state = posRef.current;
        const factor = reduced ? 1 : 0.14;
        state.px += (state.tx - state.px) * factor;
        state.py += (state.ty - state.py) * factor;
        const tilt = reduced
          ? 0
          : Math.max(-6, Math.min(6, (state.tx - state.px) * 0.05));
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

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-pad"
    >
      <div className="wrap">
        <div
          style={{ marginBottom: "var(--section-header-mb)" }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div>
            <SectionTag label="Our work" className="mb-[18px] mt-0" />
            <AnimatedHeading className="font-display m-0 text-[clamp(40px,6vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              A glimpse
              <br />
              of our work
            </AnimatedHeading>
          </div>
          <p className="m-0 max-w-[340px] text-[var(--mute)]">
            Four recent builds across mobility, e-commerce, fintech and
            coaching.
          </p>
        </div>

        <div
          className="work-list border-b border-[var(--line)]"
          onMouseLeave={() => {
            posRef.current.active = false;
            setActivePreview(null);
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
              }}
              onMouseMove={(e) => {
                if (!supportsHover()) return;
                aimPreview(e.clientX, e.clientY, false);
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

        {/* Cursor-following floating preview card */}
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-40 aspect-[4/5] w-[min(32vw,420px)] overflow-hidden rounded-[26px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] transition-[opacity,scale] duration-300 max-[860px]:hidden ${
            activePreview !== null
              ? "scale-100 opacity-100"
              : "scale-[0.8] opacity-0"
          }`}
        >
          {WORK_PROJECTS.map((project, idx) => {
            const isShown = activePreview === idx;
            return (
              <div
                key={project.id}
                style={
                  {
                    "--c": project.color,
                    clipPath: isShown
                      ? "inset(0% 0% 0% 0%)"
                      : "inset(100% 0% 0% 0%)",
                    zIndex: isShown ? 2 : 1,
                  } as React.CSSProperties
                }
                className="absolute inset-0 grid place-items-center bg-[var(--c)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              >
                <span className="font-display absolute -bottom-[5%] -left-[2%] whitespace-nowrap text-[170px] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.14]">
                  {project.previewLabel}
                </span>

                {project.previewType === "phone" ? (
                  <div className="relative h-[370px] w-[190px] -rotate-6 rounded-[34px] bg-[#0d1030] p-2.5 shadow-[0_40px_70px_-25px_rgba(0,0,0,0.5)]">
                    <div className="font-display flex h-full flex-col gap-2.5 rounded-[26px] bg-white px-3.5 py-[18px] text-[22px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0d1030]">
                      <span className="whitespace-pre-line">
                        {project.previewHeadline}
                      </span>
                      <i className="block h-2.5 rounded-[5px] bg-[#e6e8f5]" />
                      <i className="block flex-1 rounded-[14px] bg-[var(--c)]" />
                      <i className="block h-2.5 rounded-[5px] bg-[#e6e8f5]" />
                    </div>
                  </div>
                ) : (
                  <div className="relative h-[56%] w-[82%] rotate-3 rounded-[14px_14px_4px_4px] bg-[#0d1030] p-2.5 shadow-[0_40px_70px_-25px_rgba(0,0,0,0.6)]">
                    <div className="grid h-full grid-cols-3 content-start gap-2.5 rounded-lg bg-[#f3f4fb] p-3.5">
                      <i className="col-span-full h-20 rounded-lg bg-[var(--c)]" />
                      <i className="h-[70px] rounded-lg bg-[var(--c)] opacity-85" />
                      <i className="h-[70px] rounded-lg bg-[var(--c)] opacity-85" />
                      <i className="h-[70px] rounded-lg bg-[var(--c)] opacity-85" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Centered Spotlight Prompt Above "More projects" CTA matching reference */}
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

          <MagneticButton href="#contact" size="lg">
            More projects
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

