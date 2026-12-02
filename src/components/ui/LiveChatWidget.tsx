"use client";

import { useState } from "react";
import { LIVE_CHAT_CHANNELS, type LiveChatChannel } from "@/data/site";

function ChannelIcon({ id }: { id: LiveChatChannel["id"] }) {
  if (id === "whatsapp") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (id === "teams") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M19.2 8.2h2.3c.83 0 1.5.67 1.5 1.5v5.1a3.2 3.2 0 0 1-3.2 3.2h-.3c-.18 1.72-1.63 3-3.4 3h-2.4c-1.88 0-3.4-1.52-3.4-3.4V10c0-.99.81-1.8 1.8-1.8h7.1Zm-1-2.2a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM14.5 6.8a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8ZM3 6.2h9.2c.77 0 1.4.63 1.4 1.4v9.2c0 .77-.63 1.4-1.4 1.4H3c-.77 0-1.4-.63-1.4-1.4V7.6c0-.77.63-1.4 1.4-1.4Zm2.3 3.1v1.4h2v5h1.6v-5h2V9.3H5.3Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z"
        fill="currentColor"
      />
    </svg>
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
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[var(--bg)]/80 px-2 py-1 text-xs font-medium text-[var(--ink)] backdrop-blur-md transition-opacity hover:opacity-85 min-[641px]:cursor-default min-[641px]:hover:opacity-100"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
        </span>
        <span className="whitespace-nowrap">Live chat</span>
      </button>

      {/* Clean circular brand icon buttons matching reference aesthetic */}
      <div
        id="live-chat-channels"
        className={`flex items-center gap-2 transition-[opacity,transform] duration-300 ${
          mobileOpen
            ? "max-[640px]:pointer-events-auto max-[640px]:translate-x-0 max-[640px]:opacity-100"
            : "max-[640px]:pointer-events-none max-[640px]:-translate-x-2 max-[640px]:opacity-0"
        }`}
      >
        {LIVE_CHAT_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with CoderKube on ${channel.label}`}
            title={channel.label}
            style={{ "--chat-c": channel.accent } as React.CSSProperties}
            className="theme-surface group relative grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-[0_10px_28px_-10px_rgba(13,16,48,0.28)] transition-[transform,border-color,color,background-color] duration-250 hover:-translate-y-0.5 hover:border-[var(--chat-c)] hover:bg-[var(--chat-c)] hover:text-white"
          >
            <ChannelIcon id={channel.id} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 max-[640px]:hidden"
            >
              {channel.label}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
