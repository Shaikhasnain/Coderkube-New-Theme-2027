"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIconHover } from "@animateicons/react";
import {
  ArrowUpRightIcon,
  LayoutGridIcon,
  ListIcon,
  SparklesIcon,
  XIcon,
} from "@animateicons/react/lucide";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/work";
import { PortfolioVisualArt } from "@/components/sections/PortfolioVisualArt";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { ViewCursor, type ViewCursorHandle } from "@/components/ui/ViewCursor";
import { gsap, prefersReducedMotion, supportsHover } from "@/lib/gsap";

type ViewMode = "grid" | "list";

export function PortfolioPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // Staged render state so Grid <-> List and category changes can animate out & glide height cleanly
  const [renderedCategory, setRenderedCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [renderedViewMode, setRenderedViewMode] = useState<ViewMode>("grid");

  const [activeModalProject, setActiveModalProject] =
    useState<PortfolioProject | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const showcaseOuterRef = useRef<HTMLDivElement>(null);
  const itemsWrapRef = useRef<HTMLDivElement>(null);
  const toggleThumbRef = useRef<HTMLSpanElement>(null);
  const gridBtnRef = useRef<HTMLButtonElement>(null);
  const listBtnRef = useRef<HTMLButtonElement>(null);
  const viewCursorRef = useRef<ViewCursorHandle>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const hasMountedToggleRef = useRef(false);
  const hasMountedShowcaseRef = useRef(false);
  const isExitingRef = useRef(false);
  const transitionIdRef = useRef(0);

  const { ref: gridIconRef, triggerProps: gridTrigger } = useIconHover();
  const { ref: listIconRef, triggerProps: listTrigger } = useIconHover();

  const visibleProjects =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const renderedProjects =
    renderedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === renderedCategory);

  const categoryCount = (cat: "All" | PortfolioCategory) =>
    cat === "All"
      ? PORTFOLIO_PROJECTS.length
      : PORTFOLIO_PROJECTS.filter((p) => p.category === cat).length;

  // Smooth sliding indicator inside the Grid / List view switcher
  const syncToggleThumb = useCallback((mode: ViewMode, immediate = false) => {
    const thumb = toggleThumbRef.current;
    const targetBtn = mode === "grid" ? gridBtnRef.current : listBtnRef.current;
    if (!thumb || !targetBtn) return;

    const reduce = immediate || prefersReducedMotion();
    if (reduce) {
      gsap.set(thumb, {
        x: targetBtn.offsetLeft,
        width: targetBtn.offsetWidth,
        opacity: 1,
      });
      return;
    }

    gsap.to(thumb, {
      x: targetBtn.offsetLeft,
      width: targetBtn.offsetWidth,
      opacity: 1,
      duration: 0.34,
      ease: "power3.out",
      force3D: true,
      overwrite: "auto",
    });
  }, []);

  useLayoutEffect(() => {
    const isInitial = !hasMountedToggleRef.current;
    hasMountedToggleRef.current = true;
    syncToggleThumb(viewMode, isInitial);
  }, [viewMode, syncToggleThumb]);

  useEffect(() => {
    const onResize = () => syncToggleThumb(viewMode, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [viewMode, syncToggleThumb]);

  // Phase 1: Exit existing items cleanly before swapping Grid <-> List or Category DOM
  useEffect(() => {
    const outer = showcaseOuterRef.current;
    const wrap = itemsWrapRef.current;

    if (selectedCategory === renderedCategory && viewMode === renderedViewMode) {
      if (isExitingRef.current && outer && wrap) {
        isExitingRef.current = false;
        transitionIdRef.current++;
        gsap.killTweensOf(outer);
        outer.style.height = "";
        outer.style.overflow = "";
        const items = wrap.querySelectorAll(".portfolio-anim-item");
        if (items.length > 0) {
          gsap.killTweensOf(items);
          gsap.to(items, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      }
      return;
    }

    const token = ++transitionIdRef.current;
    viewCursorRef.current?.leave();

    if (!outer || !wrap || prefersReducedMotion()) {
      isExitingRef.current = false;
      if (outer) {
        gsap.killTweensOf(outer);
        outer.style.height = "";
        outer.style.overflow = "";
      }
      setRenderedCategory(selectedCategory);
      setRenderedViewMode(viewMode);
      return;
    }

    // Lock current height before exit so the page never jumps when layout swaps
    gsap.killTweensOf(outer);
    outer.style.height = `${outer.offsetHeight}px`;
    outer.style.overflow = "hidden";

    const currentItems = wrap.querySelectorAll(".portfolio-anim-item");
    if (currentItems.length === 0) {
      isExitingRef.current = false;
      setRenderedCategory(selectedCategory);
      setRenderedViewMode(viewMode);
      return;
    }

    isExitingRef.current = true;
    gsap.killTweensOf(currentItems);
    gsap.to(currentItems, {
      opacity: 0,
      y: -10,
      scale: 0.985,
      duration: 0.16,
      stagger: 0.012,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => {
        if (transitionIdRef.current !== token) return;
        isExitingRef.current = false;
        setRenderedCategory(selectedCategory);
        setRenderedViewMode(viewMode);
      },
    });
  }, [selectedCategory, viewMode, renderedCategory, renderedViewMode]);

  // Phase 2: After React swaps Grid <-> List or Category DOM, smoothly tween container height + enter items
  useLayoutEffect(() => {
    const outer = showcaseOuterRef.current;
    const wrap = itemsWrapRef.current;

    if (!hasMountedShowcaseRef.current) {
      hasMountedShowcaseRef.current = true;
      return;
    }

    if (!outer || !wrap || prefersReducedMotion()) {
      if (outer) {
        outer.style.height = "";
        outer.style.overflow = "";
      }
      return;
    }

    const targetHeight = wrap.offsetHeight;
    gsap.killTweensOf(outer);
    gsap.to(outer, {
      height: targetHeight,
      duration: 0.44,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: () => {
        outer.style.height = "";
        outer.style.overflow = "";
      },
    });

    const nextItems = wrap.querySelectorAll(".portfolio-anim-item");
    if (nextItems.length === 0) return;

    gsap.killTweensOf(nextItems);
    gsap.fromTo(
      nextItems,
      { opacity: 0, y: 20, scale: 0.975 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.045,
        ease: "power3.out",
        force3D: true,
        overwrite: "auto",
        clearProps: "transform,opacity",
      }
    );
  }, [renderedCategory, renderedViewMode]);

  const openCaseStudy = (project: PortfolioProject) => {
    viewCursorRef.current?.leave();
    setActiveModalProject(project);
    requestAnimationFrame(() => {
      modalRef.current?.showModal();
    });
  };

  return (
    <div ref={stageRef} className="relative">
      {/* Silky Smooth Cursor Follower "View" Badge */}
      <ViewCursor ref={viewCursorRef} label="View" />

      {/* 1. Editorial Page Title + Count Superscript + Right Summary */}
      <section className="wrap pb-10 pt-14 max-[860px]:pb-7 max-[860px]:pt-8">
        <SectionTag label="Selected builds" className="mt-0" />

        <div className="mt-4 flex flex-wrap items-end justify-between gap-8">
          <div className="flex items-start gap-3">
            <h1 className="type-page-hero m-0 text-[var(--ink)]">
              Portfolio
            </h1>
            <span className="font-display mt-3 text-[clamp(18px,2vw,28px)] font-bold tabular-nums text-[var(--brand)]">
              {String(visibleProjects.length).padStart(2, "0")}
            </span>
          </div>

          <p className="m-0 max-w-[380px] pb-3 text-[16px] leading-[1.55] text-[var(--mute)]">
            Web platforms, mobile apps, e-commerce stores, and UI/UX systems
            built for growing companies.
          </p>
        </div>
      </section>

      {/* 2. Interactive Filter Pills + Smooth Sliding Grid/List Switcher */}
      <section className="wrap border-y border-[var(--line)] py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const num = categoryCount(cat.id);

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-[background-color,color,border-color,box-shadow] duration-250 ${
                    isSelected
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] shadow-[0_10px_24px_-8px_rgba(13,16,48,0.28)]"
                      : "border-[var(--line)] bg-[var(--card)] text-[var(--mute)] hover:border-[var(--brand)]/45 hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
                      isSelected
                        ? "bg-[var(--bg)]/18 text-[var(--bg)]"
                        : "bg-[var(--soft)]/65 text-[var(--ink)]"
                    }`}
                  >
                    {String(num).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid / List View Switcher with Gliding Thumb */}
          <div
            role="group"
            aria-label="Switch portfolio layout"
            className="relative inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--card)] p-1"
          >
            <span
              ref={toggleThumbRef}
              aria-hidden="true"
              style={{ opacity: 0, width: 0 }}
              className="pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-[var(--ink)] shadow-[0_6px_16px_-6px_rgba(13,16,48,0.3)]"
            />
            <button
              ref={gridBtnRef}
              type="button"
              {...gridTrigger}
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                viewMode === "grid"
                  ? "text-[var(--bg)]"
                  : "text-[var(--mute)] hover:text-[var(--ink)]"
              }`}
            >
              <LayoutGridIcon ref={gridIconRef} size={14} className="inline-flex" />
              <span>Grid</span>
            </button>
            <button
              ref={listBtnRef}
              type="button"
              {...listTrigger}
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                viewMode === "list"
                  ? "text-[var(--bg)]"
                  : "text-[var(--mute)] hover:text-[var(--ink)]"
              }`}
            >
              <ListIcon ref={listIconRef} size={14} className="inline-flex" />
              <span>List</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Main Portfolio Showcase (Smooth Transition Between Grid and List Modes) */}
      <section className="wrap section-pad">
        <div ref={showcaseOuterRef}>
          <div ref={itemsWrapRef}>
            {renderedViewMode === "grid" ? (
              <div
                onMouseLeave={() => viewCursorRef.current?.leave()}
                className="grid grid-cols-2 gap-7 max-[880px]:grid-cols-1"
              >
                {renderedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    onMouseEnter={(e) => {
                      if (supportsHover()) {
                        viewCursorRef.current?.enter(e.clientX, e.clientY);
                      }
                    }}
                    onMouseMove={(e) => {
                      if (supportsHover()) {
                        viewCursorRef.current?.move(e.clientX, e.clientY);
                      }
                    }}
                    onMouseLeave={() => viewCursorRef.current?.leave()}
                    className="portfolio-anim-item group flex cursor-pointer flex-col border-0 bg-transparent p-0 text-left focus-visible:rounded-[var(--radius-card-lg)]"
                  >
                    {/* Card Visual Stage */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card-lg)] border border-[var(--line)] shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:border-[var(--brand)]/35 group-hover:shadow-[var(--shadow-card-hover)]">
                      <PortfolioVisualArt project={project} />
                    </div>

                    {/* Metadata Chip Strip matching reference bottom pills */}
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-sm transition-colors duration-300 group-hover:border-[var(--brand)]/35">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: project.color }}
                          className="h-2 w-2 rounded-full"
                        />
                        <span>{project.title}</span>
                        <span className="font-normal text-[var(--mute)]">
                          {project.client}
                        </span>
                      </span>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--soft)]/60 px-3 py-1.5 text-[11.5px] font-medium text-[var(--ink)] transition-colors duration-300 group-hover:border-[var(--brand)]/35">
                          <SparklesIcon
                            size={12}
                            aria-hidden="true"
                            className="inline-flex text-[var(--brand)]"
                          />
                          <span>{project.highlight}</span>
                        </span>
                        <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--mute)] transition-colors duration-300 group-hover:border-[var(--brand)]/35">
                          {project.category}, {project.year}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div
                onMouseLeave={() => viewCursorRef.current?.leave()}
                className="border-t border-[var(--line)]"
              >
                {renderedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    onMouseEnter={(e) => {
                      if (supportsHover()) {
                        viewCursorRef.current?.enter(e.clientX, e.clientY);
                      }
                    }}
                    onMouseMove={(e) => {
                      if (supportsHover()) {
                        viewCursorRef.current?.move(e.clientX, e.clientY);
                      }
                    }}
                    onMouseLeave={() => viewCursorRef.current?.leave()}
                    className="portfolio-anim-item group grid w-full cursor-pointer grid-cols-[64px_1.1fr_1fr_auto] items-center gap-6 rounded-2xl border-0 border-b border-[var(--line)] bg-transparent px-3 py-7 text-left transition-[padding,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--soft)]/35 hover:px-5 max-[860px]:grid-cols-[1fr_auto] max-[860px]:gap-3 max-[860px]:px-2 max-[860px]:hover:px-3"
                  >
                    <span
                      style={{ color: project.color }}
                      className="font-display text-sm font-bold tabular-nums max-[860px]:hidden"
                    >
                      {project.index}
                    </span>

                    <div>
                      <small className="block text-xs font-medium text-[var(--mute)]">
                        {project.category} · {project.year}
                      </small>
                      <h3 className="font-display m-0 mt-1 text-[clamp(24px,2.5vw,38px)] font-extrabold leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors duration-250 group-hover:text-[var(--brand)]">
                        {project.title}
                      </h3>
                    </div>

                    <p className="m-0 max-w-[440px] text-sm leading-relaxed text-[var(--mute)] max-[860px]:col-span-full">
                      {project.description}
                    </p>

                    <span
                      aria-hidden="true"
                      className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:border-[#2a3cff] group-hover:bg-[#2a3cff] group-hover:text-white"
                    >
                      <ArrowUpRightIcon size={18} className="inline-flex" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Native <dialog> Quick-View Case Study Modal */}
      <dialog
        ref={modalRef}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setActiveModalProject(null)}
        aria-labelledby="case-study-modal-title"
        className="theme-surface m-auto w-[min(640px,calc(100vw-32px))] rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-8 text-[var(--ink)] shadow-[0_40px_100px_-20px_rgba(13,16,48,0.45)] max-[640px]:p-6"
      >
        {activeModalProject && (
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  style={{ color: activeModalProject.color }}
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                >
                  {activeModalProject.category} · {activeModalProject.year}
                </span>
                <h2
                  id="case-study-modal-title"
                  className="font-display m-0 mt-1.5 text-3xl font-extrabold tracking-[-0.03em]"
                >
                  {activeModalProject.title}
                </h2>
                <p className="m-0 mt-1 text-sm text-[var(--mute)]">
                  Client: {activeModalProject.client}
                </p>
              </div>

              <button
                type="button"
                onClick={() => modalRef.current?.close()}
                aria-label="Close case study details"
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--mute)] transition-colors hover:border-[var(--brand)] hover:text-[var(--ink)]"
              >
                <XIcon size={16} aria-hidden="true" className="inline-flex" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 max-[560px]:grid-cols-1">
              {activeModalProject.metrics.map((metric) => (
                <div
                  key={metric}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/70 px-4 py-3 text-center"
                >
                  <b className="font-display text-sm font-bold text-[var(--ink)]">
                    {metric}
                  </b>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--mute)]">
              <div>
                <h3 className="font-display m-0 mb-1 text-sm font-bold text-[var(--ink)]">
                  The Challenge
                </h3>
                <p className="m-0">{activeModalProject.challenge}</p>
              </div>
              <div>
                <h3 className="font-display m-0 mb-1 text-sm font-bold text-[var(--ink)]">
                  What We Built
                </h3>
                <p className="m-0">{activeModalProject.solution}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeModalProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--mute)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
              <button
                type="button"
                onClick={() => modalRef.current?.close()}
                className="cursor-pointer border-0 bg-transparent p-0 text-xs font-semibold text-[var(--mute)] hover:text-[var(--ink)]"
              >
                Back to portfolio
              </button>
              <MagneticButton
                href="#contact"
                size="sm"
                onClick={() => modalRef.current?.close()}
              >
                Start a similar project
              </MagneticButton>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
