"use client";

import { useSyncExternalStore } from "react";
import { useIconHover } from "@animateicons/react";
import { MoonIcon, SunIcon } from "@animateicons/react/lucide";

const STORAGE_KEY = "ck-theme";
const THEME_EVENT = "ck-theme-change";

function getSystemDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getThemeSnapshot(): boolean | null {
  if (typeof document === "undefined") return null;
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return getSystemDark();
}

function getServerSnapshot(): boolean | null {
  return null;
}

function applySchemeToDom(nextOverride: "light" | "dark" | null) {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (nextOverride) {
    root.setAttribute("data-theme", nextOverride);
    meta?.setAttribute("content", nextOverride);
  } else {
    root.removeAttribute("data-theme");
    meta?.setAttribute("content", "light dark");
  }
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    const val =
      e.newValue === "light" || e.newValue === "dark" ? e.newValue : null;
    applySchemeToDom(val);
    onStoreChange();
  };

  mq.addEventListener("change", onStoreChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onStoreChange);

  return () => {
    mq.removeEventListener("change", onStoreChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onStoreChange);
  };
}

export function ThemeToggle() {
  const { ref: iconRef, triggerProps } = useIconHover();
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  const mounted = isDark !== null;

  const handleToggle = () => {
    const systemDark = getSystemDark();
    const targetDark = !(isDark ?? systemDark);
    const targetScheme = targetDark ? "dark" : "light";

    if (targetDark === systemDark) {
      applySchemeToDom(null);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage access errors
      }
    } else {
      applySchemeToDom(targetScheme);
      try {
        localStorage.setItem(STORAGE_KEY, targetScheme);
      } catch {
        // Ignore storage access errors
      }
    }

    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      {...triggerProps}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Switch between light and dark mode"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="theme-surface grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_10px_24px_-8px_rgba(13,16,48,0.16)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[var(--soft)] hover:shadow-[0_14px_28px_-8px_rgba(13,16,48,0.22)]"
    >
      {mounted && isDark ? (
        <SunIcon ref={iconRef} size={18} aria-hidden="true" className="inline-flex" />
      ) : (
        <MoonIcon ref={iconRef} size={18} aria-hidden="true" className="inline-flex" />
      )}
    </button>
  );
}
