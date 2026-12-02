"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface NavigationLoaderContextValue {
  navigateWithLoader: (
    href: string,
    label?: string,
    event?: MouseEvent<HTMLElement>
  ) => void;
}

const NavigationLoaderContext = createContext<NavigationLoaderContextValue>({
  navigateWithLoader: () => {},
});

export function useNavigationLoader() {
  return useContext(NavigationLoaderContext);
}

function splitTargetPath(href: string, currentPath: string) {
  if (href.startsWith("#")) {
    return { path: currentPath, hash: href };
  }
  const [rawPath, rawHash] = href.split("#");
  const normalizedPath = rawPath === "" ? "/" : rawPath;
  return {
    path: normalizedPath,
    hash: rawHash ? `#${rawHash}` : "",
  };
}

export function NavigationLoaderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [isVisible, setIsVisible] = useState(false);
  const [routeLabel, setRouteLabel] = useState("Loading page");

  const overlayRef = useRef<HTMLDivElement>(null);
  const pendingPathRef = useRef<string | null>(null);
  const startedAtRef = useRef(0);
  const pushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (pushTimerRef.current) clearTimeout(pushTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    pushTimerRef.current = null;
    hideTimerRef.current = null;
    safetyTimerRef.current = null;
  }, []);

  const dismissLoader = useCallback(() => {
    const el = overlayRef.current;
    pendingPathRef.current = null;

    if (!el) {
      setIsVisible(false);
      return;
    }

    const reduced = prefersReducedMotion();
    gsap.to(el, {
      opacity: 0,
      scale: reduced ? 1 : 1.03,
      duration: reduced ? 0.14 : 0.34,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => setIsVisible(false),
    });
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Entrance reveal when loader becomes active
  useEffect(() => {
    if (!isVisible || !overlayRef.current) return;
    const reduced = prefersReducedMotion();
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0, scale: reduced ? 1 : 0.97 },
      {
        opacity: 1,
        scale: 1,
        duration: reduced ? 0.12 : 0.24,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [isVisible]);

  // Complete fade-out smoothly once Next.js mounts the destination route
  useEffect(() => {
    if (!isVisible || !pendingPathRef.current) return;
    if (pathname !== pendingPathRef.current) return;

    const minDuration = prefersReducedMotion() ? 220 : 620;
    const elapsed = performance.now() - startedAtRef.current;
    const waitMs = Math.max(0, minDuration - elapsed);

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      dismissLoader();
    }, waitMs);
  }, [pathname, isVisible, dismissLoader]);

  const navigateWithLoader = useCallback(
    (href: string, label?: string, event?: MouseEvent<HTMLElement>) => {
      if (
        event &&
        (event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0)
      ) {
        return;
      }

      const { path: targetPath } = splitTargetPath(href, pathname);

      // Only play full page transition loader when navigating between pages
      if (targetPath === pathname) {
        return;
      }

      event?.preventDefault();
      clearTimers();

      pendingPathRef.current = targetPath;
      startedAtRef.current = performance.now();
      setRouteLabel(label ? `Opening ${label}` : "Loading page");
      setIsVisible(true);

      const reduced = prefersReducedMotion();
      pushTimerRef.current = setTimeout(
        () => {
          router.push(href);
        },
        reduced ? 40 : 200
      );

      // Fail-safe dismissal in case navigation finishes externally or aborts
      safetyTimerRef.current = setTimeout(() => {
        dismissLoader();
      }, 2400);
    },
    [pathname, clearTimers, router, dismissLoader]
  );

  return (
    <NavigationLoaderContext.Provider value={{ navigateWithLoader }}>
      {children}

      {isVisible && (
        <div
          ref={overlayRef}
          role="status"
          aria-live="polite"
          aria-label={routeLabel}
          className="fixed inset-0 z-[95] grid place-items-center bg-[var(--bg)]/92 backdrop-blur-xl"
        >
          <div className="flex flex-col items-center gap-5">
            {/* Branded Cube-Inspired Orbital Ring */}
            <div className="relative grid h-32 w-32 place-items-center">
              {/* Soft Cobalt Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full bg-[#2a3cff]/18 blur-2xl"
              />

              <svg
                width="128"
                height="128"
                viewBox="0 0 128 128"
                fill="none"
                aria-hidden="true"
                className="overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="ck-cube-ring-grad"
                    x1="14"
                    y1="14"
                    x2="114"
                    y2="114"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#2a3cff" />
                    <stop offset="55%" stopColor="#8f9bff" />
                    <stop offset="100%" stopColor="#2a3cff" />
                  </linearGradient>
                </defs>

                {/* Subtle Static Hexagonal Cube Frame */}
                <polygon
                  points="64,10 111,37 111,91 64,118 17,91 17,37"
                  stroke="var(--line)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Outer Rotating Hexagonal Cube Ring + Vertex Dots */}
                <g className="cube-loader-outer">
                  <polygon
                    points="64,10 111,37 111,91 64,118 17,91 17,37"
                    stroke="url(#ck-cube-ring-grad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="156 156"
                    className="cube-loader-dash"
                  />
                  <circle cx="64" cy="10" r="3.4" fill="#2a3cff" />
                  <circle cx="111" cy="91" r="2.6" fill="#8f9bff" />
                  <circle cx="17" cy="91" r="2.6" fill="#8f9bff" />
                </g>

                {/* Counter-Rotating Inner Isometric Cube Wireframe */}
                <g className="cube-loader-inner">
                  <polygon
                    points="64,24 98,44 98,84 64,104 30,84 30,44"
                    stroke="#8f9bff"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                    strokeDasharray="36 22"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Center Breathing CoderKube 3D Mark */}
                <g className="cube-loader-core">
                  <path
                    d="M64 40 L84 51.5 V76.5 L64 88 L44 76.5 V51.5 Z"
                    fill="#2a3cff"
                  />
                  <path
                    d="M64 40 L84 51.5 L64 63 L44 51.5 Z"
                    fill="#8f9bff"
                  />
                  <path
                    d="M64 63 L84 51.5 V76.5 L64 88 Z"
                    fill="#1623b8"
                  />
                  <path
                    d="M64 63 V88 M64 63 L44 51.5 M64 63 L84 51.5"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.92"
                  />
                </g>
              </svg>
            </div>

            <div className="text-center">
              <span className="font-display block text-base font-extrabold tracking-[-0.02em] text-[var(--ink)]">
                CoderKube
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--mute)]">
                {routeLabel}…
              </span>
            </div>
          </div>
        </div>
      )}
    </NavigationLoaderContext.Provider>
  );
}

