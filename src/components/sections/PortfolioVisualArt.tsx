import type { PortfolioProject } from "@/data/work";

export function PortfolioVisualArt({ project }: { project: PortfolioProject }) {
  return (
    <div
      style={{ backgroundColor: project.color }}
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-8"
    >
      {/* Subtle Oversized Outlined Ghost Typography */}
      <span
        aria-hidden="true"
        style={{
          WebkitTextStroke: "1.5px rgba(255,255,255,0.16)",
        }}
        className="font-display pointer-events-none absolute -bottom-5 -left-2 select-none whitespace-nowrap text-[clamp(88px,11vw,160px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
      >
        {project.title}
      </span>

      {/* Top-right subtle tag */}
      <span className="absolute right-4 top-4 z-10 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md">
        {project.category}
      </span>

      {project.visualVariant === "phone" && (
        <div className="relative z-10 h-[310px] w-[166px] -rotate-6 rounded-[30px] bg-[#0d1030] p-2.5 shadow-[0_34px_64px_-18px_rgba(0,0,0,0.52)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-hover:scale-105">
          <div className="flex h-full flex-col justify-between rounded-[22px] bg-white p-3.5 text-[#0d1030]">
            <div>
              <span
                style={{ backgroundColor: project.color }}
                className="inline-block h-2 w-10 rounded-full"
              />
              <p className="font-display m-0 mt-3 whitespace-pre-line text-[17px] font-extrabold leading-[1.08] tracking-[-0.03em]">
                {project.headline}
              </p>
            </div>
            <div className="space-y-2">
              <div
                style={{ backgroundColor: project.color }}
                className="h-24 rounded-[14px] opacity-90"
              />
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-16 rounded-full bg-[#e6e8f5]" />
                <span className="h-5 w-5 rounded-full bg-[#0d1030]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {project.visualVariant === "laptop" && (
        <div className="relative z-10 h-[62%] w-[84%] max-w-[380px] rotate-2 rounded-[16px] bg-[#0d1030] p-2.5 shadow-[0_36px_70px_-20px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-hover:scale-[1.03]">
          <div className="flex h-full flex-col justify-between rounded-[10px] bg-[#f4f6fd] p-4 text-[#0d1030]">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
              </div>
              <span className="h-2 w-20 rounded-full bg-[#dde1f2]" />
            </div>

            <div className="my-auto py-2">
              <p className="font-display m-0 whitespace-pre-line text-[18px] font-extrabold leading-[1.08] tracking-[-0.03em]">
                {project.headline}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <span
                style={{ backgroundColor: project.color }}
                className="col-span-2 h-14 rounded-lg opacity-90"
              />
              <span
                style={{ backgroundColor: project.color }}
                className="h-14 rounded-lg opacity-65"
              />
            </div>
          </div>
        </div>
      )}

      {project.visualVariant === "commerce" && (
        <div className="relative z-10 flex w-[84%] max-w-[360px] flex-col gap-3 rounded-[20px] border border-white/15 bg-white/12 p-5 text-white backdrop-blur-md shadow-[0_32px_64px_-20px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
              Storefront
            </span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              {project.year}
            </span>
          </div>
          <p className="font-display m-0 whitespace-pre-line text-[22px] font-extrabold leading-[1.1] tracking-[-0.03em]">
            {project.headline}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white p-3 text-[#0d1030]">
              <span className="block text-[10px] font-medium text-[#5b6080]">
                Conversion
              </span>
              <b className="font-display text-sm font-extrabold">
                {project.metrics[0]}
              </b>
            </div>
            <div className="rounded-xl bg-white/90 p-3 text-[#0d1030]">
              <span className="block text-[10px] font-medium text-[#5b6080]">
                Checkout
              </span>
              <b className="font-display text-sm font-extrabold">Instant</b>
            </div>
          </div>
        </div>
      )}

      {project.visualVariant === "editorial" && (
        <div className="relative z-10 w-[82%] max-w-[340px] -rotate-2 rounded-[18px] bg-[#ffffff] p-6 text-[#0d1030] shadow-[0_36px_70px_-22px_rgba(0,0,0,0.46)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-hover:scale-[1.03]">
          <span
            style={{ color: project.color }}
            className="text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {project.client}
          </span>
          <p className="font-display m-0 mt-2 whitespace-pre-line text-[24px] font-extrabold leading-[1.06] tracking-[-0.035em]">
            {project.headline}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-[#e5e7f2] pt-3 text-xs font-semibold text-[#5b6080]">
            <span>{project.highlight}</span>
            <span>{project.metrics[0]}</span>
          </div>
        </div>
      )}
    </div>
  );
}

