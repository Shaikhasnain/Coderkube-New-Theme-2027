"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

type Variant = "primary" | "white";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  icon?: string;
  className?: string;
  children: ReactNode;
}

export function MagneticButton({
  href,
  onClick,
  type = "button",
  variant = "primary",
  icon = "↗",
  className = "",
  children,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  useGSAP(
    () => {
      const el = btnRef.current;
      if (!el || prefersReducedMotion() || !supportsHover()) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power2.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power2.out" });

      const onMove = (e: Event) => {
        const me = e as MouseEvent;
        const rect = el.getBoundingClientRect();
        xTo((me.clientX - rect.left - rect.width / 2) * 0.18);
        yTo((me.clientY - rect.top - rect.height / 2) * 0.3);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: btnRef }
  );

  const isWhite = variant === "white";
  const baseStyles = `group inline-flex items-center gap-[10px] rounded-full px-[22px] py-[13px] text-[15px] font-medium transition-transform duration-200 hover:-translate-y-0.5 will-change-transform cursor-pointer border-0 ${
    isWhite
      ? "bg-white text-[#2a3cff]"
      : "bg-[#2a3cff] text-white"
  } ${className}`;

  const badgeStyles = `inline-grid h-[22px] w-[22px] place-items-center rounded-full text-[13px] not-italic leading-[22px] transition-transform duration-200 group-hover:rotate-45 will-change-transform ${
    isWhite
      ? "bg-[#2a3cff] text-white"
      : "bg-white text-[var(--brand)]"
  }`;

  const inner = (
    <>
      <span>{children}</span>
      <i aria-hidden="true" className={badgeStyles}>
        {icon}
      </i>
    </>
  );

  if (href) {
    return (
      <Link
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseStyles}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={baseStyles}
    >
      {inner}
    </button>
  );
}

