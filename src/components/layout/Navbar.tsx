"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { useNavigationLoader } from "@/components/providers/NavigationLoaderProvider";
import { LogoMark } from "@/components/ui/LogoMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const { navigateWithLoader } = useNavigationLoader();

  const navTrackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const indicatorVisibleRef = useRef(false);

  const activeRouteIdx = NAV_LINKS.findIndex(
    (link) =>
      link.href !== "/" &&
      !link.href.includes("#") &&
      pathname === link.href
  );

  const syncIndicator = useCallback((idx: number | null, immediate = false) => {
    const el = indicatorRef.current;
    if (!el) return;

    const reduce = immediate || prefersReducedMotion();

    if (idx === null || idx < 0) {
      indicatorVisibleRef.current = false;
      if (reduce) {
        gsap.set(el, { opacity: 0, scale: 1 });
        return;
      }
      gsap.to(el, {
        opacity: 0,
        scale: 0.95,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      return;
    }

    const targetLink = linkRefs.current[idx];
    if (!targetLink) return;

    const targetX = targetLink.offsetLeft;
    const targetWidth = targetLink.offsetWidth;

    if (reduce) {
      indicatorVisibleRef.current = true;
      gsap.set(el, {
        x: targetX,
        width: targetWidth,
        opacity: 1,
        scale: 1,
      });
      return;
    }

    if (!indicatorVisibleRef.current) {
      // Bloom in directly on the first entered link instead of streaking from x=0
      indicatorVisibleRef.current = true;
      gsap.set(el, {
        x: targetX,
        width: targetWidth,
        opacity: 0,
        scale: 0.94,
      });
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 0.24,
        ease: "power3.out",
        overwrite: "auto",
      });
      return;
    }

    // Seamlessly glide indicator from the previous link to the newly hovered link
    gsap.to(el, {
      x: targetX,
      width: targetWidth,
      opacity: 1,
      scale: 1,
      duration: 0.34,
      ease: "power3.out",
      force3D: true,
      overwrite: "auto",
    });
  }, []);

  useEffect(() => {
    syncIndicator(hoveredIdx);
  }, [hoveredIdx, syncIndicator]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960 && hoveredIdx !== null) {
        syncIndicator(hoveredIdx, true);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [hoveredIdx, syncIndicator]);

  useEffect(() => {
    const updateScrollState = () => {
      const next = window.scrollY > 40;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (hoveredIdx !== null) {
      syncIndicator(hoveredIdx, true);
    }
  }, [isScrolled, hoveredIdx, syncIndicator]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-[env(safe-area-inset-top,0px)] z-50 transition-colors duration-300 ${
        isScrolled
          ? "pointer-events-none bg-transparent"
          : "theme-surface bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-[14px]"
      }`}
    >
      <div className="wrap">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto relative mx-auto flex items-center justify-between gap-4 transition-[max-width,height,padding,transform,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-colors ${
            isScrolled
              ? "h-[64px] max-w-[1140px] translate-y-2.5 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_88%,transparent)] px-5 shadow-[0_18px_48px_-22px_rgba(13,16,48,0.24)] backdrop-blur-[18px] max-[860px]:px-4"
              : "h-[74px] max-w-full translate-y-0 rounded-none border border-transparent bg-transparent px-0 shadow-none"
          }`}
        >
          <Link
            href="/"
            onClick={(e) => {
              setMenuOpen(false);
              navigateWithLoader("/", "Home", e);
            }}
            className="font-display flex shrink-0 items-center gap-2.5 text-[20px] font-extrabold tracking-[-0.02em]"
          >
            <LogoMark />
            <span>CoderKube</span>
          </Link>

          {/* Desktop Navigation with Seamless Gliding Soft-Blue Pill Hover */}
          <div
            ref={navTrackRef}
            onMouseLeave={() => setHoveredIdx(null)}
            onBlur={(e) => {
              if (!navTrackRef.current?.contains(e.relatedTarget as Node | null)) {
                setHoveredIdx(null);
              }
            }}
            className="relative hidden items-center gap-0.5 min-[961px]:inline-flex"
          >
            {/* Gliding Borderless Soft-Blue Pill Indicator */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              style={{ opacity: 0, width: 0 }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[var(--brand)]/10"
            />

            {NAV_LINKS.map((link, idx) => {
              const isHovered = idx === hoveredIdx;
              const isCurrentPage = idx === activeRouteIdx;

              return (
                <Link
                  key={link.label}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={link.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={(e) => {
                    setMenuOpen(false);
                    navigateWithLoader(link.href, link.label, e);
                  }}
                  aria-current={isCurrentPage ? "page" : undefined}
                  className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] transition-colors duration-200 ${
                    isCurrentPage
                      ? "font-semibold text-[var(--ink)]"
                      : isHovered
                        ? "font-medium text-[var(--ink)]"
                        : "font-medium text-[var(--mute)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isCurrentPage && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[var(--brand)] transition-opacity duration-200"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile / Tablet Dropdown Menu */}
          {menuOpen && (
            <div
              id="primary-nav-links"
              className="absolute inset-x-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-4 shadow-[0_28px_60px_-20px_rgba(13,16,48,0.26)] min-[961px]:hidden"
            >
              {NAV_LINKS.map((link, idx) => {
                const isCurrentPage = idx === activeRouteIdx;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      setMenuOpen(false);
                      navigateWithLoader(link.href, link.label, e);
                    }}
                    aria-current={isCurrentPage ? "page" : undefined}
                    className={`flex items-center justify-between rounded-full px-4 py-2.5 text-[15px] transition-colors duration-200 ${
                      isCurrentPage
                        ? "bg-[var(--brand)]/10 font-semibold text-[var(--brand)]"
                        : "text-[var(--mute)] hover:bg-[var(--brand)]/8 hover:text-[var(--ink)]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-display text-xs font-semibold tabular-nums opacity-60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle />
            <MagneticButton
              onClick={() => {
                setMenuOpen(false);
                openProjectInquiryModal();
              }}
              size="sm"
              className="max-[480px]:hidden"
            >
              Get a quote
            </MagneticButton>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-nav-links"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="hidden cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-3.5 py-2 text-[14px] font-medium text-[var(--ink)] max-[960px]:block"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
