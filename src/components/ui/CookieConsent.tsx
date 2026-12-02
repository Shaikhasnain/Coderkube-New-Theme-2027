"use client";

import { useEffect, useRef, useState } from "react";
import { XIcon } from "@animateicons/react/lucide";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const COOKIE_KEY = "ck-cookie-consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "ck-open-cookie-settings";

type ConsentValue = "all" | "essentials";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout> | undefined;

    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (!saved) {
        showTimer = setTimeout(() => setVisible(true), 350);
      }
    } catch {
      showTimer = setTimeout(() => setVisible(true), 350);
    }

    const onOpenSettings = () => {
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);

    return () => {
      if (showTimer) clearTimeout(showTimer);
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
    };
  }, []);

  useEffect(() => {
    const el = bannerRef.current;
    if (!visible || !el) return;

    const reduced = prefersReducedMotion();
    gsap.fromTo(
      el,
      { opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: reduced ? 0.01 : 0.45,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [visible]);

  const dismissWithChoice = (choice: ConsentValue) => {
    try {
      localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore storage errors
    }

    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    const el = bannerRef.current;
    if (!el || !visible) {
      setVisible(false);
      return;
    }

    const reduced = prefersReducedMotion();
    gsap.to(el, {
      opacity: 0,
      y: reduced ? 0 : 24,
      scale: reduced ? 1 : 0.95,
      duration: reduced ? 0.01 : 0.34,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => setVisible(false),
    });
  };

  return (
    <>
      {visible && (
        <aside
          ref={bannerRef}
          aria-label="Cookie consent"
          className="theme-surface fixed bottom-5 left-1/2 z-50 flex w-[min(540px,calc(100vw-32px))] -translate-x-1/2 items-center justify-between gap-5 rounded-[16px] border border-[var(--line)] bg-[var(--card)]/96 px-5 py-3.5 shadow-[0_22px_54px_-16px_rgba(13,16,48,0.26)] backdrop-blur-md max-[1060px]:left-auto max-[1060px]:right-5 max-[1060px]:translate-x-0 max-[640px]:bottom-[64px] max-[640px]:left-3.5 max-[640px]:right-3.5 max-[640px]:w-auto max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-3"
        >
          <p className="m-0 text-[12.5px] leading-[1.45] text-[var(--mute)]">
            We use cookies to see how people use the site and measure
            performance. Accept all, or keep it to essentials.{" "}
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="cursor-pointer border-0 bg-transparent p-0 font-medium text-[var(--ink)] underline decoration-[var(--line)] underline-offset-2 transition-colors hover:text-[var(--brand)]"
            >
              Cookie Policy
            </button>
          </p>

          <div className="flex shrink-0 items-center gap-3 max-[640px]:w-full max-[640px]:justify-end">
            <button
              type="button"
              onClick={() => dismissWithChoice("essentials")}
              className="cursor-pointer whitespace-nowrap border-0 bg-transparent p-1 text-[12.5px] font-medium text-[var(--mute)] transition-colors hover:text-[var(--ink)]"
            >
              Essentials only
            </button>
            <button
              type="button"
              onClick={() => dismissWithChoice("all")}
              className="cursor-pointer whitespace-nowrap rounded-full border-0 bg-[var(--ink)] px-4 py-2 text-[12.5px] font-semibold text-[var(--bg)] shadow-[0_14px_28px_-8px_rgba(13,16,48,0.34)] transition-[background-color,color,box-shadow,transform] duration-250 hover:-translate-y-0.5 hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_18px_36px_-8px_rgba(42,60,255,0.42)]"
            >
              Accept all
            </button>
          </div>
        </aside>
      )}

      {/* Native <dialog> Cookie Policy & Preferences Modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="cookie-policy-title"
        className="theme-surface m-auto w-[min(480px,calc(100vw-32px))] rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-7 text-[var(--ink)] shadow-[0_36px_90px_-20px_rgba(13,16,48,0.4)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
              Privacy &amp; Cookies
            </span>
            <h2
              id="cookie-policy-title"
              className="font-display m-0 mt-1.5 text-2xl font-extrabold tracking-[-0.03em]"
            >
              Cookie Preferences
            </h2>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close cookie preferences"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--mute)] shadow-[0_8px_18px_-6px_rgba(13,16,48,0.14)] transition-colors hover:border-[var(--brand)] hover:text-[var(--ink)]"
          >
            <XIcon size={16} aria-hidden="true" className="inline-flex" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm text-[var(--mute)]">
          <div className="rounded-[18px] border border-[var(--line)] bg-[var(--bg)]/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-display text-[15px] font-semibold text-[var(--ink)]">
                Strictly Essential
              </strong>
              <span className="rounded-full bg-[var(--soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand)]">
                Always active
              </span>
            </div>
            <p className="m-0 mt-1 text-[13px] leading-relaxed">
              Stores theme preference (light/dark) and remembers your cookie
              choice across visits.
            </p>
          </div>

          <div className="rounded-[18px] border border-[var(--line)] bg-[var(--bg)]/70 p-4">
            <strong className="font-display text-[15px] font-semibold text-[var(--ink)]">
              Analytics &amp; Experience
            </strong>
            <p className="m-0 mt-1 text-[13px] leading-relaxed">
              Helps CoderKube understand page engagement and improve load times
              across devices.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={() => dismissWithChoice("essentials")}
            className="cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-4 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)]"
          >
            Essentials only
          </button>
          <button
            type="button"
            onClick={() => dismissWithChoice("all")}
            className="cursor-pointer rounded-full border-0 bg-[var(--brand)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Accept all cookies
          </button>
        </div>
      </dialog>
    </>
  );
}
