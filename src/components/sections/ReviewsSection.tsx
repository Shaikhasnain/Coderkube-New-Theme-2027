import { CLUTCH_REVIEWS } from "@/data/testimonials";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-[120px] max-[860px]:py-20">
      <div className="wrap">
        <div className="grid grid-cols-[340px_1fr] gap-10 max-[860px]:grid-cols-1">
          <div className="sticky top-[110px] self-start max-[860px]:static">
            <SectionTag label="CoderKube reviews" />
            <b className="font-display mb-3.5 mt-[18px] block text-[clamp(96px,11vw,170px)] font-extrabold leading-[0.85] tracking-[-0.06em]">
              4.9
            </b>
            <span
              aria-label="5 out of 5 stars"
              className="mb-2.5 block text-xl tracking-[4px] text-[#f5a623]"
            >
              ★★★★★
            </span>
            <p className="m-0 mb-6 text-[var(--mute)]">
              Based on 16 verified reviews on Clutch.
            </p>
            <MagneticButton href="#contact">Read on Clutch</MagneticButton>
          </div>

          <div>
            {CLUTCH_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="group grid grid-cols-[90px_1fr_230px] items-start gap-[26px] border-t border-[var(--line)] py-[38px] transition-[padding] duration-300 last:border-b hover:pl-4 max-[860px]:grid-cols-[64px_1fr] max-[860px]:gap-3.5"
              >
                <div>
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

                <p className="font-display m-0 text-[clamp(20px,2vw,29px)] font-medium leading-[1.28] tracking-[-0.02em]">
                  {review.quote}
                </p>

                <small className="text-sm leading-normal text-[var(--mute)] max-[860px]:col-start-2">
                  {review.author}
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

