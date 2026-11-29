"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogIn, LogOut, User } from "lucide-react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { getUserDisplayName } from "@/lib/supabase/username-auth";
import { syncEcoReportsFromServer } from "@/lib/eco-reports-store";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface AuthStatusButtonProps {
  variant?: "navbar" | "dashboard";
}

/** Displays the current Supabase user with Login/Logout actions. */
export function AuthStatusButton({
  variant = "dashboard",
}: AuthStatusButtonProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setReady(true);
      if (data.user) {
        void syncEcoReportsFromServer();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setReady(true);
      if (nextUser) {
        void syncEcoReportsFromServer();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setMenuOpen(false);
    router.refresh();
  }

  if (!ready) {
    return (
      <div className="h-9 w-20 animate-pulse rounded-xl border border-white/10 bg-white/[0.03]" />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className={
          variant === "navbar"
            ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            : "inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
        }
      >
        <LogIn className="h-3.5 w-3.5" />
        <span>{locale === "id" ? "Masuk" : "Login"}</span>
      </Link>
    );
  }

  const displayName = getUserDisplayName(user);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 transition-colors hover:border-emerald-400/30"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
          <User className="h-3.5 w-3.5" />
        </span>
        <div className="hidden text-left sm:block">
          <p className="max-w-[120px] truncate text-xs font-bold leading-none text-[#f4fbf8]">
            {displayName}
          </p>
          <p className="mt-0.5 font-mono text-[10px] font-semibold leading-none text-emerald-300">
            {locale === "id" ? "Tersinkron" : "Synced"}
          </p>
        </div>
        <ChevronDown className="hidden h-3.5 w-3.5 text-[#647d72] sm:block" />
      </button>

      {menuOpen && (
        <div className="glass-panel absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-white/10 bg-[#08130f]/95 p-2 shadow-2xl backdrop-blur-xl">
          <div className="border-b border-white/10 px-2.5 py-2">
            <p className="truncate text-xs font-medium text-[#ecf5f1]">
              {displayName}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-emerald-400">
              Supabase Auth
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-1.5 flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-red-300 transition-colors hover:bg-red-500/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{locale === "id" ? "Keluar" : "Logout"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
