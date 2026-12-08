"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type MatterType from "matter-js";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FIXED_STEP_MS = 1000 / 60;

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export interface PhysicsItem {
  id: string;
  label: string;
  sublabel?: string;
  description?: string;
  serviceTarget?: string;
  category?: string;
  accent?: string;
  shape?: "pill" | "card" | "circle";
  tone?: "card" | "brand" | "dark" | "soft" | "glass";
}

interface MatterPhysicsStageProps {
  items: PhysicsItem[];
  selectedId?: string;
  selectedIds?: string[];
  dimmedIds?: string[];
  onSelectItem?: (item: PhysicsItem) => void;
  zeroGravity?: boolean;
  burstSignal?: number;
  variant?: "adaptive" | "light" | "dark";
  heightClassName?: string;
  hint?: string;
  watermark?: string;
  topRightSlot?: React.ReactNode;
}

const TONE_CLASSES: Record<NonNullable<PhysicsItem["tone"]>, string> = {
  card: "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_10px_24px_-12px_rgba(13,16,48,0.16)]",
  brand:
    "border-white/25 bg-[#2a3cff] text-white shadow-[0_14px_30px_-12px_rgba(42,60,255,0.48)]",
  dark: "border-white/12 bg-[var(--pan)] text-[#eceeff] shadow-[0_14px_28px_-12px_rgba(10,12,30,0.36)]",
  soft: "border-[var(--brand)]/22 bg-[color-mix(in_srgb,var(--soft)_72%,var(--card))] text-[var(--ink)] shadow-[0_10px_24px_-12px_rgba(42,60,255,0.14)]",
  glass:
    "border-white/15 bg-white/[0.07] text-white backdrop-blur-md shadow-[0_14px_32px_-12px_rgba(0,0,0,0.5)] hover:border-white/30",
};

