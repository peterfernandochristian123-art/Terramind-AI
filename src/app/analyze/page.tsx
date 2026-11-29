import type { Metadata } from "next";
import {
  BrainCircuit,
  Compass,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Analyze",
  description:
    "Identify environmental issues, organize field observations, and prepare AI root-cause analysis.",
};

export default function AnalyzePage() {
  return (
    <PageShell className="space-y-10">
      <SectionHeader
        eyebrow="Issue Analyzer"
        title="Environmental Problem & Root-Cause Workspace"
        description="Structured interface for capturing local environmental observations and mapping them to SDG 6, 13, and 15. AI inference will be connected in a later step."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Input Workspace Shell */}
        <GlassCard variant="elevated" className="space-y-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/8 pb-4">
            <div className="flex items-center gap-2">
              <Compass className="h-4.5 w-4.5 text-emerald-400" />
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#ecf5f1]">
                Observation Input
              </h2>
            </div>
            <Badge variant="neutral">UI Foundation</Badge>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-[#9bb3a8]">
                Target SDG Domain
              </label>
              <div className="flex flex-wrap gap-2">
                <SdgBadge code="SDG 6" size="md" />
                <SdgBadge code="SDG 13" size="md" />
                <SdgBadge code="SDG 15" size="md" />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="location-input"
                className="block text-xs font-medium uppercase tracking-wider text-[#9bb3a8]"
              >
                Location / Watershed / District
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080d0b]/80 px-3.5 py-2.5 text-sm text-[#9bb3a8]">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                <input
                  id="location-input"
                  type="text"
                  disabled
                  placeholder="e.g., Ciliwung River Sector 4, East Jakarta (AI input coming soon)"
                  className="w-full bg-transparent text-sm text-[#ecf5f1] placeholder:text-[#647d72] focus:outline-none disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="observation-input"
                className="block text-xs font-medium uppercase tracking-wider text-[#9bb3a8]"
              >
                Field Observation Summary
              </label>
              <textarea
                id="observation-input"
                rows={5}
                disabled
                placeholder="Describe visible environmental changes, water discoloration, smoke/emissions, or land degradation..."
                className="w-full rounded-xl border border-white/10 bg-[#080d0b]/80 p-3.5 text-sm text-[#ecf5f1] placeholder:text-[#647d72] focus:outline-none disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <p className="text-xs text-[#647d72]">
              AI analysis &amp; report generation will be enabled in the next
              development stage.
            </p>
            <Button type="button" disabled variant="primary">
              <Sparkles className="h-4 w-4" />
              Analyze Issue (Pending AI)
            </Button>
          </div>
        </GlassCard>

        {/* Output Preview Shell */}
        <GlassCard variant="cyan" className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-4.5 w-4.5 text-cyan-300" />
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#ecf5f1]">
                  Intelligence Output
                </h2>
              </div>
              <Badge variant="cyan" dot>
                Awaiting Engine
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-white/8 bg-[#080d0b]/60 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  01 · Problem Classification
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9bb3a8]">
                  Severity tier, affected ecosystem, and primary SDG alignment
                  will render here.
                </p>
              </div>
              <div className="rounded-xl border border-white/8 bg-[#080d0b]/60 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  02 · Potential Root Causes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9bb3a8]">
                  Ranked hypotheses of upstream drivers and local contributors.
                </p>
              </div>
              <div className="rounded-xl border border-white/8 bg-[#080d0b]/60 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  03 · Recommended Actions
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9bb3a8]">
                  Community verification steps and exportable environmental
                  report draft.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs text-[#9bb3a8]">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-cyan-300" />
              Ready for API integration
            </span>
            <Button href="/reports" variant="ghost" size="sm">
              View Reports →
            </Button>
          </div>
        </GlassCard>
      </div>
    </PageShell>
  );
}
