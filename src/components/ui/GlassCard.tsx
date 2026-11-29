import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type GlassCardVariant = "default" | "elevated" | "interactive" | "emerald" | "cyan";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: GlassCardVariant;
  padding?: "none" | "sm" | "md" | "lg";
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  default: "glass-panel",
  elevated:
    "glass-panel border-emerald-400/25 shadow-[0_16px_48px_-18px_rgba(16,185,129,0.2)]",
  interactive: "glass-panel glass-card-interactive",
  emerald:
    "glass-panel border-emerald-400/25 bg-gradient-to-br from-emerald-950/40 via-[#0b1410]/85 to-[#080d0b]/95",
  cyan: "glass-panel border-cyan-400/25 bg-gradient-to-br from-cyan-950/35 via-[#0a1413]/85 to-[#080d0b]/95",
};

const PADDING_CLASSES = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function GlassCard({
  children,
  variant = "default",
  padding = "md",
  className,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { GlassCard as Card };
