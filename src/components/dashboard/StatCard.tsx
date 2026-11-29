import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  sublabel: string;
  icon: LucideIcon;
  accent?: "emerald" | "cyan" | "teal" | "purple";
  sparkline?: number[];
}

const ACCENT_STYLES = {
  emerald: {
    icon: "border-emerald-400/25 bg-emerald-500/12 text-emerald-300",
    delta: "text-emerald-300",
    stroke: "#10b981",
    fill: "rgba(16, 185, 129, 0.22)",
  },
  cyan: {
    icon: "border-cyan-400/25 bg-cyan-500/12 text-cyan-300",
    delta: "text-cyan-300",
    stroke: "#22d3ee",
    fill: "rgba(34, 211, 238, 0.22)",
  },
  teal: {
    icon: "border-teal-400/25 bg-teal-500/12 text-teal-300",
    delta: "text-teal-300",
    stroke: "#2dd4bf",
    fill: "rgba(45, 212, 191, 0.2)",
  },
  purple: {
    icon: "border-purple-400/30 bg-purple-500/15 text-purple-300",
    delta: "text-purple-300",
    stroke: "#a855f7",
    fill: "rgba(168, 85, 247, 0.24)",
  },
};

function buildSparklinePaths(values: number[]) {
  const width = 180;
  const height = 38;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = (i / Math.max(values.length - 1, 1)) * width;
    const y = height - 4 - ((v - min) / range) * (height - 10);
    return { x, y };
  });

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;

  return { line, area };
}

export function StatCard({
  label,
  value,
  delta,
  sublabel,
  icon: Icon,
  accent = "emerald",
  sparkline = [18, 24, 21, 30, 27, 36, 42],
}: StatCardProps) {
  const styles = ACCENT_STYLES[accent];
  const { line, area } = buildSparklinePaths(sparkline);

  return (
    <GlassCard
      variant="interactive"
      padding="none"
      className="relative overflow-hidden p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#c4dad0]">{label}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#f4fbf8] sm:text-3xl">
              {value}
            </span>
            <span className={cn("font-mono text-xs font-bold", styles.delta)}>
              {delta}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-[#8faea0]">{sublabel}</p>
        </div>

        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
            styles.icon
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>

      {/* Mini Glowing Sparkline */}
      <div className="mt-3 h-9 w-full">
        <svg
          viewBox="0 0 180 38"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path d={area} fill={styles.fill} />
          <path
            d={line}
            fill="none"
            stroke={styles.stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </GlassCard>
  );
}
