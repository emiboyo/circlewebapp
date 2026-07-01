"use client";

import Link from "next/link";
import { Check, ChevronDown, Menu } from "lucide-react";

export type AppMenuItem = {
  label: string;
  href: string;
  active?: boolean;
};

export function AppMenu({ items }: { items: AppMenuItem[] }) {
  const activeItem = items.find((item) => item.active);

  return (
    <details className="group relative">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm transition hover:border-coral hover:text-coral [&::-webkit-details-marker]:hidden">
        <Menu className="h-4 w-4" />
        <span>{activeItem?.label ?? "Menu"}</span>
        <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
      </summary>
      <div className="absolute right-0 top-12 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-ink/10 bg-white p-2 shadow-soft">
        <div className="px-3 py-2 text-xs font-semibold uppercase text-ink/45">Circle menu</div>
        <nav className="grid max-h-[72vh] gap-1 overflow-y-auto pr-1">
          {items.map((item) => (
            <Link
              className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-semibold transition ${
                item.active ? "bg-cream text-coral" : "text-ink/72 hover:bg-cream hover:text-coral"
              }`}
              href={item.href}
              key={item.href}
            >
              <span>{item.label}</span>
              {item.active ? <Check className="h-4 w-4" /> : null}
            </Link>
          ))}
        </nav>
      </div>
    </details>
  );
}
