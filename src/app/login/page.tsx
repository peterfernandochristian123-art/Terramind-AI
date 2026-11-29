"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { nameToInternalEmail } from "@/lib/supabase/username-auth";
import { useLanguage } from "@/components/providers/LanguageProvider";

const AUTH_COPY = {
  en: {
    back: "← Terramind AI",
    loginTitle: "Sign in to Your Account",
    registerTitle: "Create a New Account",
    subtitle:
      "Simply enter your name and password to sync your Eco Reports, AI history, and settings.",
    nameLabel: "Name",
    namePlaceholder: "e.g. Alex Rivera",
    passwordLabel: "Password",
    passwordPlaceholder: "Minimum 6 characters",
    loginBtn: "Sign In",
    registerBtn: "Sign Up",
    processing: "Processing...",
    noAccount: "Don't have an account?",
    registerLink: "Sign up now",
    hasAccount: "Already have an account?",
    loginLink: "Sign in",
    invalidCredentials: "Invalid name or password.",
    shortName: "Name must contain at least 2 letters or numbers.",
    authFailed: "Authentication failed.",
    accountCreated:
      "Account created! Please sign in with your name and password.",
  },
  id: {
    back: "← Terramind AI",
    loginTitle: "Masuk ke Akun Anda",
    registerTitle: "Daftar Akun Baru",
    subtitle:
      "Cukup masukkan nama dan password untuk menyinkronkan Eco Reports, riwayat AI, dan pengaturan.",
    nameLabel: "Nama",
    namePlaceholder: "Contoh: Budi Santoso",
    passwordLabel: "Password",
    passwordPlaceholder: "Minimal 6 karakter",
    loginBtn: "Masuk",
    registerBtn: "Daftar",
    processing: "Memproses...",
    noAccount: "Belum punya akun?",
    registerLink: "Daftar sekarang",
    hasAccount: "Sudah punya akun?",
    loginLink: "Masuk",
    invalidCredentials: "Nama atau password salah.",
    shortName: "Nama minimal harus terdiri dari 2 huruf atau angka.",
    authFailed: "Autentikasi gagal.",
    accountCreated:
      "Akun berhasil dibuat! Silakan masuk dengan nama dan password Anda.",
  },
} as const;

export default function LoginPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const copy = AUTH_COPY[locale];

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const trimmedName = name.trim();
      let internalEmail: string;
      try {
        internalEmail = nameToInternalEmail(trimmedName);
      } catch {
        throw new Error(copy.shortName);
      }

      const supabase = createClient();

      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: internalEmail,
          password,
        });
        if (signInError) {
          throw new Error(copy.invalidCredentials);
        }
        router.push("/dashboard");
        router.refresh();
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: internalEmail,
          password,
          options: {
            data: {
              full_name: trimmedName,
            },
          },
        });
        if (signUpError) throw signUpError;

        if (data.session) {
          router.push("/dashboard");
          router.refresh();
          return;
        }

        setMessage(copy.accountCreated);
        setMode("login");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.authFailed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#060d0b] text-white px-4">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/20 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
        <div className="mb-6">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
          >
            {copy.back}
          </Link>
          <h1 className="mt-3 text-2xl font-semibold">
            {mode === "login" ? copy.loginTitle : copy.registerTitle}
          </h1>
          <p className="mt-1 text-sm text-white/60">{copy.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">
              {copy.nameLabel}
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">
              {copy.passwordLabel}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={copy.passwordPlaceholder}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}
          {message && (
            <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-black hover:bg-emerald-400 transition disabled:opacity-50"
          >
            {loading
              ? copy.processing
              : mode === "login"
                ? copy.loginBtn
                : copy.registerBtn}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-white/60">
          {mode === "login" ? (
            <>
              {copy.noAccount}{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError(null);
                  setMessage(null);
                }}
                className="text-emerald-400 hover:underline"
              >
                {copy.registerLink}
              </button>
            </>
          ) : (
            <>
              {copy.hasAccount}{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                  setMessage(null);
                }}
                className="text-emerald-400 hover:underline"
              >
                {copy.loginLink}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
