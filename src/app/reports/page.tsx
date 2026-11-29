import type { Metadata } from "next";
import { FileText, Filter, Plus, Search } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SdgCode } from "@/lib/design-tokens";

export const metadata: Metadata = {
  title: "Reports",
  description:
    "Browse structured community environmental intelligence reports across SDG 6, 13, and 15.",
};

interface ReportTemplatePreview {
  id: string;
  title: string;
  sdg: SdgCode;
  region: string;
  status: string;
  summary: string;
}

const REPORT_PREVIEWS: ReportTemplatePreview[] = [
  {
    id: "TM-001",
    title: "Watershed Turbidity & Runoff Assessment",
    sdg: "SDG 6",
    region: "River Basin Sector",
    status: "Template Preview",
    summary:
      "Structured format for documenting water discoloration, suspected upstream discharge, and community sampling needs.",
  },
  {
    id: "TM-002",
    title: "Urban Heat & Microclimate Stress Brief",
    sdg: "SDG 13",
    region: "High-Density District",
    status: "Template Preview",
    summary:
      "Standardized report layout capturing localized heat exposure, canopy deficit, and cooling mitigation options.",
  },
  {
    id: "TM-003",
    title: "Peri-Urban Land Clearing & Soil Erosion Log",
    sdg: "SDG 15",
    region: "Greenbelt Corridor",
    status: "Template Preview",
    summary:
      "Field-ready structure for recording vegetation loss, slope instability, and habitat fragmentation risks.",
  },
];

export default function ReportsPage() {
  return (
    <PageShell className="space-y-10">
      <SectionHeader
        eyebrow="Reports Hub"
        eyebrowVariant="cyan"
        title="Environmental Intelligence Reports"
        description="Centralized archive for community-generated environmental reports. Database persistence will be connected in an upcoming step."
        action={
          <Button href="/analyze" variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            New Analysis
          </Button>
        }
      />

      {/* Filter & Search Bar Shell */}
      <GlassCard padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/8 bg-[#080d0b]/70 px-3.5 py-2 text-sm text-[#647d72]">
          <Search className="h-4 w-4 text-emerald-400" />
          <span>Search reports by location, keyword, or SDG (UI shell)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#9bb3a8]">
            <Filter className="h-3.5 w-3.5 text-cyan-300" />
            All SDGs
          </span>
          <Badge variant="neutral">Static Preview</Badge>
        </div>
      </GlassCard>

      {/* Report Cards Grid */}
      <div className="grid gap-5 md:grid-cols-3">
        {REPORT_PREVIEWS.map((report) => (
          <GlassCard
            key={report.id}
            variant="interactive"
            className="flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <SdgBadge code={report.sdg} label={report.region} />
                <span className="font-mono text-[11px] text-[#647d72]">
                  {report.id}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#ecf5f1]">
                  {report.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9bb3a8]">
                  {report.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/8 pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <FileText className="h-3.5 w-3.5" />
                {report.status}
              </span>
              <span className="font-mono text-[#647d72]">DB Pending</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </PageShell>
  );
}
