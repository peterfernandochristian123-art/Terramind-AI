"use client";

import { FileText, Plus } from "lucide-react";
import { RecentReportsList } from "@/components/dashboard/RecentReportsList";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export default function DashboardReportsPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
              {t.dashboard.reportsPage.title}
            </h1>
            <Badge variant="emerald" dot>
              Real-Time
            </Badge>
          </div>
          <p className="mt-1 text-sm font-medium text-[#c2cbd8]">
            {t.dashboard.reportsPage.subtitle}
          </p>
        </div>

        <Button href="/dashboard/scanner" variant="primary" size="sm">
          <Plus className="h-4 w-4" />
          {t.dashboard.reportsPage.newScan}
        </Button>
      </div>

      <GlassCard variant="emerald" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-emerald-300" />
          <p className="text-xs font-medium text-[#c2cbd8]">
            {locale === "id"
              ? "Laporan tersimpan otomatis secara real-time setiap kali Anda menyelesaikan analisa di AI Scanner."
              : "Reports are saved automatically in real time whenever you complete an analysis in AI Scanner."}
          </p>
        </div>
      </GlassCard>

      <RecentReportsList />
    </div>
  );
}
