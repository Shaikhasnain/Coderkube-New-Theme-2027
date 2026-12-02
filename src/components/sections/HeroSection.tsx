"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_EXPERTISE, HERO_SLIDES, PROOF_PLATFORMS } from "@/data/hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FunnyMascot } from "@/components/ui/FunnyMascot";
import { Interactive3DCube } from "@/components/ui/Interactive3DCube";
import { HeroCardVisual } from "@/components/sections/HeroCardVisual";
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  supportsHover,
  useGSAP,
} from "@/lib/gsap";
import { scrollToPosition } from "@/lib/smoothScroll";

const DWELL_PROGRESS = [0.24, 0.48, 0.72, 0.96];

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export function HeroSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cubeSpinSignal, setCubeSpinSignal] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const introLeftRef = useRef<HTMLDivElement>(null);
  const expertiseListRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckParallaxRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rotRef = useRef<HTMLSpanElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const prevSlideRef = useRef(0);
  const activeIndexRef = useRef(0);
  const targetDeckPosRef = useRef(0);
  const currentDeckPosRef = useRef(0);
  const hasWordMountedRef = useRef(false);
  const isScrollActiveRef = useRef(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const activeSlide = HERO_SLIDES[slideIndex];
  const activeExpertise = HERO_EXPERTISE[activeIndex];

  // Smooth, continuous orbital UNO card-deck shuffle (zero opacity, zero hitch)
  const renderDeckAt = useCallback((floatPos: number) => {
    const total = HERO_EXPERTISE.length;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const diff = (((idx - floatPos) % total) + total) % total;

      // Active front card or waiting cards stacked neatly behind
      if (diff <= total - 1 + 0.001) {
        const snapDiff = diff < 0.001 ? 0 : diff;
        gsap.set(card, {
          x: snapDiff * 16,
          y: snapDiff * 12,
          scale: 1 - snapDiff * 0.05,
          rotation: snapDiff * 2.5,
          opacity: 1,
          zIndex: Math.round(45 - snapDiff * 8),
          force3D: true,
          pointerEvents: snapDiff < 0.2 ? "auto" : "none",
        });
        return;
      }

      // Single continuous elliptical UNO flick from top of deck around to the bottom
      const phase = total - diff;
      const s = smoothstep(phase);
      const arc = Math.sin(phase * Math.PI);
      const endOffset = total - 1;

      gsap.set(card, {
        x: -arc * 455 + s * (endOffset * 16),
        y: -arc * 56 + s * (endOffset * 12),
        scale: 1 - s * (endOffset * 0.05) - arc * 0.04,
        rotation: -arc * 13 + s * (endOffset * 2.5),
        opacity: 1,
        zIndex: phase < 0.5 ? 55 : 10,
        force3D: true,
        pointerEvents: "none",
      });
    });
  }, []);

  const syncRotatorWidth = useCallback((idx: number) => {
    const rotEl = rotRef.current;
    const wordEl = wordRefs.current[idx];
    if (rotEl && wordEl) {
      rotEl.style.width = `${wordEl.offsetWidth}px`;
    }
  }, []);

  useEffect(() => {
    syncRotatorWidth(slideIndex);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        syncRotatorWidth(slideIndex);
        ScrollTrigger.refresh();
      });
    }
    const onResize = () => syncRotatorWidth(slideIndex);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [slideIndex, syncRotatorWidth]);

  // Subtle rotating headline word auto-cycle at top of page
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (!isScrollActiveRef.current && !document.hidden) {
        setSlideIndex((prev) => {
          prevSlideRef.current = prev;
          return (prev + 1) % HERO_SLIDES.length;
        });
      }
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Animate rotating headline word
  useEffect(() => {
    if (!hasWordMountedRef.current) {
      hasWordMountedRef.current = true;
      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          yPercent: idx === 0 ? 0 : 100,
          opacity: idx === 0 ? 1 : 0,
        });
      });
      return;
    }

    const prev = prevSlideRef.current;
    const reduced = prefersReducedMotion();

    wordRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === slideIndex) {
        gsap.fromTo(
          el,
          { yPercent: reduced ? 0 : 100, opacity: reduced ? 1 : 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: reduced ? 0 : 0.7,
            ease: "expo.out",
            overwrite: "auto",
          }
        );
      } else if (idx === prev) {
        gsap.to(el, {
          yPercent: reduced ? 100 : -100,
          opacity: 0,
          duration: reduced ? 0 : 0.6,
          ease: "expo.out",
          overwrite: "auto",
        });
      } else {
        gsap.set(el, { yPercent: 100, opacity: 0 });
      }
    });
  }, [slideIndex]);

  // Continuous 60/120fps ticker interpolation for fluid UNO deck motion
  useGSAP(
    () => {
      renderDeckAt(0);

      const heroEl = heroRef.current;
      const introLeftEl = introLeftRef.current;
      const expertiseListEl = expertiseListRef.current;
      const stageEl = stageRef.current;
      const parallaxEl = deckParallaxRef.current;
      if (!heroEl || !introLeftEl || !expertiseListEl || !stageEl || !parallaxEl) {
        return;
      }

      const mm = gsap.matchMedia();

      // Entrance, 2D pointer parallax, and ticker-interpolated deck smoothing
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lineInners = heroEl.querySelectorAll(".hero-line-inner");
        gsap.fromTo(
          lineInners,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.95, stagger: 0.1, ease: "power3.out" }
        );

        gsap.fromTo(
          introLeftEl.querySelectorAll(".hero-fade-in"),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.75, delay: 0.45, stagger: 0.1 }
        );

        gsap.fromTo(
          stageEl,
          { y: 28 },
          { y: 0, duration: 0.9, delay: 0.3, ease: "power3.out" }
        );

        const total = HERO_EXPERTISE.length;
        const tickDeck = (_time: number, deltaTime: number) => {
          const target = targetDeckPosRef.current;
          const current = currentDeckPosRef.current;
          const diff = target - current;

          if (Math.abs(diff) < 0.0005) {
            if (current !== target) {
              currentDeckPosRef.current = target;
              renderDeckAt(target);
            }
            return;
          }

          const dt = Math.min(0.05, deltaTime / 1000);
          const alpha = 1 - Math.exp(-8.5 * dt);
          const nextPos = current + diff * alpha;
          currentDeckPosRef.current = nextPos;
          renderDeckAt(nextPos);

          const wrapped =
            ((Math.round(nextPos) % total) + total) % total;
          if (wrapped !== activeIndexRef.current) {
            activeIndexRef.current = wrapped;
            setActiveIndex(wrapped);
          }
        };

        gsap.ticker.add(tickDeck);

        let removeMouse: (() => void) | undefined;
        if (supportsHover()) {
          const xTo = gsap.quickTo(parallaxEl, "x", {
            duration: 0.45,
            ease: "power2.out",
          });
          const yTo = gsap.quickTo(parallaxEl, "y", {
            duration: 0.45,
            ease: "power2.out",
          });

          const onMove = (e: MouseEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            xTo(Math.round(nx * -10));
            yTo(Math.round(ny * -10));
          };

          window.addEventListener("mousemove", onMove, { passive: true });
          removeMouse = () => window.removeEventListener("mousemove", onMove);
        }

        return () => {
          gsap.ticker.remove(tickDeck);
          removeMouse?.();
        };
      });

      // Desktop pinned scroll interaction synced cleanly with Lenis
      mm.add(
        "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
        () => {
          const total = HERO_EXPERTISE.length;
          const items =
            expertiseListEl.querySelectorAll<HTMLElement>(".expertise-row");
          const proxy = { pos: 0 };

          gsap.set(expertiseListEl, {
            opacity: 0,
            y: 26,
            pointerEvents: "none",
          });
          gsap.set(items, { opacity: 0, y: 16 });

          const computeCenterX = () => {
            const heroW = heroEl.clientWidth;
            const stageCenter = stageEl.offsetLeft + stageEl.offsetWidth / 2;
            return Math.round(heroW / 2 - stageCenter);
          };

          const computeCenterY = () => {
            const heroH = heroEl.clientHeight;
            const stageCenterY = stageEl.offsetTop + stageEl.offsetHeight / 2;
            return Math.round((heroH - 56) / 2 - stageCenterY);
          };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroEl,
              start: "top 72px",
              end: () => `+=${total * 620 + 620}`,
              pin: true,
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                isScrollActiveRef.current = self.progress > 0.02;
                targetDeckPosRef.current = isScrollActiveRef.current
                  ? proxy.pos
                  : 0;
              },
            },
          });

          // 1. Fade out left hero copy, CTA, and reviews -> leaving left clean
          // 2. Smoothly glide portrait card stack from right side toward center
          tl.to(
            introLeftEl,
            {
              opacity: 0,
              y: -26,
              pointerEvents: "none",
              duration: 0.18,
              ease: "sine.inOut",
            },
            0
          ).to(
            stageEl,
            {
              x: computeCenterX,
              y: computeCenterY,
              duration: 0.2,
              ease: "sine.inOut",
            },
            0
          );

          // 3. Smooth entrance of bottom-left vertical expertise list
          tl.to(
            expertiseListEl,
            {
              opacity: 1,
              y: 0,
              pointerEvents: "auto",
              duration: 0.12,
              ease: "power2.out",
            },
            0.12
          ).to(
            items,
            {
              opacity: 1,
              y: 0,
              duration: 0.08,
              stagger: 0.02,
              ease: "power2.out",
            },
            0.14
          );

          // 4. Continuous linear scroll mapping across all 4 UNO cards (no sudden bursts)
          tl.to(
            proxy,
            { pos: total - 1, duration: 0.72, ease: "none" },
            0.24
          ).to({}, { duration: 0.04 }, 0.96);

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          return () => {
            scrollTriggerRef.current = null;
            tl.kill();
          };
        }
      );
    },
    { scope: heroRef, dependencies: [renderDeckAt] }
  );

  const handleSelectExpertise = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 861 && !prefersReducedMotion()) {
      const targetProgress = DWELL_PROGRESS[idx] ?? 0.23;
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      scrollToPosition(targetScroll, { duration: 1.05 });
      return;
    }

    // Advance smoothly step-by-step forward when clicking on top card
    const total = HERO_EXPERTISE.length;
    const currentWrapped =
      ((Math.round(targetDeckPosRef.current) % total) + total) % total;
    const forwardDelta = (idx - currentWrapped + total) % total;
    targetDeckPosRef.current =
      Math.round(targetDeckPosRef.current) + (forwardDelta || total);

    activeIndexRef.current = idx;
    setActiveIndex(idx);

    if (prefersReducedMotion()) {
      currentDeckPosRef.current = idx;
      renderDeckAt(idx);
    }
  };

  // Interactive click-to-cycle on the front card when at top of page
  const handleCardClick = () => {
    if (isScrollActiveRef.current) return;
    const nextIdx = (activeIndexRef.current + 1) % HERO_EXPERTISE.length;
    handleSelectExpertise(nextIdx);
  };

  return (
    <section
      ref={heroRef}
      aria-label="Hero expertise showcase"
      style={
        {
          "--ac": activeExpertise.accent,
          "--ac2": activeExpertise.accentSecondary,
        } as React.CSSProperties
      }
      className="wrap hero-root relative flex min-h-[calc(100svh-108px)] flex-col justify-between pb-24 pt-6 max-[860px]:min-h-0 max-[860px]:gap-10 max-[860px]:pb-20 max-[860px]:pt-8"
    >
      <div
        aria-hidden="true"
        className="hero-orb ambient-drift pointer-events-none absolute -right-[6%] top-[4%] -z-10 aspect-square w-[60%] rounded-full opacity-20 blur-[40px]"
      />

      {/* Main 2-column hero stage */}
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-10 max-[860px]:grid-cols-1 max-[860px]:gap-10">
        {/* Left side: 3-line headline, lead, CTA button, and reviews */}
        <div className="flex min-h-[560px] flex-col justify-center max-[860px]:min-h-0">
          <div ref={introLeftRef}>
            <h1 className="font-display m-0 mb-6 text-[clamp(36px,5.3vw,92px)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              <span className="block overflow-hidden whitespace-nowrap pb-[0.06em]">
                <span className="hero-line-inner block">Captivating</span>
              </span>
              <span className="block overflow-hidden whitespace-nowrap pb-[0.06em]">
                <span className="hero-line-inner block">
                  <span
                    ref={rotRef}
                    className="relative inline-block h-[1.05em] align-bottom text-[var(--ac)] transition-[width] duration-500 ease-out"
                  >
                    {HERO_SLIDES.map((slide, idx) => (
                      <span
                        key={slide.word}
                        ref={(el) => {
                          wordRefs.current[idx] = el;
                        }}
                        aria-hidden={idx !== slideIndex}
                        className="absolute left-0 top-0 whitespace-nowrap"
                      >
                        {slide.word}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden whitespace-nowrap pb-[0.06em]">
                <span className="hero-line-inner block">that drive impact</span>
              </span>
            </h1>

            <p className="hero-fade-in m-0 mb-7 max-w-[460px] text-[18px] leading-[1.5] text-[var(--mute)]">
              {activeSlide.lead}
            </p>

            <div className="hero-fade-in">
              <MagneticButton href="#contact">
                Take your business to new heights
              </MagneticButton>
            </div>

            <div className="hero-fade-in mt-9 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-[var(--mute)]">
                {PROOF_PLATFORMS.map((platform) => (
                  <div key={platform.name}>
                    <b className="font-display block text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                      {platform.name}
                    </b>
                    <span
                      aria-hidden="true"
                      className="text-[12px] tracking-[2px] text-[#f5a623]"
                    >
                      {platform.rating}
                    </span>{" "}
                    {platform.label}
                  </div>
                ))}
              </div>

              {/* Interactive Funny Mascot & Draggable 3D CoderKube Cube */}
              <div className="theme-surface inline-flex items-center gap-3 rounded-[24px] border border-[var(--line)] bg-[var(--card)]/90 px-4 py-2 shadow-[0_18px_42px_-24px_rgba(13,16,48,0.18)]">
                <FunnyMascot cubeSpinSignal={cubeSpinSignal} />
                <div className="h-12 w-px bg-[var(--line)]" aria-hidden="true" />
                <div className="flex flex-col items-center">
                  <Interactive3DCube
                    size={64}
                    onFastSpin={() => setCubeSpinSignal((n) => n + 1)}
                  />
                  <span className="-mt-1 text-[10.5px] font-medium tracking-wide text-[var(--mute)]">
                    Drag 3D Kube
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll-revealed vertical expertise list near bottom-left */}
          <div
            ref={expertiseListRef}
            aria-label="Our expertise areas"
            className="absolute bottom-24 left-10 w-full max-w-[320px] max-[860px]:static max-[860px]:mt-8 max-[860px]:max-w-none max-[860px]:!opacity-100 max-[860px]:!transform-none max-[860px]:!pointer-events-auto"
          >
            <div className="mb-3.5 flex items-center gap-2 text-sm text-[var(--mute)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]"
              />
              <span>Our expertise</span>
              <span className="ml-auto font-display text-xs font-semibold tabular-nums opacity-75">
                {activeExpertise.index} / 0{HERO_EXPERTISE.length}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {HERO_EXPERTISE.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectExpertise(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`expertise-row group font-display flex w-fit cursor-pointer items-baseline gap-3 border-0 bg-transparent p-0 text-left text-[clamp(22px,2vw,28px)] font-semibold leading-[1.35] tracking-[-0.025em] transition-all duration-500 ${
                      isActive
                        ? "translate-x-1.5 text-[var(--ink)]"
                        : "text-[var(--mute)] opacity-50 hover:translate-x-1 hover:text-[var(--ink)] hover:opacity-85"
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums transition-colors duration-500 ${
                        isActive ? "text-[var(--ac)]" : "text-[var(--mute)]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right side: UNO-Style Solid Portrait Card Deck */}
        <div className="flex items-center justify-end max-[860px]:justify-start">
          <div
            ref={stageRef}
            aria-live="polite"
            className="relative mr-14 h-[clamp(500px,66vh,590px)] w-[clamp(380px,30vw,450px)] max-[860px]:mr-8 max-[860px]:h-[450px] max-[860px]:w-[min(340px,calc(100vw-68px))]"
          >
            <div ref={deckParallaxRef} className="relative h-full w-full">
              {HERO_EXPERTISE.map((item, idx) => {
                const isFront = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={handleCardClick}
                    aria-hidden={!isFront}
                    style={{ backgroundColor: item.solidColor }}
                    className={`group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[30px] border border-white/25 p-7 text-white antialiased shadow-[0_36px_80px_-20px_rgba(10,16,60,0.48)] max-[860px]:p-5 ${
                      isFront ? "cursor-pointer" : ""
                    }`}
                  >
                    {/* Outlined card-name display watermark */}
                    <span
                      aria-hidden="true"
                      style={{
                        WebkitTextStroke: "1.5px rgba(255,255,255,0.22)",
                      }}
                      className="font-display pointer-events-none absolute -bottom-3 -right-2 select-none whitespace-nowrap text-[124px] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent max-[860px]:text-[94px]"
                    >
                      {item.watermark}
                    </span>

                    {/* Top metadata row */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-display text-sm font-semibold tracking-wide text-white">
                        {item.index} / 0{HERO_EXPERTISE.length}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.09em]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#4ade80]"
                        />
                        {item.badge}
                      </span>
                    </div>

                    {/* Center rich solid UI showcase scene */}
                    <div className="relative z-10 my-auto">
                      <HeroCardVisual id={item.id} />
                    </div>

                    {/* Bottom card title, summary, and pills */}
                    <div className="relative z-10">
                      <h2 className="font-display m-0 mb-1.5 text-[clamp(30px,2.8vw,40px)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
                        {item.title}
                      </h2>
                      <p className="m-0 mb-4 text-[14px] leading-snug text-white/90 max-[860px]:text-[13px]">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.pills.map((pill) => (
                          <span
                            key={pill}
                            className="rounded-full border border-white/35 bg-black/20 px-3.5 py-1 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-black/35"
                          >
                            {pill}
                          </span>
                        ))}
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
