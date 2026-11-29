"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  getSavedEcoReports,
  subscribeEcoReports,
  type SavedEcoReport,
} from "@/lib/eco-reports-store";

const ALERT_ICONS = [AlertTriangle, CheckCircle2, Sparkles];
const ALERT_STYLES = [
  "border-amber-400/25 bg-amber-500/10 text-amber-300",
  "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
];

export function RecentAlertsCard() {
  const { locale, t } = useLanguage();
  const [reports, setReports] = useState<SavedEcoReport[]>([]);

  useEffect(() => {
    const sync = () => setReports(getSavedEcoReports());
    sync();
    return subscribeEcoReports(sync);
  }, []);

  const formatTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const recent = reports.slice(0, 3);

  return (
    <GlassCard variant="interactive" className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4fbf8]">
            {t.dashboard.overview.recentNotifications.title}
          </h2>
          <Badge variant="emerald" dot>
            Real-Time
          </Badge>
        </div>
        <Link
          href="/dashboard/reports"
          className="text-xs font-semibold text-emerald-300 transition-colors hover:text-cyan-300"
        >
          {t.dashboard.overview.recentNotifications.viewAll}
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#07110D]/50 p-6 text-center text-xs text-[#8faea0]">
          {locale === "id"
            ? "Belum ada notifikasi aktivitas. Jalankan Scan AI untuk mulai memantau."
            : "No activity alerts yet. Run an AI Scan to start monitoring."}
        </div>
      ) : (
        <ul className="space-y-2.5">
          {recent.map((item, idx) => {
            const Icon = ALERT_ICONS[idx % ALERT_ICONS.length];
            const iconStyle = ALERT_STYLES[idx % ALERT_STYLES.length];
            return (
              <li
                key={item.id}
                style={{ animationDelay: `${idx * 90}ms` }}
                className="animate-slide-in-right flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-[#07110D]/60 p-3 transition-colors hover:border-emerald-400/25"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#f4fbf8]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#8faea0]">
                      {item.sdg} · {item.severity} · {item.location}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-medium text-[#8faea0]">
                  {formatTime(item.createdAt)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </GlassCard>
  );
}
