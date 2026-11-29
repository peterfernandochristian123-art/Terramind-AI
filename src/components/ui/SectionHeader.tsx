import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "./Badge";

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowVariant?: "emerald" | "cyan";
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowVariant = "emerald",
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2.5", align === "left" && "max-w-2xl")}>
        {eyebrow && (
          <Badge variant={eyebrowVariant} dot>
            {eyebrow}
          </Badge>
        )}
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#f4fbf8] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm font-medium leading-relaxed text-[#c4dad0] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
