"use client";

import { useState } from "react";
import { useIconHover } from "@animateicons/react";
import {
  LinkedinIcon,
  MessageCircleIcon,
  UsersIcon,
} from "@animateicons/react/lucide";
import { LIVE_CHAT_CHANNELS, type LiveChatChannel } from "@/data/site";

function LiveChatChannelButton({ channel }: { channel: LiveChatChannel }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <a
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with CoderKube on ${channel.label}`}
      title={channel.label}
      style={{ "--chat-c": channel.accent } as React.CSSProperties}
      {...triggerProps}
      className="theme-surface group relative grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_14px_30px_-10px_rgba(13,16,48,0.28)] transition-[transform,border-color,color,background-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[var(--chat-c)] hover:bg-[var(--chat-c)] hover:text-white hover:shadow-[0_18px_36px_-10px_rgba(13,16,48,0.34)]"
    >
      {channel.id === "whatsapp" ? (
        <MessageCircleIcon
          ref={ref}
          size={17}
          aria-hidden="true"
          className="inline-flex"
        />
      ) : channel.id === "teams" ? (
        <UsersIcon
          ref={ref}
          size={17}
          aria-hidden="true"
          className="inline-flex"
        />
      ) : (
        <LinkedinIcon
          ref={ref}
          size={16}
          aria-hidden="true"
          className="inline-flex"
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 max-[640px]:hidden"
      >
        {channel.label}
      </span>
    </a>
  );
}

export function LiveChatWidget() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <aside
      aria-label="Live chat options"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-3 max-[640px]:bottom-3.5 max-[640px]:left-3.5"
    >
      {/* Borderless minimal Live Chat status label (clickable toggle on mobile) */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-controls="live-chat-channels"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[var(--bg)]/80 px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_8px_20px_-8px_rgba(13,16,48,0.14)] backdrop-blur-md transition-opacity hover:opacity-85 min-[641px]:cursor-default min-[641px]:hover:opacity-100"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
        </span>
        <span className="whitespace-nowrap">Live chat</span>
      </button>

      {/* Clean circular Lucide icon buttons */}
      <div
        id="live-chat-channels"
        className={`flex items-center gap-2 transition-[opacity,transform] duration-300 ${
          mobileOpen
            ? "max-[640px]:pointer-events-auto max-[640px]:translate-x-0 max-[640px]:opacity-100"
            : "max-[640px]:pointer-events-none max-[640px]:-translate-x-2 max-[640px]:opacity-0"
        }`}
      >
        {LIVE_CHAT_CHANNELS.map((channel) => (
          <LiveChatChannelButton key={channel.id} channel={channel} />
        ))}
      </div>
    </aside>
  );
}
