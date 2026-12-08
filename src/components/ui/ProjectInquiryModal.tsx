"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckIcon, XIcon } from "@animateicons/react/lucide";
import { LIVE_CHAT_CHANNELS } from "@/data/site";

export const OPEN_INQUIRY_MODAL_EVENT = "coderkube:open-inquiry";

export function openProjectInquiryModal(service?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ service?: string }>(OPEN_INQUIRY_MODAL_EVENT, {
      detail: { service },
    })
  );
}

const SERVICE_OPTIONS = [
  "UI/UX design",
  "WordPress development",
  "PHP development",
  "JS development",
  "App development",
] as const;

const TIMELINE_OPTIONS = [
  "ASAP (2–4 weeks)",
  "1–2 months",
  "Flexible / Exploring",
] as const;

export function ProjectInquiryModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const briefInputRef = useRef<HTMLTextAreaElement>(null);

  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const briefId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const briefErrorId = useId();

  const [selectedServices, setSelectedServices] = useState<string[]>([
    "UI/UX design",
  ]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    brief: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const nameError =
    touched.name && name.trim().length < 2
      ? "Enter your full name (at least 2 characters)."
      : "";
  const emailError =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Enter an email address in the format you@example.com."
      : "";
  const briefError =
    touched.brief && brief.trim().length < 10
      ? "Share a short project overview (at least 10 characters)."
      : "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleOpen = (event: Event) => {
      const custom = event as CustomEvent<{ service?: string }>;
      const requestedService = custom.detail?.service;
      if (requestedService) {
        const matched = SERVICE_OPTIONS.find(
          (opt) => opt.toLowerCase() === requestedService.toLowerCase()
        );
        if (matched) {
          setSelectedServices([matched]);
        }
      }
      setSubmitted(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    };

    const handleClose = () => {
      dialog.returnValue = "";
      setTouched({ name: false, email: false, brief: false });
    };

    window.addEventListener(OPEN_INQUIRY_MODAL_EVENT, handleOpen);
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g. Safari)
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      window.removeEventListener(OPEN_INQUIRY_MODAL_EVENT, handleOpen);
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, []);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((item) => item !== service)
          : prev
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextTouched = { name: true, email: true, brief: true };
    setTouched(nextTouched);

    const isNameValid = name.trim().length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const isBriefValid = brief.trim().length >= 10;

    if (!isNameValid) {
      nameInputRef.current?.focus();
      return;
    }
    if (!isEmailValid) {
      emailInputRef.current?.focus();
      return;
    }
    if (!isBriefValid) {
      briefInputRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setBrief("");
    setTouched({ name: false, email: false, brief: false });
    setSubmitted(false);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="m-auto w-[min(640px,calc(100vw-24px))] max-h-[calc(100svh-32px)] overflow-y-auto rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-0 text-[var(--ink)] shadow-[0_36px_90px_-24px_rgba(13,16,48,0.42)]"
    >
      <div className="p-7 max-[600px]:p-5">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--mute)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--brand)]"
              />
              <span>Start a project</span>
            </div>
            <h1
              id={titleId}
              className="font-display m-0 text-[clamp(26px,3.2vw,36px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--ink)]"
            >
              Tell us what you’re building.
            </h1>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project inquiry dialog"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            <XIcon size={17} aria-hidden="true" className="inline-flex" />
          </button>
        </div>

        {submitted ? (
          <div role="status" aria-live="polite" className="py-6">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand)] text-white">
              <CheckIcon size={22} aria-hidden="true" className="inline-flex" />
            </div>
            <h2 className="font-display m-0 mb-2 text-2xl font-extrabold tracking-[-0.025em] text-[var(--ink)]">
              Project brief ready, {name.trim()}.
            </h2>
            <p className="m-0 mb-5 text-[15px] leading-relaxed text-[var(--mute)]">
              We’ve captured your focus ({selectedServices.join(", ")}) with a
              target timeline of{" "}
              <strong className="font-medium text-[var(--ink)]">
                {timeline}
              </strong>
              . Connect directly on any channel below to start right away:
            </p>

            <div className="mb-6 flex flex-wrap gap-2.5">
              {LIVE_CHAT_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors duration-200 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: channel.accent }}
                    className="h-2 w-2 rounded-full"
                  />
                  <span>Message on {channel.label}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--mute)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                Send another brief
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="cursor-pointer rounded-full border-0 bg-[var(--brand)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-5">
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2.5 block text-sm font-semibold text-[var(--ink)]">
                What can we help you with?
              </legend>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <label
                      key={service}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                        active
                          ? "border-[var(--brand)] bg-[var(--soft)] text-[var(--ink)]"
                          : "border-[var(--line)] bg-[var(--bg)] text-[var(--mute)] hover:border-[var(--ink)]/35 hover:text-[var(--ink)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="services"
                        value={service}
                        checked={active}
                        onChange={() => toggleService(service)}
                        className="visually-hidden"
                      />
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? "bg-[var(--brand)]" : "bg-[var(--line)]"
                        }`}
                      />
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2.5 block text-sm font-semibold text-[var(--ink)]">
                Target timeline
              </legend>
              <div className="flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((option) => {
                  const active = timeline === option;
                  return (
                    <label
                      key={option}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                        active
                          ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                          : "border-[var(--line)] bg-[var(--bg)] text-[var(--mute)] hover:border-[var(--ink)]/35 hover:text-[var(--ink)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeline"
                        value={option}
                        checked={active}
                        onChange={() => setTimeline(option)}
                        className="visually-hidden"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={nameId}
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  enterKeyHint="next"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? nameErrorId : undefined}
                  placeholder="Alex Morgan"
                  className={`min-h-[48px] rounded-[14px] border bg-[var(--bg)] px-4 py-3 font-sans text-base text-[var(--ink)] transition-colors ${
                    nameError
                      ? "border-[#d93025]"
                      : "border-[var(--line)] focus:border-[var(--brand)]"
                  }`}
                />
                {nameError && (
                  <p
                    id={nameErrorId}
                    className="m-0 text-[13px] text-[#d93025]"
                  >
                    <span role="img" aria-label="Error">
                      ⚠
                    </span>{" "}
                    {nameError}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={emailId}
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Work email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailInputRef}
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, email: true }))
                  }
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? emailErrorId : undefined}
                  placeholder="you@company.com"
                  className={`min-h-[48px] rounded-[14px] border bg-[var(--bg)] px-4 py-3 font-sans text-base text-[var(--ink)] transition-colors ${
                    emailError
                      ? "border-[#d93025]"
                      : "border-[var(--line)] focus:border-[var(--brand)]"
                  }`}
                />
                {emailError && (
                  <p
                    id={emailErrorId}
                    className="m-0 text-[13px] text-[#d93025]"
                  >
                    <span role="img" aria-label="Error">
                      ⚠
                    </span>{" "}
                    {emailError}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={briefId}
                className="text-sm font-semibold text-[var(--ink)]"
              >
                Project goals or link <span aria-hidden="true">*</span>
              </label>
              <textarea
                ref={briefInputRef}
                id={briefId}
                name="brief"
                required
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, brief: true }))}
                aria-invalid={Boolean(briefError)}
                aria-describedby={briefError ? briefErrorId : undefined}
                placeholder="Tell us about your website, app, or redesign goals..."
                className={`min-h-[96px] rounded-[14px] border bg-[var(--bg)] px-4 py-3 font-sans text-base text-[var(--ink)] transition-colors ${
                  briefError
                    ? "border-[#d93025]"
                    : "border-[var(--line)] focus:border-[var(--brand)]"
                }`}
              />
              {briefError && (
                <p id={briefErrorId} className="m-0 text-[13px] text-[#d93025]">
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>{" "}
                  {briefError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
              <span className="text-xs text-[var(--mute)]">
                Free 30-min discovery call · Response within 1 business day
              </span>
              <button
                type="submit"
                className="min-h-[48px] cursor-pointer rounded-full border-0 bg-[#2a3cff] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_18px_38px_-12px_rgba(42,60,255,0.45)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#1f31eb]"
              >
                Send project brief
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

