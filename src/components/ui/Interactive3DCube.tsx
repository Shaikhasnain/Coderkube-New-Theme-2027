"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface Interactive3DCubeProps {
  size?: number;
  onFastSpin?: () => void;
}

export function Interactive3DCube({
  size = 76,
  onFastSpin,
}: Interactive3DCubeProps) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef({ x: -22, y: 34 });
  const velRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: 0,
  });
  const lastSpinNotifyRef = useRef(0);

  const half = size / 2;

  useEffect(() => {
    const el = cubeRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    const setRot = () => {
      gsap.set(el, {
        rotationX: rotRef.current.x,
        rotationY: rotRef.current.y,
        force3D: true,
      });
    };
    setRot();

    if (reduced) return;

    const tick = (_t: number, deltaMs: number) => {
      const dt = Math.min(0.05, deltaMs / 1000);
      if (dragRef.current.active) return;

      const vel = velRef.current;
      const speed = Math.hypot(vel.x, vel.y);

      if (speed > 0.08) {
        rotRef.current.y += vel.y * dt * 60;
        rotRef.current.x = Math.max(
          -75,
          Math.min(75, rotRef.current.x + vel.x * dt * 60)
        );
        const damping = Math.exp(-3.4 * dt);
        vel.x *= damping;
        vel.y *= damping;
      } else {
        vel.x = 0;
        vel.y = 0;
        rotRef.current.y += 28 * dt;
        rotRef.current.x = -20 + Math.sin(performance.now() * 0.0012) * 10;
      }

      setRot();
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: 0,
    };
    velRef.current = { x: 0, y: 0 };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.moved += Math.hypot(dx, dy);
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;

    rotRef.current.y += dx * 0.85;
    rotRef.current.x = Math.max(-80, Math.min(80, rotRef.current.x - dy * 0.85));

    velRef.current = {
      x: -dy * 0.35,
      y: dx * 0.35,
    };

    if (cubeRef.current) {
      gsap.set(cubeRef.current, {
        rotationX: rotRef.current.x,
        rotationY: rotRef.current.y,
        force3D: true,
      });
    }

    const now = performance.now();
    if (
      Math.hypot(dx, dy) > 8 &&
      now - lastSpinNotifyRef.current > 1800
    ) {
      lastSpinNotifyRef.current = now;
      onFastSpin?.();
    }
  };

  const triggerSpinBoost = () => {
    velRef.current = {
      x: (Math.random() - 0.5) * 4,
      y: 8.5,
    };
    onFastSpin?.();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const wasClick = dragRef.current.moved < 5;
    dragRef.current.active = false;

    if (wasClick) {
      triggerSpinBoost();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerSpinBoost();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotRef.current.y += 45;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotRef.current.y -= 45;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      rotRef.current.x = Math.min(75, rotRef.current.x + 30);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      rotRef.current.x = Math.max(-75, rotRef.current.x - 30);
    } else {
      return;
    }

    if (cubeRef.current) {
      gsap.set(cubeRef.current, {
        rotationX: rotRef.current.x,
        rotationY: rotRef.current.y,
        force3D: true,
      });
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D CoderKube cube. Drag or click to spin."
      title="Drag or click to spin the 3D Kube"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      style={{ width: size + 24, height: size + 24 }}
      className="cube-3d-scene relative grid shrink-0 cursor-grab select-none place-items-center touch-none active:cursor-grabbing focus-visible:rounded-2xl"
    >
      <div
        ref={cubeRef}
        style={{ width: size, height: size }}
        className="cube-3d-body relative"
      >
        {/* Front */}
        <div
          style={{ transform: `rotateY(0deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/30 bg-[#2a3cff] text-lg font-extrabold tracking-tight text-white shadow-inner"
        >
          CK
        </div>

        {/* Back */}
        <div
          style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/25 bg-[#0a8f7a] text-base font-extrabold text-white"
        >
          {"{ }"}
        </div>

        {/* Right */}
        <div
          style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/20 bg-[#0d1030] text-sm font-bold text-[#8f9bff]"
        >
          &lt;/&gt;
        </div>

        {/* Left */}
        <div
          style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/25 bg-[#5b2aff] text-sm font-bold text-white"
        >
          APP
        </div>

        {/* Top */}
        <div
          style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/35 bg-[#8f9bff] text-sm font-extrabold text-[#0d1030]"
        >
          ★ 4.9
        </div>

        {/* Bottom */}
        <div
          style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
          className="cube-3d-face font-display grid place-items-center rounded-[10px] border border-white/20 bg-[#1b1f45] text-xs font-bold text-[#c5cbff]"
        >
          24/7
        </div>
      </div>
    </div>
  );
}

