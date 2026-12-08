import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function Breadcrumbs({ items, label }: { items: { label: string; href?: string }[]; label: string }) {
  return (
    <nav aria-label={label} className="text-xs text-cream/70">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="size-3 rtl:-scale-x-100" aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-cream">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-cream">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
