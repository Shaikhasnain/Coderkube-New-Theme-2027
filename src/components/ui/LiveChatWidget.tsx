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
      className="theme-surface group relative grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_12px_26px_-10px_rgba(13,16,48,0.28)] transition-[transform,border-color,color,background-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[var(--chat-c)] hover:bg-[var(--chat-c)] hover:text-white"
    >
      {channel.id === "whatsapp" ? (
        <MessageCircleIcon
          ref={ref}
          size={16}
          aria-hidden="true"
          className="inline-flex"
        />
      ) : channel.id === "teams" ? (
        <UsersIcon
          ref={ref}
          size={16}
          aria-hidden="true"
          className="inline-flex"
        />
      ) : (
        <LinkedinIcon
          ref={ref}
          size={15}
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
  const [open, setOpen] = useState(false);

  return (
    <aside
      aria-label="Live chat options"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--card)_86%,transparent)] p-1.5 shadow-[0_14px_34px_-14px_rgba(13,16,48,0.28)] backdrop-blur-md max-[640px]:bottom-3 max-[640px]:left-3"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="live-chat-channels"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-opacity hover:opacity-85"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
        </span>
        <span className="whitespace-nowrap">Live chat</span>
      </button>

      <div
        id="live-chat-channels"
        className={`flex items-center gap-1.5 overflow-hidden transition-[max-width,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "max-w-[160px] translate-x-0 opacity-100 pr-0.5"
            : "pointer-events-none max-w-0 -translate-x-2 opacity-0"
        }`}
      >
        {LIVE_CHAT_CHANNELS.map((channel) => (
          <LiveChatChannelButton key={channel.id} channel={channel} />
        ))}
      </div>
    </aside>
  );
}
