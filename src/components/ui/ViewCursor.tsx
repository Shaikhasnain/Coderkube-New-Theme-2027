"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { gsap, prefersReducedMotion, supportsHover } from "@/lib/gsap";

export interface ViewCursorHandle {
  enter: (clientX: number, clientY: number) => void;
  move: (clientX: number, clientY: number) => void;
  leave: () => void;
}

interface ViewCursorProps {
  label?: string;
}

export const ViewCursor = forwardRef<ViewCursorHandle, ViewCursorProps>(
  function ViewCursor({ label = "View" }, ref) {
    const badgeRef = useRef<HTMLDivElement>(null);
    const stateRef = useRef({
      px: -200,
      py: -200,
      tx: -200,
      ty: -200,
      visible: false,
    });

    useEffect(() => {
      const badge = badgeRef.current;
      if (!badge) return;

      gsap.set(badge, {
        x: -200,
        y: -200,
        scale: 0.72,
        opacity: 0,
        force3D: true,
      });

      if (!supportsHover()) return;

      const reduced = prefersReducedMotion();
      const setX = gsap.quickSetter(badge, "x", "px");
      const setY = gsap.quickSetter(badge, "y", "px");

      const tick = (_time: number, deltaMs: number) => {
        const s = stateRef.current;
        if (!s.visible && Math.abs(s.tx - s.px) < 0.2 && Math.abs(s.ty - s.py) < 0.2) {
          return;
        }

        const dt = Math.min(0.05, deltaMs / 1000);
        const alpha = reduced ? 1 : 1 - Math.exp(-14 * dt);

        s.px += (s.tx - s.px) * alpha;
        s.py += (s.ty - s.py) * alpha;

        setX(s.px);
        setY(s.py);
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        enter(clientX: number, clientY: number) {
          if (!supportsHover()) return;
          const badge = badgeRef.current;
          if (!badge) return;

          const s = stateRef.current;
          const nx = clientX + 16;
          const ny = clientY + 16;

          if (!s.visible) {
            s.px = nx;
            s.py = ny;
            gsap.set(badge, { x: nx, y: ny, force3D: true });
          }

          s.tx = nx;
          s.ty = ny;
          s.visible = true;

          const reduced = prefersReducedMotion();
          gsap.to(badge, {
            opacity: 1,
            scale: 1,
            duration: reduced ? 0.08 : 0.28,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
        move(clientX: number, clientY: number) {
          if (!supportsHover()) return;
          const s = stateRef.current;
          s.tx = clientX + 16;
          s.ty = clientY + 16;
        },
        leave() {
          const badge = badgeRef.current;
          if (!badge) return;

          stateRef.current.visible = false;
          const reduced = prefersReducedMotion();
          gsap.to(badge, {
            opacity: 0,
            scale: 0.72,
            duration: reduced ? 0.08 : 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      }),
      []
    );

    return (
      <div
        ref={badgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full bg-[#2a3cff] px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-[0_14px_30px_-6px_rgba(42,60,255,0.55)] will-change-transform max-[860px]:hidden"
      >
        {label}
      </div>
    );
  }
);

