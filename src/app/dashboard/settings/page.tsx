"use client";

import { Settings, Shield } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function DashboardSettingsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
            {t.dashboard.settingsPage.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#c2cbd8]">
            {t.dashboard.settingsPage.subtitle}
          </p>
        </div>
        <Badge variant="emerald" dot>
          Active
        </Badge>
      </div>

      <GlassCard variant="default" className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/8 pb-3">
          <Settings className="h-4.5 w-4.5 text-emerald-300" />
          <h2 className="text-sm font-bold text-[#f4f7fb]">
            {t.dashboard.settingsPage.general}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/8 bg-[#06090F]/70 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#8896ab]">
              {t.dashboard.settingsPage.displayName}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#f4f7fb]">
              Alex Rivera
            </p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#06090F]/70 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#8896ab]">
              {t.dashboard.settingsPage.primarySdg}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#f4f7fb]">
              SDG 6 · SDG 13 · SDG 15
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-500/[0.06] px-4 py-3 text-xs font-medium text-[#c2cbd8]">
          <Shield className="h-4 w-4 text-emerald-400" />
          <span>{t.dashboard.settingsPage.note}</span>
        </div>
      </GlassCard>
    </div>
  );
}
