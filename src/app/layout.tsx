import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { LocationProvider } from "@/components/providers/LocationProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TerraMind AI | Environmental Intelligence Platform",
    template: "%s | TerraMind AI",
  },
  description:
    "AI-powered environmental intelligence platform helping communities identify environmental problems, understand potential causes, and create actionable environmental reports aligned with SDG 6, 13, and 15.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[#06090F] text-[#f4f7fb]">
        {/* Ambient futuristic aurora backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="terra-grid-bg absolute inset-0 opacity-60" />
          <div className="animate-pulse-glow absolute -top-44 -left-24 h-[460px] w-[620px] rounded-full bg-cyan-500/14 blur-[130px]" />
          <div className="animate-pulse-glow absolute top-1/4 -right-32 h-[420px] w-[480px] rounded-full bg-purple-500/14 blur-[130px]" />
          <div className="absolute -bottom-36 left-1/3 h-[360px] w-[520px] rounded-full bg-emerald-500/10 blur-[130px]" />
        </div>

        <LanguageProvider>
          <LocationProvider>
            <SiteChrome>{children}</SiteChrome>
          </LocationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
