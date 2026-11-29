"use client";

import { Globe2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";

export default function DashboardInsightsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
            {t.dashboard.insightsPage.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#c2cbd8]">
            {t.dashboard.insightsPage.subtitle}
          </p>
        </div>
        <Badge variant="emerald" dot>
          {t.dashboard.insightsPage.badge}
        </Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {t.sdgs.goals.map((goal) => (
          <GlassCard
            key={goal.code}
            variant={goal.accent === "cyan" ? "cyan" : "emerald"}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <SdgBadge code={goal.code} label={goal.subtitle} />
              <Globe2 className="h-4 w-4 text-[#8896ab]" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f4f7fb]">
              {goal.title}
            </h2>
            <p className="text-xs leading-relaxed text-[#c2cbd8]">
              {goal.description}
            </p>
            <ul className="space-y-1.5 border-t border-white/8 pt-3 text-xs font-medium text-[#f4f7fb]/90">
              {goal.focusAreas.map((area) => (
                <li key={area}>• {area}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
