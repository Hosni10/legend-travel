import { StarIcon } from "./icons";

/** Typographic wordmark. Replace with the agency's vector logo once supplied. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex items-center gap-2.5 leading-none ${className}`}>
      <StarIcon className="size-4 text-terracotta" />
      <span className="flex flex-col">
        <span className="font-[family-name:var(--font-cormorant)] text-[1.45rem] font-semibold tracking-[0.22em]">
          LEGEND
        </span>
        <span className="mt-0.5 font-[family-name:var(--font-manrope)] text-[0.55rem] font-semibold tracking-[0.62em] opacity-80">
          TRAVEL
        </span>
      </span>
    </span>
  );
}
