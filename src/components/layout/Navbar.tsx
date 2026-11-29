"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Radar, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { AuthStatusButton } from "@/components/auth/AuthStatusButton";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.features, href: "/#features" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.sdgs, href: "/#sdgs" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-[#040a08]/65 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300 transition-transform duration-200 group-hover:scale-105">
            <Radar className="h-4 w-4" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#f4f7fb]">
            TerraMind <span className="text-emerald-300">AI</span>
          </span>
        </Link>

        {/* Centered Minimal Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-[#f4f7fb]"
                    : "text-[#c2cbd8]/80 hover:text-[#f4f7fb]"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action + Language Switcher */}
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <AuthStatusButton variant="navbar" />

          <Link
            href="/dashboard"
            className="hidden rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-semibold text-[#f4f7fb] transition-all duration-200 hover:border-emerald-400/45 hover:bg-emerald-500/15 hover:shadow-[0_0_20px_-4px_rgba(52,211,153,0.6)] sm:inline-flex"
          >
            {t.nav.getStarted}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#f4f7fb] transition-colors hover:border-emerald-400/30 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#040a08]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1.5"
          >
            {navLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "border border-emerald-400/25 bg-emerald-500/12 text-emerald-300"
                      : "text-[#c2cbd8] hover:bg-white/5 hover:text-[#f4f7fb]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/8 pt-3">
            <LanguageSwitcher />
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 py-2 text-sm font-semibold text-[#f4f7fb]"
            >
              {t.nav.getStarted}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
