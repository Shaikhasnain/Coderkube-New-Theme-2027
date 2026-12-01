interface SectionTagProps {
  label: string;
  className?: string;
}

export function SectionTag({ label, className = "" }: SectionTagProps) {
  return (
    <div
      className={`mt-3 flex items-center gap-2 text-sm text-[var(--mute)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]"
      />
      <span>{label}</span>
    </div>
  );
}

