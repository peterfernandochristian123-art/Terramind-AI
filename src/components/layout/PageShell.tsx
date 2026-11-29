import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 animate-fade-up",
        className
      )}
    >
      {children}
    </div>
  );
}
