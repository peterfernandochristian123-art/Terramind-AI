"use client";

import { useEffect, useState } from "react";
import { Bell, Calendar, ChevronDown, Menu, Search, Star, User } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import {
  getSavedEcoReports,
  subscribeEcoReports,
  type SavedEcoReport,
} from "@/lib/eco-reports-store";

interface DashboardTopBarProps {
  onOpenSidebar: () => void;
}

export function DashboardTopBar({ onOpenSidebar }: DashboardTopBarProps) {
  const { locale, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [reports, setReports] = useState<SavedEcoReport[]>([]);

  useEffect(() => {
    const sync = () => setReports(getSavedEcoReports());
    sync();
    return subscribeEcoReports(sync);
  }, []);

  const recentNotifications = reports.slice(0, 4);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#06090F]/75 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Search with ⌘K */}
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open sidebar"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#ecf5f1] hover:border-emerald-400/30 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative flex w-full max-w-md items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#647d72]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.dashboard.topBar.searchPlaceholder}
              aria-label="Search dashboard"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#0b1913]/85 pl-10 pr-14 text-sm text-[#ecf5f1] placeholder:text-[#647d72] transition-colors focus:border-emerald-400/40 focus:outline-none"
            />
            <kbd className="pointer-events-none absolute right-3 hidden rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#647d72] sm:inline-block">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right: Language Switcher + Quick Icons + Notifications + User Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher />

          <Badge variant="emerald" dot className="hidden xl:inline-flex">
            Live Real-Time
          </Badge>

          <button
            type="button"
            aria-label="Schedule"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.02] text-[#9bb3a8] transition-colors hover:border-emerald-400/25 hover:text-[#ecf5f1] sm:inline-flex"
          >
            <Calendar className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Saved insights"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/[0.02] text-[#9bb3a8] transition-colors hover:border-emerald-400/25 hover:text-[#ecf5f1] sm:inline-flex"
          >
            <Star className="h-4 w-4" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              aria-label="Toggle notifications"
              aria-expanded={notificationsOpen}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#9bb3a8] transition-colors hover:border-emerald-400/30 hover:text-[#ecf5f1]"
            >
              <Bell className="h-4 w-4" />
              {recentNotifications.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 font-mono text-[9px] font-bold text-[#04100b]">
                  {recentNotifications.length}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="glass-panel animate-slide-in-right absolute right-0 mt-2 w-72 rounded-2xl p-3 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/8 pb-2">
                  <span className="text-xs font-semibold text-[#ecf5f1]">
                    {t.dashboard.topBar.notifications}
                  </span>
                  <span className="font-mono text-[10px] text-emerald-300">
                    LIVE
                  </span>
                </div>
                {recentNotifications.length === 0 ? (
                  <p className="py-4 text-center text-xs text-[#8faea0]">
                    {locale === "id"
                      ? "Belum ada notifikasi baru"
                      : "No new notifications"}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {recentNotifications.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
                      >
                        <p className="truncate text-xs text-[#ecf5f1]">{item.title}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#647d72]">
                          {item.sdg} · {item.severity}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
              <User className="h-3.5 w-3.5" />
            </span>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold leading-none text-[#f4fbf8]">
                Alex Rivera
              </p>
              <p className="mt-0.5 font-mono text-[10px] font-semibold leading-none text-[#8faea0]">
                Eco Analyst
              </p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-[#647d72] sm:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
