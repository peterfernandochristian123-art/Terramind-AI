"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  FilePlus2,
  FileText,
  Globe2,
  LayoutDashboard,
  Radar,
  ScanSearch,
  Settings,
  Sprout,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/cn";

interface DashboardSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({
  mobileOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const sidebarItems = [
    { label: t.dashboard.sidebar.overview, href: "/dashboard", icon: LayoutDashboard },
    { label: t.dashboard.sidebar.scanner, href: "/dashboard/scanner", icon: ScanSearch },
    { label: t.dashboard.sidebar.assistant, href: "/dashboard/assistant", icon: Bot },
    { label: t.dashboard.sidebar.reports, href: "/dashboard/reports", icon: FileText },
    { label: t.dashboard.sidebar.insights, href: "/dashboard/insights", icon: Globe2 },
    { label: t.dashboard.sidebar.settings, href: "/dashboard/settings", icon: Settings },
  ];

  const quickAccessItems = [
    { label: t.dashboard.sidebar.scanEnv, href: "/dashboard/scanner", icon: ScanSearch },
    { label: t.dashboard.sidebar.askTerra, href: "/dashboard/assistant", icon: Bot },
    { label: t.dashboard.sidebar.createReport, href: "/dashboard/reports", icon: FilePlus2 },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            onClick={onClose}
            className="group flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-cyan-500/15 shadow-[0_0_20px_-6px_rgba(16,185,129,0.7)]">
              <Radar className="h-4.5 w-4.5 text-emerald-300" />
            </span>
            <div>
              <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#f4fbf8]">
                TerraMind <span className="text-emerald-400">AI</span>
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8faea0]">
                {t.dashboard.sidebar.hub}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#9bb3a8] hover:text-[#ecf5f1] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Dashboard navigation" className="space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ease-out",
                  isActive
                    ? "border border-emerald-400/35 bg-gradient-to-r from-emerald-500/20 to-cyan-500/12 text-emerald-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                    : "border border-transparent text-[#c4dad0] hover:translate-x-1 hover:bg-white/[0.05] hover:text-[#f4fbf8]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4.5 w-4.5 shrink-0",
                    isActive ? "text-emerald-300" : "text-[#8faea0]"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Quick Access */}
        <div className="space-y-1.5 border-t border-white/8 pt-4">
          <p className="px-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#8faea0]">
            {t.dashboard.sidebar.quickAccess}
          </p>
          {quickAccessItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#c4dad0] transition-colors hover:bg-white/[0.05] hover:text-cyan-300"
              >
                <Icon className="h-3.5 w-3.5 text-[#8faea0]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Mission Card + Back to Landing */}
      <div className="space-y-3 pt-4">
        <div className="rounded-2xl border border-purple-400/25 bg-gradient-to-br from-purple-950/55 via-[#0d1220]/90 to-cyan-950/35 p-4 text-center">
          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
            <Sprout className="h-4.5 w-4.5" />
          </span>
          <p className="mt-2.5 text-xs font-semibold text-[#f4f7fb]">
            {t.dashboard.sidebar.missionTitle}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#c2cbd8]">
            {t.dashboard.sidebar.missionBody}
          </p>
        </div>

        <Link
          href="/"
          onClick={onClose}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2 text-xs font-medium text-[#9bb3a8] transition-colors hover:border-emerald-400/25 hover:text-[#ecf5f1]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.dashboard.sidebar.backHome}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#070b14]/90 backdrop-blur-xl lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 border-r border-emerald-400/15 bg-[#07110D] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
