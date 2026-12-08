"use client";

import { useRef } from "react";
import { CLUTCH_REVIEWS } from "@/data/testimonials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { SectionTag } from "@/components/ui/SectionTag";
import { gsap, useGSAP } from "@/lib/gsap";

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = section.querySelectorAll<HTMLElement>(".review-row");
        if (rows.length > 0) {
          gsap.fromTo(
            rows,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: rows[0],
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="pb-12 pt-[var(--section-py)] max-[860px]:pb-8"
    >
      <div className="wrap">
        <div className="grid grid-cols-[340px_1fr] gap-12 max-[960px]:grid-cols-1">
          <div className="sticky top-[110px] self-start max-[960px]:static">
            <SectionTag label="CoderKube reviews" className="mt-0" />
            <div className="mt-[18px] flex items-baseline gap-2">
              <b className="font-display block text-[clamp(92px,10.5vw,160px)] font-extrabold leading-[0.85] tracking-[-0.06em] text-[var(--ink)]">
                4.9
              </b>
              <span className="font-display text-[clamp(24px,2.4vw,34px)] font-bold tracking-[-0.03em] text-[var(--mute)]">
                / 5.0
              </span>
            </div>

            <div className="mb-3 mt-3.5 flex items-center gap-2.5">
              <span
                aria-label="5 out of 5 stars"
                className="text-xl tracking-[4px] text-[#f5a623]"
              >
                ★★★★★
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--ink)]">
                Clutch Verified
              </span>
            </div>

            <p className="m-0 mb-6 text-[var(--mute)]">
              Based on 16 verified client reviews for delivery, communication,
              and code quality.
            </p>
            <MagneticButton onClick={() => openProjectInquiryModal()}>
              Work with our team
            </MagneticButton>
          </div>

          <div className="border-b border-[var(--line)]">
            {CLUTCH_REVIEWS.map((review, idx) => (
              <article
                key={review.author}
                className="review-row group grid grid-cols-[96px_1fr_220px] items-start gap-[26px] border-t border-[var(--line)] py-[36px] transition-[padding,border-color] duration-300 hover:pl-4 max-[860px]:grid-cols-[72px_1fr] max-[860px]:gap-3.5"
              >
                <div>
                  <span className="font-display mb-1.5 block text-[11px] font-semibold tabular-nums text-[var(--mute)]">
                    {String(idx + 1).padStart(2, "0")} /
                  </span>
                  <b className="font-display block text-[clamp(30px,3vw,44px)] font-extrabold leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {review.score}
                  </b>
                  <span
                    aria-hidden="true"
                    className="text-xs tracking-[2px] text-[#f5a623]"
                  >
                    {review.stars}
                  </span>
                </div>

                <p className="font-display m-0 text-[clamp(20px,2vw,28px)] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ink)]">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <small className="text-sm leading-normal text-[var(--mute)] max-[860px]:col-start-2">
                  <strong className="font-semibold text-[var(--ink)]">
                    {review.author}
                  </strong>
                  <br />
                  {review.badge}
                </small>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