export function MatterPhysicsStage({
  items,
  selectedId,
  selectedIds,
  dimmedIds,
  onSelectItem,
  zeroGravity = false,
  burstSignal = 0,
  variant = "adaptive",
  heightClassName = "h-[380px] max-[640px]:h-[340px]",
  hint = "Drag, toss, or click any technology",
  watermark,
  topRightSlot,
}: MatterPhysicsStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [isReady, setIsReady] = useState(false);

  const zeroGravityRef = useRef(zeroGravity);
  const onSelectRef = useRef(onSelectItem);

  const engineRef = useRef<MatterType.Engine | null>(null);
  const matterRef = useRef<typeof MatterType | null>(null);
  const bodyEntriesRef = useRef<
    { body: MatterType.Body; item: PhysicsItem; w: number; h: number }[]
  >([]);

  useEffect(() => {
    onSelectRef.current = onSelectItem;
  }, [onSelectItem]);

  // Sync gravity mode cleanly & wake bodies smoothly
  useEffect(() => {
    zeroGravityRef.current = zeroGravity;
    const engine = engineRef.current;
    const M = matterRef.current;
    if (!engine || !M) return;

    engine.gravity.y = zeroGravity ? 0 : 0.82;
    bodyEntriesRef.current.forEach(({ body }) => {
      M.Sleeping.set(body, false);
      if (zeroGravity) {
        M.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 1.8,
          y: -(0.8 + Math.random() * 1.4),
        });
        M.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.02);
      }
    });
  }, [zeroGravity]);

  // Controlled scatter / re-drop burst on signal increment
  useEffect(() => {
    if (burstSignal === 0) return;
    const M = matterRef.current;
    if (!M) return;

    bodyEntriesRef.current.forEach(({ body }) => {
      M.Sleeping.set(body, false);
      M.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 6.5,
        y: -(4.8 + Math.random() * 4.5),
      });
      M.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.05);
    });
  }, [burstSignal]);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let isVisible = false;
    let hasBooted = false;
    let cleanupListeners: (() => void) | undefined;

    const bootPhysics = async () => {
      if (hasBooted || disposed) return;
      hasBooted = true;

      const imported = await import("matter-js");
      const M: typeof MatterType =
        (imported as unknown as { default?: typeof MatterType }).default ??
        (imported as unknown as typeof MatterType);

      if (disposed) return;

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (disposed) return;

      matterRef.current = M;
      // enableSleeping: true guarantees settled blocks rest completely still (zero shaking!)
      const engine = M.Engine.create({
        enableSleeping: true,
        gravity: {
          x: 0,
          y: zeroGravityRef.current ? 0 : 0.82,
          scale: 0.001,
        },
        positionIterations: 8,
        velocityIterations: 6,
      });
      engineRef.current = engine;

      const getBounds = () => ({
        w: Math.max(container.clientWidth, 280),
        h: Math.max(container.clientHeight, 260),
      });

      let { w, h } = getBounds();
      const wallThickness = 96;
      const paddingInset = 10;

      const createWalls = (width: number, height: number) => {
        const wallOpts = {
          isStatic: true,
          restitution: 0.25,
          friction: 0.3,
        };
        return {
          bottom: M.Bodies.rectangle(
            width / 2,
            height - paddingInset + wallThickness / 2,
            width + wallThickness * 2,
            wallThickness,
            wallOpts
          ),
          top: M.Bodies.rectangle(
            width / 2,
            paddingInset - wallThickness / 2,
            width + wallThickness * 2,
            wallThickness,
            wallOpts
          ),
          left: M.Bodies.rectangle(
            paddingInset - wallThickness / 2,
            height / 2,
            wallThickness,
            height + wallThickness * 2,
            wallOpts
          ),
          right: M.Bodies.rectangle(
            width - paddingInset + wallThickness / 2,
            height / 2,
            wallThickness,
            height + wallThickness * 2,
            wallOpts
          ),
        };
      };

      let walls = createWalls(w, h);
      M.Composite.add(engine.world, [
        walls.bottom,
        walls.top,
        walls.left,
        walls.right,
      ]);

      // Non-overlapping grid spawn so initial cascade is graceful and controlled
      const cols = Math.max(2, Math.min(4, Math.floor((w - 28) / 155)));
      const entries: {
        body: MatterType.Body;
        el: HTMLButtonElement;
        item: PhysicsItem;
        w: number;
        h: number;
      }[] = [];

      items.forEach((item, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        const rectW = Math.max(el.offsetWidth, 56);
        const rectH = Math.max(el.offsetHeight, 38);

        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cellW = (w - 40) / cols;
        const startX = Math.max(
          rectW / 2 + 16,
          Math.min(
            w - rectW / 2 - 16,
            20 + col * cellW + cellW / 2 + (Math.random() - 0.5) * 12
          )
        );
        const startY = Math.min(h - rectH / 2 - 18, 28 + row * 56);

        const sharedPhysics = {
          restitution: 0.22,
          friction: 0.28,
          frictionStatic: 0.65,
          frictionAir: 0.024,
          density: 0.0014,
          sleepThreshold: 32,
        };

        let body: MatterType.Body;
        if (item.shape === "circle") {
          body = M.Bodies.circle(
            startX,
            startY,
            Math.max(rectW, rectH) / 2,
            sharedPhysics
          );
        } else {
          const radius =
            item.shape === "card" ? 16 : Math.min(rectW, rectH) * 0.48;
          body = M.Bodies.rectangle(startX, startY, rectW, rectH, {
            ...sharedPhysics,
            chamfer: { radius },
          });
        }

        M.Body.setAngle(body, (Math.random() - 0.5) * 0.04);
        entries.push({ body, el, item, w: rectW, h: rectH });
      });

      M.Composite.add(
        engine.world,
        entries.map((entry) => entry.body)
      );
      bodyEntriesRef.current = entries.map(({ body, item, w: bw, h: bh }) => ({
        body,
        item,
        w: bw,
        h: bh,
      }));

      // Paint initial frame immediately before showing
      entries.forEach(({ body, el, w: bw, h: bh }) => {
        const x = body.position.x - bw / 2;
        const y = body.position.y - bh / 2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
      });

      const wakeAll = () => {
        entries.forEach(({ body }) => M.Sleeping.set(body, false));
      };

      // Pointer drag & click via Matter.Constraint (zero scroll hijacking!)
      let dragConstraint: MatterType.Constraint | null = null;
      let draggedEntry: (typeof entries)[number] | null = null;
      let activePointerId: number | null = null;
      let downPos = { x: 0, y: 0 };
      let lastPos = { x: 0, y: 0 };
      let pointerVel = { x: 0, y: 0 };

      const getLocalPoint = (clientX: number, clientY: number) => {
        const rect = container.getBoundingClientRect();
        return {
          x: clientX - rect.left,
          y: clientY - rect.top,
        };
      };

      const onPointerDown = (e: PointerEvent) => {
        const pt = getLocalPoint(e.clientX, e.clientY);
        const hitBodies = M.Query.point(
          entries.map((entry) => entry.body),
          pt
        );
        const hitBody = hitBodies[0];
        if (!hitBody) return;

        const found = entries.find((entry) => entry.body === hitBody);
        if (!found) return;

        if (e.pointerType === "touch") {
          e.preventDefault();
        }

        wakeAll();
        activePointerId = e.pointerId;
        draggedEntry = found;
        downPos = pt;
        lastPos = pt;
        pointerVel = { x: 0, y: 0 };

        dragConstraint = M.Constraint.create({
          pointA: pt,
          bodyB: found.body,
          pointB: {
            x: pt.x - found.body.position.x,
            y: pt.y - found.body.position.y,
          },
          stiffness: 0.24,
          damping: 0.2,
          length: 0,
        });
        M.Composite.add(engine.world, dragConstraint);
        try {
          container.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic pointer events
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (activePointerId !== e.pointerId || !dragConstraint) return;
        const pt = getLocalPoint(e.clientX, e.clientY);
        pointerVel = {
          x: Math.max(-18, Math.min(18, (pt.x - lastPos.x) * 0.55)),
          y: Math.max(-18, Math.min(18, (pt.y - lastPos.y) * 0.55)),
        };
        lastPos = pt;
        dragConstraint.pointA = {
          x: Math.max(16, Math.min(w - 16, pt.x)),
          y: Math.max(16, Math.min(h - 16, pt.y)),
        };
      };

      const releaseDrag = (e: PointerEvent) => {
        if (activePointerId !== e.pointerId) return;
        const pt = getLocalPoint(e.clientX, e.clientY);
        const dist = Math.hypot(pt.x - downPos.x, pt.y - downPos.y);

        if (dragConstraint) {
          M.Composite.remove(engine.world, dragConstraint);
          dragConstraint = null;
        }

        if (draggedEntry) {
          M.Sleeping.set(draggedEntry.body, false);
          if (dist < 7) {
            onSelectRef.current?.(draggedEntry.item);
            M.Body.setVelocity(draggedEntry.body, {
              x: (Math.random() - 0.5) * 1.4,
              y: -3.2,
            });
          } else {
            M.Body.setVelocity(draggedEntry.body, pointerVel);
          }
        }

        try {
          container.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore if already released
        }
        draggedEntry = null;
        activePointerId = null;
      };

      container.addEventListener("pointerdown", onPointerDown);
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerup", releaseDrag);
      container.addEventListener("pointercancel", releaseDrag);

      const resizeObserver = new ResizeObserver(() => {
        const next = getBounds();
        if (Math.abs(next.w - w) < 2 && Math.abs(next.h - h) < 2) return;
        w = next.w;
        h = next.h;

        wakeAll();
        M.Composite.remove(engine.world, [
          walls.bottom,
          walls.top,
          walls.left,
          walls.right,
        ]);
        walls = createWalls(w, h);
        M.Composite.add(engine.world, [
          walls.bottom,
          walls.top,
          walls.left,
          walls.right,
        ]);

        entries.forEach(({ body, w: bw, h: bh }) => {
          const cx = Math.max(
            bw / 2 + paddingInset,
            Math.min(w - bw / 2 - paddingInset, body.position.x)
          );
          const cy = Math.max(
            bh / 2 + paddingInset,
            Math.min(h - bh / 2 - paddingInset, body.position.y)
          );
          M.Body.setPosition(body, { x: cx, y: cy });
        });
      });
      resizeObserver.observe(container);

      setIsReady(true);

      let lastTime = performance.now();
      let accumulator = 0;
      let zeroGDriftCounter = 0;

      const step = (now: number) => {
        if (disposed) return;

        if (!isVisible || document.hidden) {
          lastTime = now;
          accumulator = 0;
          rafId = window.requestAnimationFrame(step);
          return;
        }

        const frameDelta = Math.min(34, Math.max(0, now - lastTime));
        lastTime = now;
        accumulator += frameDelta;

        if (zeroGravityRef.current) {
          zeroGDriftCounter++;
          if (zeroGDriftCounter % 60 === 0) {
            const pick =
              entries[Math.floor(Math.random() * entries.length)]?.body;
            if (pick) {
              M.Sleeping.set(pick, false);
              M.Body.applyForce(pick, pick.position, {
                x: (Math.random() - 0.5) * 0.0014,
                y: (Math.random() - 0.5) * 0.0014,
              });
            }
          }
        }

        let subSteps = 0;
        let didStep = false;
        while (accumulator >= FIXED_STEP_MS && subSteps < 2) {
          M.Engine.update(engine, FIXED_STEP_MS);
          accumulator -= FIXED_STEP_MS;
          subSteps++;
          didStep = true;
        }

        if (didStep) {
          entries.forEach(({ body, el, w: bw, h: bh }) => {
            if (body.isSleeping) return;

            // Gentle tunneling guard without inverting resting floor velocities
            const minX = bw / 2 + paddingInset - 2;
            const maxX = Math.max(minX, w - bw / 2 - paddingInset + 2);
            const minY = bh / 2 + paddingInset - 2;
            const maxY = Math.max(minY, h - bh / 2 - paddingInset + 2);

            if (
              body.position.x < minX - 6 ||
              body.position.x > maxX + 6 ||
              body.position.y < minY - 6 ||
              body.position.y > maxY + 6
            ) {
              M.Body.setPosition(body, {
                x: Math.max(minX, Math.min(maxX, body.position.x)),
                y: Math.max(minY, Math.min(maxY, body.position.y)),
              });
              M.Body.setVelocity(body, { x: 0, y: 0 });
            }

            const x = body.position.x - bw / 2;
            const y = body.position.y - bh / 2;
            el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
          });
        }

        rafId = window.requestAnimationFrame(step);
      };

      rafId = window.requestAnimationFrame(step);

      cleanupListeners = () => {
        window.cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        container.removeEventListener("pointerdown", onPointerDown);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerup", releaseDrag);
        container.removeEventListener("pointercancel", releaseDrag);
        M.World.clear(engine.world, false);
        M.Engine.clear(engine);
        engineRef.current = null;
        bodyEntriesRef.current = [];
      };
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !hasBooted) {
          void bootPhysics();
        }
      },
      { rootMargin: "180px 0px" }
    );

    observer.observe(container);

    return () => {
      disposed = true;
      observer.disconnect();
      cleanupListeners?.();
    };
  }, [items, reducedMotion]);

  const surfaceClass =
    variant === "dark"
      ? "border-white/12 bg-[#070918] text-white shadow-[0_28px_70px_-28px_rgba(7,9,24,0.65)]"
      : variant === "light"
        ? "border-[var(--line)] bg-[color-mix(in_srgb,var(--soft)_34%,var(--bg))] shadow-[var(--shadow-card)]"
        : "border-[var(--line)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--soft)_38%,var(--card))_0%,var(--card)_100%)] shadow-[var(--shadow-card)]";

  if (reducedMotion) {
    return (
      <div
        className={`relative flex flex-wrap content-start gap-2.5 overflow-hidden rounded-[var(--radius-card-lg)] border p-6 ${surfaceClass}`}
      >
        {items.map((item) => {
          const isSelected =
            selectedId === item.id || Boolean(selectedIds?.includes(item.id));
          const isDimmed = Boolean(dimmedIds?.includes(item.id));
          const tone = TONE_CLASSES[item.tone ?? "card"];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem?.(item)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-[opacity,box-shadow] duration-200 ${tone} ${
                isSelected ? "ring-2 ring-[var(--brand)]" : ""
              } ${isDimmed ? "opacity-35" : "opacity-100"}`}
            >
              {item.accent && (
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.accent }}
                  className="h-2 w-2 shrink-0 rounded-full"
                />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
      className={`theme-surface ck-spotlight relative flex flex-col overflow-hidden rounded-[var(--radius-card-lg)] border ${surfaceClass}`}
    >
      {/* Dedicated Non-Overlapping Control Bar */}
      {(hint || topRightSlot) && (
        <div
          className={`relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3 ${
            variant === "dark"
              ? "border-white/10 bg-white/[0.03]"
              : "border-[var(--line)]/70 bg-[var(--card)]/75"
          }`}
        >
          {hint && (
            <div
              className={`flex items-center gap-2 text-[11.5px] font-medium ${
                variant === "dark" ? "text-[#b6bce2]" : "text-[var(--mute)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]"
              />
              <span>{hint}</span>
            </div>
          )}
          {topRightSlot && (
            <div className="flex flex-wrap items-center gap-1.5">
              {topRightSlot}
            </div>
          )}
        </div>
      )}

      {/* Isolated Physics Canvas Container */}
      <div
        ref={containerRef}
        style={{ touchAction: "pan-y" }}
        className={`relative w-full flex-1 select-none overflow-hidden ${heightClassName}`}
      >
        {/* Architectural Micro-Grid Texture */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            variant === "dark" ? "bg-blueprint-grid opacity-55" : "opacity-45"
          }`}
          style={
            variant !== "dark"
              ? {
                  backgroundImage:
                    "radial-gradient(var(--line) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }
              : undefined
          }
        />

        {/* Centered Editorial Watermark */}
        {watermark && (
          <span
            aria-hidden="true"
            className={`font-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[clamp(44px,6.2vw,84px)] font-extrabold leading-none tracking-[-0.055em] ${
              variant === "dark"
                ? "text-white/[0.045]"
                : "text-[var(--ink)]/[0.045]"
            }`}
          >
            {watermark}
          </span>
        )}

        {/* Physics-Synced Interactive DOM Bodies */}
        {items.map((item, idx) => {
          const isSelected =
            selectedId === item.id || Boolean(selectedIds?.includes(item.id));
          const isDimmed = Boolean(dimmedIds?.includes(item.id));
          const tone = TONE_CLASSES[item.tone ?? "card"];

          if (item.shape === "circle") {
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={(e) => {
                  if (!isReady || e.detail === 0) onSelectItem?.(item);
                }}
                style={{
                  opacity: isReady ? (isDimmed ? 0.28 : 1) : 0,
                  touchAction: "none",
                }}
                className={`absolute left-0 top-0 grid h-[72px] w-[72px] cursor-grab flex-col place-items-center rounded-full border p-2 text-center transition-[border-color,box-shadow,opacity,background-color] duration-200 active:cursor-grabbing max-[640px]:h-[62px] max-[640px]:w-[62px] ${tone} ${
                  isSelected
                    ? "ring-2 ring-[#8b96ff] shadow-[0_0_26px_-4px_rgba(111,124,255,0.6)]"
                    : ""
                }`}
              >
                <span className="font-display text-[13px] font-extrabold leading-tight max-[640px]:text-[11px]">
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="mt-0.5 text-[9.5px] opacity-80">
                    {item.sublabel}
                  </span>
                )}
              </button>
            );
          }

          if (item.shape === "card") {
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={(e) => {
                  if (!isReady || e.detail === 0) onSelectItem?.(item);
                }}
                style={{
                  opacity: isReady ? (isDimmed ? 0.28 : 1) : 0,
                  touchAction: "none",
                }}
                className={`absolute left-0 top-0 flex min-w-[132px] cursor-grab flex-col items-start rounded-[16px] border px-4 py-2.5 text-left transition-[border-color,box-shadow,opacity,background-color] duration-200 active:cursor-grabbing max-[640px]:min-w-[116px] max-[640px]:px-3.5 max-[640px]:py-2 ${tone} ${
                  isSelected
                    ? variant === "dark"
                      ? "!border-[#7e8aff] !bg-[#2a3cff]/25 shadow-[0_0_24px_-6px_rgba(111,124,255,0.55)]"
                      : "!border-[var(--brand)] !bg-[color-mix(in_srgb,var(--soft)_65%,var(--card))] shadow-[0_12px_26px_-10px_rgba(42,60,255,0.28)]"
                    : ""
                }`}
              >
                <span className="flex items-center gap-2 font-display text-[13.5px] font-extrabold leading-tight max-[640px]:text-[12.5px]">
                  {item.accent && (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: item.accent }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.sublabel && (
                  <span className="mt-1 pl-4 text-[10.5px] font-medium tracking-[0.02em] opacity-75">
                    {item.sublabel}
                  </span>
                )}
              </button>
            );
          }

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              onClick={(e) => {
                if (!isReady || e.detail === 0) onSelectItem?.(item);
              }}
              style={{
                opacity: isReady ? (isDimmed ? 0.28 : 1) : 0,
                touchAction: "none",
              }}
              className={`absolute left-0 top-0 inline-flex cursor-grab items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 font-display text-[13.5px] font-bold tracking-[-0.015em] transition-[border-color,box-shadow,opacity,background-color] duration-200 active:cursor-grabbing max-[640px]:px-3.5 max-[640px]:py-2 max-[640px]:text-[12.5px] ${tone} ${
                isSelected
                  ? variant === "dark"
                    ? "!border-[#7e8aff] !bg-[#2a3cff]/25 shadow-[0_0_24px_-6px_rgba(111,124,255,0.55)]"
                    : "!border-[var(--brand)] !bg-[color-mix(in_srgb,var(--soft)_65%,var(--card))] shadow-[0_12px_26px_-10px_rgba(42,60,255,0.28)]"
                  : ""
              }`}
            >
              {item.accent && (
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.accent }}
                  className="h-2 w-2 shrink-0 rounded-full"
                />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
