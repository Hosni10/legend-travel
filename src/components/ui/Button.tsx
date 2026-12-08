import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "light" | "outline-light" | "outline" | "whatsapp";

const base =
  "group inline-flex items-center justify-center gap-3 px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ease-soft [html[lang=ar]_&]:text-sm [html[lang=ar]_&]:tracking-normal [html[lang=ar]_&]:normal-case disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-terracotta text-cream hover:bg-terracotta-deep",
  light: "bg-cream text-charcoal hover:bg-sand",
  "outline-light": "border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-charcoal",
  outline: "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-cream",
  whatsapp: "bg-atlas text-cream hover:bg-atlas-deep",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function LinkButton({ variant = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
    </Link>
  );
}

type ExternalButtonProps = ComponentProps<"a"> & { variant?: Variant };

export function ExternalButton({ variant = "primary", className, children, ...props }: ExternalButtonProps) {
  return (
    <a className={buttonClass(variant, className)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
