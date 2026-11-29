"use client";

import Link from "next/link";
import { ArrowUpRight, Bot, FilePlus2, ScanSearch } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GlassCard } from "@/components/ui/GlassCard";

const ACTION_ICONS = [ScanSearch, Bot, FilePlus2];
const ACTION_STYLES = [
  "border-emerald-400/25 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/50 hover:bg-emerald-500/15",
  "border-cyan-400/25 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/15",
  "border-teal-400/25 bg-teal-500/10 text-teal-300 hover:border-teal-400/50 hover:bg-teal-500/15",
];

export function QuickActionsCard() {
  const { t } = useLanguage();

  return (
    <GlassCard variant="elevated" className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4fbf8]">
            {t.dashboard.overview.quickActions.title}
          </h2>
          <p className="text-xs font-medium text-[#c4dad0]">
            {t.dashboard.overview.quickActions.subtitle}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {t.dashboard.overview.quickActions.items.map((action, idx) => {
          const Icon = ACTION_ICONS[idx];
          return (
            <Link
              key={action.title}
              href={action.href}
              className={`group flex items-start justify-between gap-3 rounded-xl border p-4 transition-all duration-200 ${ACTION_STYLES[idx]}`}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#f4fbf8]">
                    {action.title}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#c4dad0]">
                    {action.description}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          );
        })}
      </div>
    </GlassCard>
  );
}
