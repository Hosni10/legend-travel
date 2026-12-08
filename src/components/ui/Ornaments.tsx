import { useId } from "react";
import { StarIcon } from "./icons";

export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-25" />
      <StarIcon className="size-3.5 opacity-70" />
      <span className="h-px flex-1 bg-current opacity-25" />
    </div>
  );
}

/** Subtle zellige lattice drawn from eight-pointed stars. Use sparingly, at low opacity. */
export function ZelligePattern({ className = "", opacity = 0.08 }: { className?: string; opacity?: number }) {
  const id = useId();
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity={opacity}>
            <path d="M28 6 34.4 21.6 50 28 34.4 34.4 28 50 21.6 34.4 6 28 21.6 21.6Z" />
            <rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)" />
            <rect x="16" y="16" width="24" height="24" />
            <path d="M0 0 6 6M56 0 50 6M0 56 6 50M56 56 50 50" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
