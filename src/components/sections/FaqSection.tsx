"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/testimonials";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="pb-[120px] pt-0 max-[860px]:pb-20">
      <div className="wrap">
        <div className="mb-10 grid grid-cols-[200px_1fr] gap-10 max-[860px]:grid-cols-1 max-[860px]:gap-3.5">
          <SectionTag label="Good to know" />
          <AnimatedHeading className="font-display m-0 text-left text-[clamp(36px,5vw,72px)] font-extrabold leading-none tracking-[-0.04em]">
            Questions, answered.
          </AnimatedHeading>
        </div>

        <div className="border-t border-[var(--line)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3 className="m-0 font-normal">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === idx ? null : idx))
                    }
                    className="group grid w-full cursor-pointer grid-cols-[70px_1fr_40px] items-center border-0 border-b border-[var(--line)] bg-transparent py-[30px] text-left font-display text-[clamp(22px,2.6vw,38px)] font-semibold tracking-[-0.025em] text-[var(--ink)] transition-[padding,color] duration-300 hover:pl-3.5 hover:text-[var(--brand)] max-[860px]:grid-cols-[44px_1fr_40px]"
                  >
                    <span className="font-sans text-[15px] font-medium text-[var(--mute)]">
                      {item.index}
                    </span>
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`relative h-[34px] w-[34px] rounded-full border transition-[transform,background-color,color,border-color] duration-300 ${
                        isOpen
                          ? "rotate-180 border-[#2a3cff] bg-[#2a3cff] text-white"
                          : "border-[var(--line)] text-current"
                      }`}
                    >
                      <span className="absolute left-1/2 top-1/2 -ml-1.5 -mt-[1px] h-0.5 w-3 bg-current" />
                      <span
                        className={`absolute left-1/2 top-1/2 -ml-1.5 -mt-[1px] h-0.5 w-3 bg-current transition-transform duration-300 ${
                          isOpen ? "rotate-0" : "rotate-90"
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="m-0 max-w-[780px] pb-[34px] pl-[70px] pt-[22px] text-lg text-[var(--mute)] max-[860px]:pl-11 max-[860px]:text-base">
                      {item.answer}
                    </p>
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

