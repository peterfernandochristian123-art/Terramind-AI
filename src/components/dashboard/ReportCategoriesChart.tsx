"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  getSavedEcoReports,
  subscribeEcoReports,
  type SavedEcoReport,
} from "@/lib/eco-reports-store";

export function ReportCategoriesChart() {
  const { locale, t } = useLanguage();
  const [reports, setReports] = useState<SavedEcoReport[]>([]);

  useEffect(() => {
    const sync = () => setReports(getSavedEcoReports());
    sync();
    return subscribeEcoReports(sync);
  }, []);

  const totalCount = reports.length;
  const sdg6Count = reports.filter((r) => r.sdg === "SDG 6").length;
  const sdg13Count = reports.filter((r) => r.sdg === "SDG 13").length;
  const sdg15Count = reports.filter((r) => r.sdg === "SDG 15").length;

  const pct = (count: number) =>
    totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;

  const categories = [
    {
      name: locale === "id" ? "SDG 6 · Air Bersih" : "SDG 6 · Clean Water",
      count: sdg6Count,
      percentage: pct(sdg6Count),
      color: "#22d3ee",
      dotClass: "bg-cyan-400",
    },
    {
      name: locale === "id" ? "SDG 13 · Aksi Iklim" : "SDG 13 · Climate Action",
      count: sdg13Count,
      percentage: pct(sdg13Count),
      color: "#34d399",
      dotClass: "bg-emerald-400",
    },
    {
      name: locale === "id" ? "SDG 15 · Ekosistem Darat" : "SDG 15 · Life on Land",
      count: sdg15Count,
      percentage: pct(sdg15Count),
      color: "#a78bfa",
      dotClass: "bg-purple-400",
    },
  ];

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const segments = categories.map((category, index) => {
    const offsetPercent = categories
      .slice(0, index)
      .reduce((sum, item) => sum + item.percentage, 0);
    const strokeLength = (category.percentage / 100) * circumference;
    return {
      ...category,
      strokeDasharray: `${strokeLength} ${circumference}`,
      strokeDashoffset: -(offsetPercent / 100) * circumference,
    };
  });

  return (
    <GlassCard variant="interactive" className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4fbf8]">
            {t.dashboard.overview.categories.title}
          </h2>
          <p className="text-xs font-medium text-[#c4dad0]">
            {locale === "id"
              ? "Distribusi laporan hasil scan AI Anda"
              : "Distribution of your AI-scanned reports"}
          </p>
        </div>
        <Badge variant="emerald" dot>
          Real-Time
        </Badge>
      </div>

      <div className="flex flex-col items-center gap-4 xl:flex-row">
        <div className="animate-chart-reveal relative flex h-32 w-32 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="h-full w-full"
            aria-label={t.dashboard.overview.categories.title}
          >
            <g transform="rotate(-90 70 70)">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="16"
              />
              {totalCount > 0 &&
                segments.map((category) => (
                  <circle
                    key={category.name}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke={category.color}
                    strokeWidth="16"
                    strokeDasharray={category.strokeDasharray}
                    strokeDashoffset={category.strokeDashoffset}
                    strokeLinecap="butt"
                  />
                ))}
            </g>
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold leading-none text-[#f4fbf8]">
              {totalCount}
            </p>
            <p className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#8faea0]">
              Total
            </p>
          </div>
        </div>

        <ul className="w-full min-w-0 space-y-2">
          {categories.map((category) => (
            <li
              key={category.name}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <span className="flex min-w-0 items-center gap-2 truncate font-semibold text-[#f4fbf8]">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${category.dotClass}`} />
                <span className="truncate">{category.name}</span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-semibold text-[#c4dad0]">
                {category.count} ({category.percentage}%)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </GlassCard>
  );
}
