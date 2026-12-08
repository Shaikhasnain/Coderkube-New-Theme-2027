"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { useIconHover } from "@animateicons/react";
import { ArrowUpRightIcon } from "@animateicons/react/lucide";
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from "@/lib/gsap";

type Variant = "primary" | "white";
type ButtonSize = "sm" | "md" | "lg";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: ButtonSize;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-[14px] gap-2",
  md: "px-6 py-3.5 text-[15px] gap-2.5",
  lg: "px-8 py-[17px] text-[15.5px] gap-3",
};

export function MagneticButton({
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const { ref: iconRef, triggerProps } = useIconHover();

  useGSAP(
    () => {
      const el = btnRef.current;
      const innerEl = innerRef.current;
      if (!el || prefersReducedMotion() || !supportsHover()) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.38, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.38, ease: "power3.out" });
      const scaleTo = gsap.quickTo(el, "scale", { duration: 0.32, ease: "power3.out" });

      const ixTo = innerEl
        ? gsap.quickTo(innerEl, "x", { duration: 0.32, ease: "power3.out" })
        : null;
      const iyTo = innerEl
        ? gsap.quickTo(innerEl, "y", { duration: 0.32, ease: "power3.out" })
        : null;

      const onMove = (e: Event) => {
        const me = e as MouseEvent;
        const rect = el.getBoundingClientRect();
        const dx = me.clientX - rect.left - rect.width / 2;
        const dy = me.clientY - rect.top - rect.height / 2;

        xTo(dx * 0.26);
        yTo(dy * 0.34);
        scaleTo(1.03);
        ixTo?.(dx * 0.1);
        iyTo?.(dy * 0.14);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
        scaleTo(1);
        ixTo?.(0);
        iyTo?.(0);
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
  const baseStyles = `group inline-flex items-center justify-center rounded-full font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,color] duration-300 will-change-transform cursor-pointer border-0 ${SIZE_STYLES[size]} ${
    isWhite
      ? "bg-white text-[#2a3cff] shadow-[0_22px_46px_-12px_rgba(10,16,60,0.34),0_10px_22px_-8px_rgba(10,16,60,0.2)] hover:shadow-[0_30px_60px_-10px_rgba(10,16,60,0.44),0_14px_28px_-8px_rgba(10,16,60,0.26)]"
      : "bg-[#2a3cff] text-white shadow-[0_22px_46px_-12px_rgba(42,60,255,0.45),0_12px_24px_-8px_rgba(13,16,48,0.22)] hover:bg-[#1f31eb] hover:shadow-[0_30px_62px_-10px_rgba(42,60,255,0.56),0_16px_32px_-8px_rgba(13,16,48,0.28)]"
  } ${className}`;

  const renderedIcon =
    icon !== undefined ? (
      icon
    ) : (
      <ArrowUpRightIcon
        ref={iconRef}
        size={size === "lg" ? 18 : 16}
        aria-hidden="true"
        className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    );

  const inner = (
    <span
      ref={innerRef}
      className="inline-flex items-center gap-[inherit] will-change-transform"
    >
      <span>{children}</span>
      {renderedIcon}
    </span>
  );

  if (href) {
    return (
      <Link
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        {...triggerProps}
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
      {...triggerProps}
      className={baseStyles}
    >
      {inner}
    </button>
  );
}
