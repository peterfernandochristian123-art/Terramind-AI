"use client";

import Link from "next/link";
import { Radar } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { FOOTER_LINKS } from "@/lib/design-tokens";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-white/8 bg-[#05080d]/95">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand & Mission */}
          <div className="max-w-sm space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15">
                <Radar className="h-4 w-4 text-emerald-300" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4f7fb]">
                TerraMind <span className="text-emerald-400">AI</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[#c2cbd8]">
              {t.footer.mission}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <SdgBadge code="SDG 6" label="Water" />
              <SdgBadge code="SDG 13" label="Climate" />
              <SdgBadge code="SDG 15" label="Land" />
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-2.5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8896ab]">
                {t.footer.platform}
              </h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-[#c2cbd8] transition-colors hover:text-emerald-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8896ab]">
                {t.footer.statusTitle}
              </h3>
              <div className="space-y-2 text-xs text-[#c2cbd8]">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t.footer.statusBadge}
                </div>
                <p className="text-[#8896ab]">{t.footer.statusNote}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/6 pt-6 text-xs text-[#8896ab] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p className="font-mono text-[11px]">SDG 6 · SDG 13 · SDG 15</p>
        </div>
      </div>
    </footer>
  );
}
