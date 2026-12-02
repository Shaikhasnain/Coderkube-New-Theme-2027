import type { ReactNode } from "react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionTag } from "@/components/ui/SectionTag";

interface EditorialRowProps {
  tag: string;
  asideExtra?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Standard 200px-label + content two-column editorial grid.
 */
export function EditorialRow({
  tag,
  asideExtra,
  children,
  className = "",
}: EditorialRowProps) {
  return (
    <div className={`editorial-row ${className}`}>
      <div>
        <SectionTag label={tag} className="mt-2" />
        {asideExtra}
      </div>
      <div>{children}</div>
    </div>
  );
}

interface SectionHeaderProps {
  tag: string;
  tagClassName?: string;
  title: ReactNode;
  description?: string;
  descriptionClassName?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Consistent section title + optional right-side lead copy block.
 */
export function SectionHeader({
  tag,
  tagClassName = "",
  title,
  description,
  descriptionClassName = "",
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      style={{ marginBottom: "var(--section-header-mb)" }}
      className={`flex flex-wrap items-end justify-between gap-6 ${className}`}
    >
      <div>
        <SectionTag label={tag} className={`mt-0 ${tagClassName}`} />
        <AnimatedHeading className="type-section-title m-0 mt-4">
          {title}
        </AnimatedHeading>
      </div>

      {rightSlot}

      {!rightSlot && description && (
        <p
          className={`m-0 max-w-[380px] text-[15.5px] leading-relaxed text-[var(--mute)] ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

