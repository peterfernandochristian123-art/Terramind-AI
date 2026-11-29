"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, ScanSearch, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import {
  deleteSavedEcoReport,
  getSavedEcoReports,
  subscribeEcoReports,
  type SavedEcoReport,
} from "@/lib/eco-reports-store";

const SEVERITY_BADGE: Record<
  SavedEcoReport["severity"],
  "emerald" | "cyan" | "amber" | "neutral"
> = {
  Low: "emerald",
  Moderate: "cyan",
  High: "amber",
  Critical: "amber",
};

export function RecentReportsList() {
  const { locale, t } = useLanguage();
  const [reports, setReports] = useState<SavedEcoReport[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      setReports(getSavedEcoReports());
      setLoaded(true);
    };
    sync();
    return subscribeEcoReports(sync);
  }, []);

  const formatTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 16);
    }
  };

  return (
    <GlassCard variant="interactive" className="flex h-full flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4fbf8]">
            {t.dashboard.overview.recentReports.title}
          </h2>
          <Badge variant="emerald" dot>
            Real-Time
          </Badge>
        </div>

        <Link
          href="/dashboard/reports"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 transition-colors hover:text-cyan-300"
        >
          {t.dashboard.overview.recentReports.viewAll}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {!loaded ? null : reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/12 bg-[#06090F]/50 px-6 py-10 text-center">
          <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <ScanSearch className="h-5 w-5" />
          </span>
          <p className="text-sm font-semibold text-[#f4fbf8]">
            {locale === "id"
              ? "Belum ada laporan hasil analisa"
              : "No analyzed reports yet"}
          </p>
          <p className="mt-1 max-w-md text-xs text-[#8faea0]">
            {locale === "id"
              ? "Laporan hanya akan muncul secara real-time setelah Anda menjalankan analisa di AI Scanner."
              : "Reports appear here in real time only after you run an analysis in AI Scanner."}
          </p>
          <Button
            href="/dashboard/scanner"
            variant="primary"
            size="sm"
            className="mt-4"
          >
            {locale === "id" ? "Mulai Analisa di AI Scanner" : "Start Analysis in AI Scanner"}
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8faea0]">
                <th className="pb-2.5 pr-3 font-semibold">
                  {t.dashboard.overview.recentReports.colReport}
                </th>
                <th className="hidden pb-2.5 pr-3 font-semibold sm:table-cell">
                  {t.dashboard.overview.recentReports.colLocation}
                </th>
                <th className="pb-2.5 pr-3 font-semibold">
                  {t.dashboard.overview.recentReports.colSdg}
                </th>
                <th className="pb-2.5 pr-3 font-semibold">
                  {locale === "id" ? "TINGKAT" : "SEVERITY"}
                </th>
                <th className="pb-2.5 text-right font-semibold">
                  {locale === "id" ? "AKSI" : "ACTION"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="group transition-colors hover:bg-white/[0.02]"
                  title={report.summary}
                >
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                        <FileText className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="max-w-[180px] truncate font-semibold text-[#f4fbf8] xl:max-w-[240px]">
                          {report.title}
                        </p>
                        <p className="font-mono text-[11px] font-medium text-[#8faea0]">
                          {report.id} · {formatTimestamp(report.createdAt)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden max-w-[160px] truncate py-3 pr-3 font-medium text-[#c4dad0] sm:table-cell">
                    {report.location}
                  </td>
                  <td className="py-3 pr-3">
                    <SdgBadge code={report.sdg} />
                  </td>
                  <td className="py-3 pr-3">
                    <Badge variant={SEVERITY_BADGE[report.severity] ?? "neutral"}>
                      {report.severity}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteSavedEcoReport(report.id)}
                      aria-label={`Delete ${report.id}`}
                      title={locale === "id" ? "Hapus laporan" : "Delete report"}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-[#8faea0] transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </GlassCard>
  );
}
