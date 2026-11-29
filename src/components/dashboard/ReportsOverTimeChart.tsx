import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { DEMO_REPORTS_OVER_TIME } from "@/lib/dashboard-demo-data";

export function ReportsOverTimeChart() {
  const maxTotal = Math.max(
    ...DEMO_REPORTS_OVER_TIME.map((d) => d.water + d.waste + d.climate)
  );

  return (
    <GlassCard variant="default" className="flex flex-col justify-between gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#ecf5f1]">
            Environmental Reports Over Time
          </h2>
          <p className="text-xs text-[#9bb3a8]">
            6-week sample distribution across Water, Waste, and Climate
          </p>
        </div>
        <Badge variant="amber">Demo Data</Badge>
      </div>

      {/* Stacked Bar Chart */}
      <div className="space-y-3">
        <div className="grid h-48 grid-cols-6 items-end gap-3 rounded-xl border border-white/6 bg-[#080d0b]/70 px-4 pt-6 pb-3">
          {DEMO_REPORTS_OVER_TIME.map((point) => {
            const total = point.water + point.waste + point.climate;
            const heightPct = Math.round((total / maxTotal) * 100);
            const waterPct = (point.water / total) * 100;
            const wastePct = (point.waste / total) * 100;
            const climatePct = (point.climate / total) * 100;

            return (
              <div
                key={point.period}
                className="flex h-full flex-col items-center justify-end gap-2"
              >
                <span className="font-mono text-[10px] text-[#9bb3a8]">
                  {total}
                </span>
                <div
                  className="flex w-full max-w-[36px] flex-col overflow-hidden rounded-lg border border-white/10"
                  style={{ height: `${Math.max(heightPct, 18)}%` }}
                  title={`${point.period}: Water ${point.water}, Waste ${point.waste}, Climate ${point.climate} (Demo)`}
                >
                  <div
                    className="bg-cyan-400/80"
                    style={{ height: `${climatePct}%` }}
                  />
                  <div
                    className="bg-teal-400/80"
                    style={{ height: `${wastePct}%` }}
                  />
                  <div
                    className="bg-emerald-400/90"
                    style={{ height: `${waterPct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-[#647d72]">
                  {point.period}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#9bb3a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />
            Water
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-teal-400" />
            Waste
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
            Climate
          </span>
        </div>
      </div>
    </GlassCard>
  );
}
