"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@animateicons/react/lucide";
import { FAQ_ITEMS } from "@/data/testimonials";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { SectionTag } from "@/components/ui/SectionTag";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0])
  );

  const allOpen = openIndices.size === FAQ_ITEMS.length;

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setOpenIndices((prev) =>
      prev.size === FAQ_ITEMS.length
        ? new Set()
        : new Set(FAQ_ITEMS.map((_, idx) => idx))
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-panel-soft theme-surface"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand) 14%, transparent), transparent 68%)",
        }}
        className="pointer-events-none absolute -right-24 -top-28 h-[460px] w-[460px] rounded-full opacity-75 blur-3xl"
      />

      <div className="wrap relative">
        <div className="grid grid-cols-[minmax(300px,0.78fr)_minmax(0,1.22fr)] items-start gap-12 max-[980px]:grid-cols-1 max-[980px]:gap-8">
          {/* Left Sticky Editorial Intro + High-Contrast Obsidian Concierge Card */}
          <div className="sticky top-[108px] self-start max-[980px]:static">
            <SectionTag label="Good to know" className="mt-0" />
            <AnimatedHeading className="type-section-title m-0 mt-4 text-left">
              <span id="faq-heading">
                <span className="text-[var(--ink)]">Questions,</span>
                <br />
                <span className="text-[var(--mute)]">answered.</span>
              </span>
            </AnimatedHeading>

            <p className="m-0 mt-4 max-w-[380px] text-[15.5px] leading-[1.6] text-[var(--mute)]">
              Transparent answers on how we scope, architect, migrate, and
              care for digital products from day one.
            </p>

            {/* Contrasting Obsidian Discovery Card */}
            <div
              style={{
                backgroundImage:
                  "radial-gradient(420px circle at 90% 12%, rgba(111, 124, 255, 0.24), transparent 60%)",
              }}
              className="mt-8 rounded-[26px] border border-white/10 bg-[#0a0c1e] p-7 text-white shadow-[0_28px_64px_-26px_rgba(7,9,24,0.6)] max-[980px]:mt-6 max-[640px]:p-5"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-[#c7ccf0]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#22c55e]"
                />
                <span>Free discovery call · Replies &lt; 4h</span>
              </div>

              <h3 className="font-display m-0 mb-2 text-[22px] font-extrabold leading-[1.16] tracking-[-0.025em] text-white">
                Still mapping out scope or timelines?
              </h3>
              <p className="m-0 mb-6 text-[14px] leading-[1.6] text-[#aeb4dc]">
                Share your goals or existing repository and our engineering
                leads will outline practical options and ballpark estimates.
              </p>

              <MagneticButton
                onClick={() => openProjectInquiryModal()}
                variant="white"
                size="sm"
              >
                Book free consultation
              </MagneticButton>
            </div>
          </div>

          {/* Right Signature Elevated Accordion Cards */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] tabular-nums text-[var(--mute)]">
                  {String(FAQ_ITEMS.length).padStart(2, "0")} Key topics
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[var(--line)]"
                />
                <span className="text-xs font-medium text-[var(--mute)]">
                  {openIndices.size} expanded
                </span>
              </div>

              <button
                type="button"
                aria-expanded={allOpen}
                onClick={toggleAll}
                className="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndices.has(idx);
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty(
                        "--mx",
                        `${e.clientX - rect.left}px`
                      );
                      e.currentTarget.style.setProperty(
                        "--my",
                        `${e.clientY - rect.top}px`
                      );
                    }}
                    className={`ck-spotlight relative overflow-hidden rounded-[22px] border transition-[border-color,background-color,box-shadow] duration-300 ${
                      isOpen
                        ? "border-[var(--brand)]/55 bg-[var(--card)] shadow-[var(--shadow-card)]"
                        : "border-[var(--line)] bg-[var(--card)]/75 hover:border-[var(--brand)]/35 hover:bg-[var(--card)]"
                    }`}
                  >
                    {/* Subtle Active Left Accent Indicator */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[var(--brand)] transition-opacity duration-300 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <h3 className="m-0 font-normal">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="group grid w-full cursor-pointer grid-cols-[54px_1fr_36px] items-center gap-3 border-0 bg-transparent px-6 py-6 text-left font-display text-[clamp(19px,1.8vw,25px)] font-bold tracking-[-0.025em] text-[var(--ink)] transition-colors duration-250 hover:text-[var(--brand)] max-[640px]:grid-cols-[40px_1fr_32px] max-[640px]:px-5 max-[640px]:py-5"
                      >
                        <span
                          className={`font-display text-xs font-bold tabular-nums transition-colors duration-250 ${
                            isOpen
                              ? "text-[var(--brand)]"
                              : "text-[var(--mute)]"
                          }`}
                        >
                          {item.index}
                        </span>

                        <span>{item.question}</span>

                        <span
                          aria-hidden="true"
                          className={`relative h-[34px] w-[34px] rounded-full border transition-[transform,background-color,color,border-color] duration-300 motion-reduce:transition-none max-[640px]:h-[30px] max-[640px]:w-[30px] ${
                            isOpen
                              ? "rotate-180 border-[var(--brand)] bg-[var(--brand)] text-white"
                              : "border-[var(--line)] bg-[var(--bg)] text-current group-hover:border-[var(--brand)]"
                          }`}
                        >
                          <span className="absolute left-1/2 top-1/2 -ml-1.5 -mt-[1px] h-0.5 w-3 bg-current" />
                          <span
                            className={`absolute left-1/2 top-1/2 -ml-1.5 -mt-[1px] h-0.5 w-3 bg-current transition-transform duration-300 motion-reduce:transition-none ${
                              isOpen ? "rotate-0" : "rotate-90"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[var(--line)]/65 px-6 pb-6 pl-[90px] pt-4 max-[640px]:px-5 max-[640px]:pb-5 max-[640px]:pl-5">
                          <p className="m-0 max-w-[660px] text-[15.5px] leading-[1.65] text-[var(--mute)] max-[640px]:text-[14.5px]">
                            {item.answer}
                          </p>
                          <button
                            type="button"
                            onClick={() => openProjectInquiryModal()}
                            className="mt-4 inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-xs font-semibold text-[var(--brand)] transition-opacity hover:opacity-80"
                          >
                            <span>Discuss this in a free call</span>
                            <ArrowUpRightIcon
                              size={13}
                              aria-hidden="true"
                              className="inline-flex"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
