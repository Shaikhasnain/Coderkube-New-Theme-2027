"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, supportsHover } from "@/lib/gsap";

type MascotMood = "happy" | "silly" | "dizzy" | "wink";

const QUIPS: { mood: MascotMood; text: string }[] = [
  { mood: "silly", text: "Boop! 😜" },
  { mood: "happy", text: "Spin the Kube! 🧊" },
  { mood: "wink", text: "Zero bugs today ✨" },
  { mood: "happy", text: "Need a site? 🚀" },
];

interface FunnyMascotProps {
  cubeSpinSignal?: number;
}

export function FunnyMascot({ cubeSpinSignal = 0 }: FunnyMascotProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const leftPupilRef = useRef<SVGGElement>(null);
  const rightPupilRef = useRef<SVGGElement>(null);
  const leftEyeWrapRef = useRef<SVGGElement>(null);
  const rightEyeWrapRef = useRef<SVGGElement>(null);
  const waveArmRef = useRef<SVGGElement>(null);
  const propellerRef = useRef<SVGGElement>(null);

  const [quipIndex, setQuipIndex] = useState(0);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState<string | null>(null);
  const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showSpeech = (text: string, nextMood: MascotMood, durationMs = 2400) => {
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    setMood(nextMood);
    setSpeech(text);
    speechTimerRef.current = setTimeout(() => {
      setSpeech(null);
      setMood("happy");
    }, durationMs);
  };

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    };
  }, []);

  // Cursor-tracking pupils + natural blinking + gentle idle antenna wiggle
  useEffect(() => {
    const root = rootRef.current;
    const lp = leftPupilRef.current;
    const rp = rightPupilRef.current;
    const le = leftEyeWrapRef.current;
    const re = rightEyeWrapRef.current;
    const prop = propellerRef.current;
    if (!root || !lp || !rp || prefersReducedMotion()) return;

    const lx = gsap.quickTo(lp, "x", { duration: 0.22, ease: "power2.out" });
    const ly = gsap.quickTo(lp, "y", { duration: 0.22, ease: "power2.out" });
    const rx = gsap.quickTo(rp, "x", { duration: 0.22, ease: "power2.out" });
    const ry = gsap.quickTo(rp, "y", { duration: 0.22, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.48;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(3.4, Math.hypot(dx, dy) / 36);
      const ox = Math.cos(angle) * dist;
      const oy = Math.sin(angle) * dist;
      lx(ox);
      ly(oy);
      rx(ox);
      ry(oy);
    };

    if (supportsHover()) {
      window.addEventListener("mousemove", onMove, { passive: true });
    }

    const blinkTimer = setInterval(() => {
      if (document.hidden || !le || !re) return;
      gsap.to([le, re], {
        scaleY: 0.08,
        transformOrigin: "center center",
        duration: 0.08,
        yoyo: true,
        repeat: 1,
        ease: "power1.inOut",
      });
    }, 4200);

    let propTween: gsap.core.Tween | undefined;
    if (prop) {
      propTween = gsap.to(prop, {
        rotation: 8,
        transformOrigin: "55px 22px",
        duration: 1.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearInterval(blinkTimer);
      propTween?.kill();
    };
  }, []);

  // React playfully when the user spins the sibling 3D cube
  useEffect(() => {
    if (cubeSpinSignal === 0) return;

    const timer = setTimeout(() => {
      showSpeech(
        cubeSpinSignal % 2 === 0 ? "Nice spin! 🧊" : "Whoa, dizzy! 😵‍💫",
        "dizzy",
        2000
      );
    }, 0);

    if (!prefersReducedMotion() && bodyRef.current) {
      gsap.fromTo(
        bodyRef.current,
        { y: 0, rotation: 0 },
        {
          y: -6,
          rotation: -4,
          transformOrigin: "55px 105px",
          duration: 0.16,
          yoyo: true,
          repeat: 3,
          ease: "sine.inOut",
          overwrite: "auto",
        }
      );
    }

    return () => clearTimeout(timer);
  }, [cubeSpinSignal]);

  const handleWave = (active: boolean) => {
    if (prefersReducedMotion() || !waveArmRef.current) return;
    if (active) {
      gsap.to(waveArmRef.current, {
        rotation: -32,
        transformOrigin: "82px 82px",
        duration: 0.18,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    } else {
      gsap.to(waveArmRef.current, {
        rotation: 0,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handlePoke = () => {
    const nextIdx = (quipIndex + 1) % QUIPS.length;
    setQuipIndex(nextIdx);
    const chosen = QUIPS[nextIdx];
    showSpeech(chosen.text, chosen.mood, 2500);

    if (!prefersReducedMotion() && bodyRef.current) {
      gsap
        .timeline()
        .to(bodyRef.current, {
          scaleX: 1.12,
          scaleY: 0.86,
          transformOrigin: "55px 110px",
          duration: 0.11,
          ease: "power2.in",
        })
        .to(bodyRef.current, {
          scaleX: 0.94,
          scaleY: 1.08,
          y: -10,
          duration: 0.16,
          ease: "power2.out",
        })
        .to(bodyRef.current, {
          scaleX: 1,
          scaleY: 1,
          y: 0,
          duration: 0.35,
          ease: "bounce.out",
        });
    }
  };

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handlePoke}
      onMouseEnter={() => handleWave(true)}
      onMouseLeave={() => handleWave(false)}
      onFocus={() => handleWave(true)}
      onBlur={() => handleWave(false)}
      aria-label="Playful CoderKube mascot buddy. Click for a reaction."
      className="group relative grid h-[98px] w-[92px] shrink-0 cursor-pointer place-items-center border-0 bg-transparent p-0 focus-visible:rounded-2xl"
    >
      {/* Floating Speech Bubble */}
      <span
        aria-live="polite"
        className={`pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] shadow-[0_10px_24px_-8px_rgba(13,16,48,0.22)] transition-[opacity,transform] duration-250 ${
          speech
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-1 scale-95 opacity-0"
        }`}
      >
        {speech ?? "Hi!"}
      </span>

      <svg
        width="92"
        height="98"
        viewBox="0 0 110 118"
        fill="none"
        aria-hidden="true"
        className="overflow-visible drop-shadow-[0_10px_18px_rgba(13,16,48,0.12)]"
      >
        <g ref={bodyRef}>
          {/* Tiny waving right arm */}
          <g ref={waveArmRef}>
            <path
              d="M80 82 C92 74, 98 64, 94 56"
              stroke="#2a3cff"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="94" cy="54" r="6" fill="#ffd9ba" />
          </g>

          {/* Left playful pointing arm toward cube */}
          <path
            d="M30 84 C20 84, 14 78, 16 70"
            stroke="#2a3cff"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="16" cy="69" r="6" fill="#ffd9ba" />

          {/* Cozy Hoodie Body */}
          <path
            d="M28 84 C28 73, 82 73, 82 84 L85 108 C85 112, 81 114, 76 114 L34 114 C29 114, 25 112, 25 108 Z"
            fill="#2a3cff"
          />
          {/* Hoodie neck rim */}
          <path
            d="M40 76 Q55 86 70 76"
            stroke="#8f9bff"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Mini Cube Emblem on Chest */}
          <path d="M55 88 L62 92 V100 L55 104 L48 100 V92 Z" fill="#ffffff" fillOpacity="0.92" />
          <path d="M55 88 L62 92 L55 96 L48 92 Z" fill="#8f9bff" />

          {/* Side Ears */}
          <circle cx="24" cy="56" r="6.5" fill="#ffd1ad" />
          <circle cx="86" cy="56" r="6.5" fill="#ffd1ad" />

          {/* Round Chubby Head */}
          <rect
            x="24"
            y="24"
            width="62"
            height="54"
            rx="27"
            fill="#ffe2c8"
          />

          {/* Cobalt Toddler Beanie / Cap */}
          <path
            d="M24 44 C24 23, 86 23, 86 44 C73 36, 37 36, 24 44 Z"
            fill="#2a3cff"
          />
          {/* Cap Rim */}
          <path
            d="M22 42 Q55 32 90 42"
            stroke="#8f9bff"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Little Spinner / Tuft on Cap */}
          <g ref={propellerRef}>
            <line
              x1="55"
              y1="26"
              x2="55"
              y2="17"
              stroke="#0d1030"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <ellipse cx="49" cy="16" rx="7" ry="3" fill="#f5a623" />
            <ellipse cx="61" cy="16" rx="7" ry="3" fill="#ff7ab8" />
            <circle cx="55" cy="16" r="2.6" fill="#0d1030" />
          </g>

          {/* Cute Hair Swirl peeking below cap */}
          <path
            d="M48 39 C44 45, 51 48, 55 43"
            stroke="#1b1f45"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="34" cy="63" rx="5.5" ry="3.2" fill="#ff8fab" fillOpacity="0.65" />
          <ellipse cx="76" cy="63" rx="5.5" ry="3.2" fill="#ff8fab" fillOpacity="0.65" />

          {/* Left Eye (keep pupil node mounted across wink transitions so quickTo stays valid) */}
          <g ref={leftEyeWrapRef}>
            <path
              d="M35 54 Q41 49 47 54"
              stroke="#0d1030"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              style={{ display: mood === "wink" ? undefined : "none" }}
            />
            <g style={{ display: mood === "wink" ? "none" : undefined }}>
              <ellipse cx="41" cy="54" rx="7.5" ry="8.5" fill="#ffffff" />
              <g ref={leftPupilRef}>
                {mood === "dizzy" ? (
                  <circle
                    cx="41"
                    cy="54"
                    r="4.2"
                    stroke="#0d1030"
                    strokeWidth="2.2"
                    fill="none"
                  />
                ) : (
                  <>
                    <circle cx="41" cy="54" r="4.4" fill="#0d1030" />
                    <circle cx="42.6" cy="52.2" r="1.5" fill="#ffffff" />
                  </>
                )}
              </g>
            </g>
          </g>

          {/* Right Eye */}
          <g ref={rightEyeWrapRef}>
            <ellipse cx="69" cy="54" rx="7.5" ry="8.5" fill="#ffffff" />
            <g ref={rightPupilRef}>
              {mood === "dizzy" ? (
                <circle
                  cx="69"
                  cy="54"
                  r="4.2"
                  stroke="#0d1030"
                  strokeWidth="2.2"
                  fill="none"
                />
              ) : (
                <>
                  <circle cx="69" cy="54" r="4.4" fill="#0d1030" />
                  <circle cx="70.6" cy="52.2" r="1.5" fill="#ffffff" />
                </>
              )}
            </g>
          </g>

          {/* Mouth Variations */}
          {mood === "dizzy" ? (
            <ellipse cx="55" cy="67" rx="4.2" ry="5" fill="#0d1030" />
          ) : mood === "silly" ? (
            <>
              <path
                d="M46 64 Q55 71 64 64"
                stroke="#0d1030"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M52 67 C52 74, 60 74, 60 66 Z"
                fill="#ff5c8a"
                stroke="#0d1030"
                strokeWidth="1.5"
              />
            </>
          ) : (
            <path
              d="M46 64 Q55 72 64 64"
              stroke="#0d1030"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      </svg>
    </button>
  );
}
