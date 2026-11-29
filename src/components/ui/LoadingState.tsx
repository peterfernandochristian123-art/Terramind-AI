import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface LoadingStateProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

export function LoadingState({
  label = "Initializing TerraMind AI...",
  fullScreen = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-center",
        fullScreen ? "min-h-[60vh]" : "py-12",
        className
      )}
    >
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]">
        <Loader2 className="h-5 w-5 animate-spin text-emerald-300" />
      </div>
      <p className="font-mono text-xs tracking-wider text-[#9bb3a8]">
        {label}
      </p>
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "glass-panel animate-pulse rounded-2xl p-6 space-y-3",
        className
      )}
    >
      <div className="h-4 w-24 rounded-md bg-white/8" />
      <div className="h-7 w-1/2 rounded-md bg-white/10" />
      <div className="h-3 w-3/4 rounded-md bg-white/5" />
    </div>
  );
}
