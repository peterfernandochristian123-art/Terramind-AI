import { CloudSun, Droplets, Trees } from "lucide-react";
import type { SdgCode } from "@/lib/design-tokens";
import { cn } from "@/lib/cn";

interface SdgBadgeProps {
  code: SdgCode;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

const SDG_META: Record<
  SdgCode,
  {
    icon: typeof Droplets;
    defaultLabel: string;
    styles: string;
  }
> = {
  "SDG 6": {
    icon: Droplets,
    defaultLabel: "Clean Water & Sanitation",
    styles: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  },
  "SDG 13": {
    icon: CloudSun,
    defaultLabel: "Climate Action",
    styles: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  },
  "SDG 15": {
    icon: Trees,
    defaultLabel: "Life on Land",
    styles: "border-teal-400/30 bg-teal-500/10 text-teal-300",
  },
};

export function SdgBadge({
  code,
  label,
  size = "sm",
  className,
}: SdgBadgeProps) {
  const meta = SDG_META[code];
  const Icon = meta.icon;

  return (
    <span
      title={`${code} · ${label ?? meta.defaultLabel}`}
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full border font-semibold",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        meta.styles,
        className
      )}
    >
      <Icon className={cn("shrink-0", size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4")} />
      <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider opacity-90">
        {code}
      </span>
      {label !== undefined ? (
        <span className="truncate">{label}</span>
      ) : (
        <span className="hidden truncate text-[#ecf5f1]/80 sm:inline">
          · {meta.defaultLabel}
        </span>
      )}
    </span>
  );
}
