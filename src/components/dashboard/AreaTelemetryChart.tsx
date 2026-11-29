import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

interface AreaPoint {
  label: string;
  value: number;
}

interface AreaTelemetryChartProps {
  title: string;
  metricValue: string;
  metricDelta: string;
  peakLabel: string;
  accent?: "cyan" | "emerald";
  data: AreaPoint[];
}

export function AreaTelemetryChart({
  title,
  metricValue,
  metricDelta,
  peakLabel,
  accent = "cyan",
  data,
}: AreaTelemetryChartProps) {
  const width = 360;
  const height = 140;
  const padTop = 18;
  const padBottom = 10;

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const minVal = Math.min(...data.map((d) => d.value), 0);
  const range = maxVal - minVal || 1;

  const coords = data.map((point, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * width;
    const y =
      height -
      padBottom -
      ((point.value - minVal) / range) * (height - padTop - padBottom);
    return { x, y, ...point };
  });

  const linePath = coords
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  const lastPoint = coords[coords.length - 1];
  const strokeColor = accent === "cyan" ? "#22d3ee" : "#10b981";
  const gradientId = accent === "cyan" ? "areaCyan" : "areaEmerald";

  return (
    <GlassCard variant="interactive" className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#c4dad0]">{title}</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4fbf8]">
              {metricValue}
            </span>
            <span
              className={`font-mono text-xs font-bold ${accent === "cyan" ? "text-cyan-300" : "text-emerald-300"
                }`}
            >
              {metricDelta}
            </span>
          </div>
        </div>
        <Badge variant="emerald" dot>Real-Time</Badge>
      </div>

      {/* Smooth Glowing Area Chart */}
      <div className="relative">
        <div className="mb-1 flex justify-end">
          <span className="rounded-lg border border-emerald-400/20 bg-[#07110D]/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#f4fbf8] shadow-lg">
            {peakLabel}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="animate-chart-reveal h-36 w-full overflow-visible"
          aria-label={title}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.38" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal grid lines */}
          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1="0"
              y1={height * ratio}
              x2={width}
              y2={height * ratio}
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="3 3"
            />
          ))}

          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {lastPoint && (
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="4.5"
              fill="#07110D"
              stroke={strokeColor}
              strokeWidth="2.5"
            />
          )}
        </svg>

        {/* X-Axis Labels */}
        <div className="mt-2 flex items-center justify-between font-mono text-[11px] font-medium text-[#8faea0]">
          {data.map((d) => (
            <span key={d.label}>{d.label}</span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
