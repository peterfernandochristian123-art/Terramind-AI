import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SDG_GOALS } from "@/lib/design-tokens";

export const metadata: Metadata = {
  title: "SDG Impact",
  description:
    "How TerraMind AI aligns community environmental intelligence with SDG 6, SDG 13, and SDG 15.",
};

export default function SdgImpactPage() {
  return (
    <PageShell className="space-y-12">
      <SectionHeader
        eyebrow="Sustainability Framework"
        title="Aligned with SDG 6, SDG 13, and SDG 15"
        description="TerraMind AI translates complex ecological challenges into structured community intelligence across water, climate, and terrestrial ecosystems."
        action={
          <Button href="/analyze" variant="primary" size="sm">
            Analyze an Issue
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {SDG_GOALS.map((goal) => (
          <GlassCard
            key={goal.code}
            variant={goal.accent === "cyan" ? "cyan" : "emerald"}
            padding="lg"
            className="flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <SdgBadge code={goal.code} label={goal.subtitle} size="md" />
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#ecf5f1]">
                {goal.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#9bb3a8]">
                {goal.description}
              </p>
            </div>

            <div className="space-y-3 border-t border-white/8 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#647d72]">
                Key Community Signals
              </p>
              <ul className="space-y-2.5">
                {goal.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2 text-sm text-[#ecf5f1]/90"
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        goal.accent === "cyan"
                          ? "text-cyan-400"
                          : "text-emerald-400"
                      }`}
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        ))}
      </div>
    </PageShell>
  );
}
