import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "emerald" | "cyan" | "neutral" | "amber";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  emerald:
    "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  cyan: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
  neutral: "border-white/10 bg-white/5 text-[#9bb3a8]",
  amber: "border-amber-400/25 bg-amber-500/10 text-amber-300",
};

const DOT_COLORS: Record<BadgeVariant, string> = {
  emerald: "bg-emerald-400",
  cyan: "bg-cyan-400",
  neutral: "bg-slate-400",
  amber: "bg-amber-400",
};

export function Badge({
  children,
  variant = "emerald",
  dot = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        BADGE_VARIANTS[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", DOT_COLORS[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
