"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { useNavigationLoader } from "@/components/providers/NavigationLoaderProvider";
import { LogoMark } from "@/components/ui/LogoMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { navigateWithLoader } = useNavigationLoader();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="theme-surface sticky top-[env(safe-area-inset-top,0px)] z-50 bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] backdrop-blur-[14px]">
      <div className="wrap">
        <nav
          aria-label="Primary"
          className="relative flex h-[72px] items-center justify-between"
        >
          <Link
            href="/"
            onClick={(e) => {
              setMenuOpen(false);
              navigateWithLoader("/", "Home", e);
            }}
            className="font-display flex items-center gap-2.5 text-[20px] font-extrabold tracking-[-0.02em]"
          >
            <LogoMark />
            <span>CoderKube</span>
          </Link>

          <div
            id="primary-nav-links"
            className={`${
              menuOpen
                ? "max-[860px]:flex max-[860px]:absolute max-[860px]:top-[72px] max-[860px]:-left-5 max-[860px]:-right-5 max-[860px]:flex-col max-[860px]:gap-[18px] max-[860px]:border-b max-[860px]:border-[var(--line)] max-[860px]:bg-[var(--bg)] max-[860px]:px-5 max-[860px]:py-6"
                : "max-[860px]:hidden"
            } flex items-center gap-[30px] text-[15px] text-[var(--mute)]`}
          >
            {NAV_LINKS.map((link) => {
              const isActiveRoute =
                link.href !== "/" &&
                !link.href.startsWith("/#") &&
                pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMenuOpen(false);
                    navigateWithLoader(link.href, link.label, e);
                  }}
                  aria-current={isActiveRoute ? "page" : undefined}
                  className={`nav-link transition-colors hover:text-[var(--ink)] ${
                    isActiveRoute ? "font-medium text-[var(--ink)]" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <MagneticButton
              href="#contact"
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
              className="hidden cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-3.5 py-2.5 text-[15px] text-[var(--ink)] max-[860px]:block"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

