"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-xs",
        className
      )}
    >
      <Globe className="ml-2 h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
          locale === "en"
            ? "bg-emerald-500/25 text-emerald-200"
            : "text-[#8896ab] hover:text-[#f4f7fb]"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("id")}
        className={cn(
          "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
          locale === "id"
            ? "bg-emerald-500/25 text-emerald-200"
            : "text-[#8896ab] hover:text-[#f4f7fb]"
        )}
      >
        ID
      </button>
    </div>
  );
}
