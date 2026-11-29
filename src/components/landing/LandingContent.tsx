"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CloudLightning,
  Droplets,
  FileCheck2,
  FileText,
  Globe2,
  ScanSearch,
  Trash2,
  Trees,
  UploadCloud,
} from "lucide-react";
import { DigitalEarth } from "@/components/landing/DigitalEarth";
import { PageShell } from "@/components/layout/PageShell";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CHALLENGE_ICONS = [Droplets, Trash2, Trees, CloudLightning];
const CHALLENGE_ACCENTS = [
  "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
  "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
  "text-teal-300 border-teal-400/25 bg-teal-500/10",
  "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
];

const FEATURE_META = [
  {
    icon: ScanSearch,
    variant: "emerald" as const,
    iconStyle: "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
  },
  {
    icon: Bot,
    variant: "cyan" as const,
    iconStyle: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
  },
  {
    icon: FileText,
    variant: "emerald" as const,
    iconStyle: "text-teal-300 border-teal-400/25 bg-teal-500/10",
  },
  {
    icon: Globe2,
    variant: "cyan" as const,
    iconStyle: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
  },
];

const HOW_ICONS = [UploadCloud, BrainCircuit, FileCheck2];
const HOW_ACCENTS = [
  "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
  "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
  "text-teal-300 border-teal-400/25 bg-teal-500/10",
];

export function LandingContent() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      {/* Full-Viewport Cinematic Aurora Hero */}
      <section className="relative overflow-hidden border-b border-white/6 bg-gradient-to-b from-[#040d0a] via-[#05110d] to-[#06090F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="animate-pulse-glow absolute -top-24 left-[14%] h-[420px] w-[360px] -rotate-12 bg-gradient-to-b from-emerald-400/24 via-teal-400/12 to-transparent blur-[70px]" />
          <div className="animate-pulse-glow absolute -top-28 left-[40%] h-[440px] w-[420px] rotate-6 bg-gradient-to-b from-teal-300/20 via-cyan-400/10 to-transparent blur-[85px]" />
          <div className="absolute -top-20 right-[12%] h-[380px] w-[300px] -rotate-6 bg-gradient-to-b from-emerald-300/18 via-emerald-500/8 to-transparent blur-[75px]" />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(1px 1px at 18% 24%, rgba(255,255,255,0.65), transparent), radial-gradient(1px 1px at 72% 18%, rgba(167,243,208,0.6), transparent), radial-gradient(1px 1px at 42% 68%, rgba(255,255,255,0.45), transparent), radial-gradient(1px 1px at 86% 74%, rgba(103,232,249,0.55), transparent), radial-gradient(1px 1px at 12% 82%, rgba(255,255,255,0.4), transparent)",
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-[#f4f7fb] sm:text-5xl lg:text-[3.5rem]">
                {t.hero.headlineStart}
                <span className="bg-gradient-to-r from-[#f4f7fb] via-emerald-200 to-teal-300 bg-clip-text text-transparent">
                  {t.hero.headlineHighlight}
                </span>
              </h1>

              <p className="max-w-lg text-sm font-medium leading-relaxed text-[#c2cbd8] sm:text-base">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3 text-sm font-semibold text-[#f4f7fb] backdrop-blur-md transition-all duration-200 hover:border-emerald-300/60 hover:bg-emerald-500/15 hover:shadow-[0_0_28px_-4px_rgba(52,211,153,0.6)] active:scale-[0.98]"
                >
                  {t.hero.explorePlatform}
                </Link>
                <Link
                  href="/#how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c2cbd8] transition-colors hover:text-emerald-300"
                >
                  {t.hero.learnMore}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DigitalEarth />
            </div>
          </div>

          {/* Bottom-Center Explore Scroll Indicator */}
          <div className="mt-8 flex justify-center lg:mt-4">
            <Link
              href="/#about"
              className="group flex flex-col items-center gap-1.5 text-[#8896ab] transition-colors hover:text-emerald-300"
            >
              <span className="flex h-7 w-4.5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-emerald-300/60">
                <span className="h-1.5 w-1 animate-bounce rounded-full bg-emerald-300" />
              </span>
              <span className="text-[11px] font-medium tracking-wide">
                {t.hero.explore}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <PageShell className="space-y-24 sm:space-y-28">
        {/* Environmental Challenges */}
        <section id="about" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow={t.challenges.eyebrow}
            title={t.challenges.title}
            description={t.challenges.description}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.challenges.items.map((challenge, idx) => {
              const Icon = CHALLENGE_ICONS[idx];
              return (
                <GlassCard
                  key={challenge.title}
                  variant="interactive"
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${CHALLENGE_ACCENTS[idx]}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#8896ab]">
                        {challenge.tag}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f4f7fb]">
                        {challenge.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#c2cbd8]">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow={t.features.eyebrow}
            eyebrowVariant="cyan"
            title={t.features.title}
            description={t.features.description}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {t.features.items.map((feature, idx) => {
              const meta = FEATURE_META[idx];
              const Icon = meta.icon;
              return (
                <GlassCard
                  key={feature.title}
                  variant={meta.variant}
                  className="glass-card-interactive flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border ${meta.iconStyle}`}
                      >
                        <Icon className="h-5.5 w-5.5" />
                      </span>
                      <Link
                        href={feature.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 transition-colors hover:text-cyan-300"
                      >
                        {feature.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#f4f7fb]">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#c2cbd8]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* SDG Section */}
        <section id="sdgs" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow={t.sdgs.eyebrow}
            title={t.sdgs.title}
            description={t.sdgs.description}
            action={
              <Button href="/sdg-impact" variant="secondary" size="sm">
                {t.sdgs.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <div className="grid gap-5 md:grid-cols-3">
            {t.sdgs.goals.map((goal) => (
              <GlassCard
                key={goal.code}
                variant={goal.accent === "cyan" ? "cyan" : "emerald"}
                className="flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <SdgBadge code={goal.code} label={goal.subtitle} />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#f4f7fb]">
                    {goal.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#c2cbd8]">
                    {goal.description}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-white/8 pt-4">
                  {goal.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2 text-xs font-medium text-[#f4f7fb]/90"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          goal.accent === "cyan"
                            ? "bg-cyan-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      {area}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow={t.howItWorks.eyebrow}
            eyebrowVariant="cyan"
            title={t.howItWorks.title}
            description={t.howItWorks.description}
          />

          <div className="grid gap-5 md:grid-cols-3">
            {t.howItWorks.steps.map((item, idx) => {
              const Icon = HOW_ICONS[idx];
              return (
                <GlassCard
                  key={item.step}
                  variant="interactive"
                  className="flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${HOW_ACCENTS[idx]}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs tracking-widest text-[#8896ab]">
                        STEP {item.step}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f4f7fb]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#c2cbd8]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-4">
          <GlassCard
            variant="elevated"
            padding="lg"
            className="relative overflow-hidden border-emerald-400/25 bg-gradient-to-br from-emerald-950/55 via-[#0b1512]/90 to-cyan-950/45"
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-3">
                <Badge variant="cyan" dot>
                  {t.cta.badge}
                </Badge>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#f4f7fb] sm:text-3xl">
                  {t.cta.title}
                </h2>
                <p className="text-sm font-medium leading-relaxed text-[#c2cbd8] sm:text-base">
                  {t.cta.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Button href="/dashboard" size="lg" variant="primary">
                  {t.cta.primary}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/dashboard/reports" size="lg" variant="secondary">
                  {t.cta.secondary}
                </Button>
              </div>
            </div>
          </GlassCard>
        </section>
      </PageShell>
    </div>
  );
}
