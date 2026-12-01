import type { HeroExpertise } from "@/data/hero";

interface HeroCardVisualProps {
  id: HeroExpertise["id"];
}

export function HeroCardVisual({ id }: HeroCardVisualProps) {
  if (id === "web-dev") {
    return (
      <div className="relative flex h-[206px] w-full items-center justify-center max-[860px]:h-[172px]">
        {/* Solid Dark Browser / Code Window */}
        <div className="w-[88%] rounded-2xl border border-white/20 bg-[#0d1238] p-3.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)]">
          <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
              <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
              <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
            </div>
            <span className="rounded-md bg-[#1a2258] px-2 py-0.5 font-mono text-[10px] text-white/85">
              coderkube.app
            </span>
          </div>

          <div className="grid grid-cols-[1.15fr_0.85fr] gap-2.5">
            <div className="flex flex-col gap-2 rounded-xl bg-[#141b4d] p-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-8 rounded-full bg-[#6f7cff]" />
                <span className="h-2 w-12 rounded-full bg-[#313b78]" />
              </div>
              <div className="flex items-center gap-1.5 pl-3">
                <span className="h-2 w-10 rounded-full bg-[#6fe0c5]" />
                <span className="h-2 w-7 rounded-full bg-[#313b78]" />
              </div>
              <div className="flex items-center gap-1.5 pl-3">
                <span className="h-2 w-6 rounded-full bg-[#4d599e]" />
                <span className="h-2 w-11 rounded-full bg-[#8f9bff]" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-9 rounded-full bg-[#313b78]" />
                <span className="h-2 w-5 rounded-full bg-[#6f7cff]" />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-[#1e2c8a] p-2.5">
              <span className="text-[10px] font-medium text-white/80">
                Uptime
              </span>
              <b className="font-display text-lg font-extrabold leading-none text-white">
                99.9%
              </b>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0d1238]">
                <div className="h-full w-[94%] rounded-full bg-[#6fe0c5]" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating Solid Performance Card */}
        <div className="absolute -bottom-1 right-1 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-[#0d1238] px-3.5 py-2.5 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.45)]">
          <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#34d399] bg-[#10333a] font-display text-xs font-extrabold text-[#6ee7b7]">
            99
          </div>
          <div>
            <b className="font-display block text-xs font-semibold leading-tight text-white">
              Core Web Vitals
            </b>
            <span className="text-[10px] text-white/75">0.6s LCP · Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "app-dev") {
    return (
      <div className="relative flex h-[206px] w-full items-center justify-center max-[860px]:h-[172px]">
        {/* Solid Dark Device Frame */}
        <div className="relative flex h-[190px] w-[144px] flex-col justify-between rounded-[26px] border border-white/25 bg-[#150b33] p-3 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.5)] max-[860px]:h-[164px] max-[860px]:w-[126px]">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-[#36226b]" />

          <div className="rounded-xl bg-[#29155e] p-2.5">
            <span className="block text-[9px] font-medium uppercase tracking-wider text-white/75">
              Active Users
            </span>
            <b className="font-display text-base font-extrabold text-white">
              128.4K
            </b>
            <svg
              viewBox="0 0 100 30"
              className="mt-1 h-6 w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 24 C18 22, 26 10, 42 14 C58 18, 70 4, 98 6"
                stroke="#ff9ec2"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="98" cy="6" r="3" fill="#ffffff" />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-[#23124f] p-2">
              <span className="block h-1.5 w-7 rounded-full bg-[#7253b8]" />
              <span className="mt-1.5 block font-display text-[11px] font-bold text-white">
                iOS 18
              </span>
            </div>
            <div className="rounded-lg bg-[#23124f] p-2">
              <span className="block h-1.5 w-7 rounded-full bg-[#7253b8]" />
              <span className="mt-1.5 block font-display text-[11px] font-bold text-white">
                Android
              </span>
            </div>
          </div>
        </div>

        {/* Floating Solid Store Rating Card */}
        <div className="absolute left-2 top-3 rounded-2xl border border-white/25 bg-[#1b0e42] px-3 py-2 shadow-xl">
          <span className="block text-[10px] tracking-[1.5px] text-[#fbbf24]">
            ★★★★★
          </span>
          <b className="font-display text-xs font-semibold text-white">
            4.9 App Store
          </b>
        </div>

        {/* Floating Solid FPS Chip */}
        <div className="absolute bottom-2 right-2 rounded-2xl border border-white/25 bg-[#1b0e42] px-3 py-2 shadow-xl">
          <span className="text-[10px] text-white/75">Motion</span>
          <b className="font-display block text-xs font-semibold text-[#e9d5ff]">
            60 fps Native
          </b>
        </div>
      </div>
    );
  }

  if (id === "ui-ux") {
    return (
      <div className="relative flex h-[206px] w-full items-center justify-center max-[860px]:h-[172px]">
        {/* Solid Design Canvas Frame */}
        <div className="relative w-[86%] rounded-2xl border border-dashed border-white/45 bg-[#062b25] p-3.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)]">
          <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-xs border border-white bg-[#2dd4bf]" />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-xs border border-white bg-[#2dd4bf]" />
          <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-xs border border-white bg-[#2dd4bf]" />
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-xs border border-white bg-[#2dd4bf]" />

          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] text-[#6fe0c5]">
              Frame / Hero_v4
            </span>
            <span className="rounded bg-[#0d4a40] px-1.5 py-0.5 font-mono text-[9px] text-white/85">
              Auto-Layout
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto] items-center gap-3">
            <div className="rounded-xl bg-[#0a3c34] p-3">
              <span className="font-display block text-2xl font-extrabold leading-none text-white">
                Aa
              </span>
              <span className="mt-1 block text-[10px] text-white/75">
                Bricolage · 800
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex gap-1.5">
                <span className="h-5 w-5 rounded-md bg-[#2a3cff] ring-1 ring-white/40" />
                <span className="h-5 w-5 rounded-md bg-[#2dd4bf] ring-1 ring-white/40" />
              </div>
              <div className="flex gap-1.5">
                <span className="h-5 w-5 rounded-md bg-[#f5a623] ring-1 ring-white/40" />
                <span className="h-5 w-5 rounded-md bg-white ring-1 ring-white/40" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-3 right-4 flex items-center gap-1">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L12.5 5.5L7.5 7.5L5.5 12.5L1.5 1.5Z"
                fill="#2dd4bf"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            </svg>
            <span className="rounded-full bg-[#2dd4bf] px-2.5 py-0.5 text-[10px] font-bold text-[#05241f] shadow-md">
              UI/UX Team
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[206px] w-full items-center justify-center max-[860px]:h-[172px]">
      <div className="relative flex w-[88%] flex-col gap-2.5 rounded-2xl border border-white/25 bg-[#381907] p-3.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between rounded-xl bg-[#4f250d] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
            <span className="font-display text-xs font-semibold text-white">
              Storefront Live
            </span>
          </div>
          <span className="rounded-full bg-[#6b3312] px-2 py-0.5 text-[10px] font-semibold text-[#ffd08a]">
            Published ✓
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/15 bg-[#46200a] p-2.5">
            <span className="mb-1.5 block h-1.5 w-10 rounded-full bg-[#f59d42]" />
            <b className="font-display block text-sm font-bold text-white">
              Modular Blocks
            </b>
            <span className="text-[10px] text-white/75">Drag &amp; Edit</span>
          </div>
          <div className="rounded-xl border border-white/15 bg-[#46200a] p-2.5">
            <span className="mb-1.5 block h-1.5 w-10 rounded-full bg-[#ffd08a]" />
            <b className="font-display block text-sm font-bold text-white">
              2× Speed
            </b>
            <span className="text-[10px] text-white/75">SEO + Edge</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/20 bg-[#6b3312] px-3 py-2">
          <span className="text-[11px] font-medium text-white/90">
            Conversion Lift
          </span>
          <b className="font-display text-sm font-extrabold text-[#ffd08a]">
            +42%
          </b>
        </div>
      </div>
    </div>
  );
}
