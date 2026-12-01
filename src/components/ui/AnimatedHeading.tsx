"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface AnimatedHeadingProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedHeading({
  children,
  className = "",
}: AnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          {
            clipPath: "inset(0 0 100% 0)",
            y: 34,
          },
          {
            clipPath: "inset(-12% -5% -12% -5%)",
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: headingRef }
  );

  return (
    <h2 ref={headingRef} className={className}>
      {children}
    </h2>
  );
}

