import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
  activeLenis = instance;
}

export function scrollToPosition(
  target: number | string | HTMLElement,
  options?: { offset?: number; duration?: number }
): void {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.05,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: "smooth" });
}

