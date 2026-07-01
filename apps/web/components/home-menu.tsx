"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const menuItems = [
  ["About", "/about"],
  ["How it works", "/how-it-works"],
  ["Safety", "/safety"],
  ["Pricing", "/pricing"],
  ["Daily tips", "/app/tips"],
  ["Guided matchmaking", "/app/guided-matchmaking"],
  ["Purpose Path", "/app/purpose-path"]
] as const;

export function HomeMenu() {
  return (
    <details className="relative">
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:border-coral [&::-webkit-details-marker]:hidden">
        <Menu className="h-4 w-4" />
        Menu
        <ChevronDown className="h-4 w-4" />
      </summary>
      <div className="absolute right-0 top-12 z-30 w-72 rounded-lg border border-ink/10 bg-white p-2 shadow-soft">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm font-semibold text-ink/55">Explore Circle</span>
          <X className="h-4 w-4 text-ink/40" />
        </div>
        <nav className="grid gap-1">
          {menuItems.map(([label, href]) => (
            <Link className="rounded-md px-3 py-2 text-sm font-semibold text-ink/72 transition hover:bg-cream hover:text-coral" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </details>
  );
}
