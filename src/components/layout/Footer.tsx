"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "@animateicons/react/lucide";
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_PRODUCT_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_SOCIAL_LINKS,
  OFFICE_ADDRESS,
} from "@/data/site";
import { LogoMark } from "@/components/ui/LogoMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { openProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/ui/CookieConsent";

export function Footer() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setIsError(true);
      setStatusMessage("Enter an email address in the format you@example.com.");
      return;
    }
    setIsError(false);
    setStatusMessage(
      `Thanks for subscribing, ${trimmed}. You are on the list.`
    );
    setEmail("");
  };

  return (
    <footer className="border-t border-[var(--line)] pb-[30px] pt-[70px]">
      <div className="wrap">
        <form
          id="footer-newsletter"
          noValidate
          onSubmit={handleSubmit}
          className="my-[50px] flex flex-wrap items-center gap-2.5"
        >
          <label
            htmlFor="newsletter-email"
            className="font-display text-lg font-semibold"
          >
            Subscribe to newsletter
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (statusMessage) {
                setStatusMessage("");
                setIsError(false);
              }
            }}
            placeholder="Your email address"
            aria-invalid={isError}
            aria-describedby={statusMessage ? "newsletter-status" : undefined}
            className="newsletter-input theme-surface min-w-[220px] max-w-[520px] flex-1 rounded-full border border-[var(--line)] bg-[var(--card)] px-5 py-3.5 font-sans text-base text-[var(--ink)]"
          />
          <MagneticButton type="submit">Subscribe</MagneticButton>
          {statusMessage && (
            <p
              id="newsletter-status"
              role="status"
              aria-live="polite"
              className={`m-0 w-full text-sm ${
                isError ? "text-[#d93025]" : "text-[var(--brand)]"
              }`}
            >
              {statusMessage}
            </p>
          )}
        </form>

        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <Link
              href="/"
              className="font-display flex items-center gap-2.5 text-[20px] font-extrabold tracking-[-0.02em]"
            >
              <LogoMark />
              <span>CoderKube</span>
            </Link>
            <p className="font-display mb-3 mt-[22px] text-[clamp(30px,3vw,44px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
              We would love to hear from you.
            </p>
            <p className="mb-[18px] mt-0 text-[15px] text-[var(--mute)]">
              Feel free to reach out if you want to collaborate with us, or
              simply have a chat.
            </p>
            <MagneticButton onClick={() => openProjectInquiryModal()}>
              Become a client
            </MagneticButton>
          </div>

          <div>
            <h4 className="font-display mb-4 mt-0 text-base font-semibold">
              Office
            </h4>
            <p className="mb-[9px] mt-0 text-[15px] text-[var(--mute)]">
              {OFFICE_ADDRESS.company}
              <br />
              {OFFICE_ADDRESS.lines[0]}
              <br />
              {OFFICE_ADDRESS.lines[1]}
            </p>
            <Link
              href={OFFICE_ADDRESS.directionsHref}
              className="mb-[9px] inline-flex items-center gap-1 text-[15px] text-[var(--mute)] hover:text-[var(--brand)]"
            >
              <span>Get directions</span>
              <ArrowUpRightIcon size={14} aria-hidden="true" className="inline-flex" />
            </Link>
            <Link
              href={OFFICE_ADDRESS.australiaHref}
              className="mb-[9px] flex w-fit items-center gap-1 text-[15px] text-[var(--mute)] hover:text-[var(--brand)]"
            >
              <span>CoderKube in Australia</span>
              <ArrowUpRightIcon size={14} aria-hidden="true" className="inline-flex" />
            </Link>
          </div>

          <div>
            <h4 className="font-display mb-4 mt-0 text-base font-semibold">
              Quick links
            </h4>
            {FOOTER_QUICK_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="mb-[9px] block text-[15px] text-[var(--mute)] hover:text-[var(--brand)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="font-display mb-4 mt-0 text-base font-semibold">
              Our products
            </h4>
            {FOOTER_PRODUCT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="mb-[9px] block text-[15px] text-[var(--mute)] hover:text-[var(--brand)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="font-display mb-4 mt-0 text-base font-semibold">
              Social links
            </h4>
            {FOOTER_SOCIAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="mb-[9px] block text-[15px] text-[var(--mute)] hover:text-[var(--brand)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-[50px] flex flex-wrap justify-between gap-3 border-t border-[var(--line)] pt-6 text-sm text-[var(--mute)]">
          <span>© 2026 CoderKube Technologies</span>
          <span>Trusted IT experts &amp; consultants since 2015</span>
          <span>
            {FOOTER_LEGAL_LINKS.map((link, idx) => (
              <span key={link.label}>
                <Link href={link.href} className="hover:text-[var(--brand)]">
                  {link.label}
                </Link>
                {idx < FOOTER_LEGAL_LINKS.length - 1 ? " · " : ""}
              </span>
            ))}
            {" · "}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
              className="cursor-pointer border-0 bg-transparent p-0 [font:inherit] text-inherit hover:text-[var(--brand)]"
            >
              Cookie settings
            </button>
          </span>
        </div>

        <div
          aria-hidden="true"
          className="footer-watermark mb-[-2vw] mt-[50px] select-none overflow-hidden whitespace-nowrap text-center"
        >
          CoderKube
        </div>
      </div>
    </footer>
  );
}

