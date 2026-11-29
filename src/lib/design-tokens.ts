export type SdgCode = "SDG 6" | "SDG 13" | "SDG 15";

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export interface SdgGoal {
  code: SdgCode;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  accent: "cyan" | "emerald";
  focusAreas: string[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "TerraMind AI landing overview",
  },
  {
    label: "Features",
    href: "/#features",
    description: "AI Scanner, Terra Assistant, EcoReport & Earth Insights",
  },
  {
    label: "About",
    href: "/#about",
    description: "Environmental challenges & how TerraMind AI works",
  },
  {
    label: "SDGs",
    href: "/#sdgs",
    description: "Alignment with SDG 6, 13, and 15",
  },
];

export const FOOTER_LINKS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "Landing overview",
  },
  {
    label: "Analyzer",
    href: "/analyze",
    description: "AI Environmental Scanner workspace",
  },
  {
    label: "EcoReports",
    href: "/reports",
    description: "Environmental intelligence reports",
  },
  {
    label: "SDG Impact",
    href: "/sdg-impact",
    description: "SDG 6, 13 & 15 framework",
  },
];

export const SDG_GOALS: SdgGoal[] = [
  {
    code: "SDG 6",
    number: 6,
    title: "Clean Water and Sanitation",
    subtitle: "Watershed & Quality Monitoring",
    description:
      "Detect river turbidity, industrial runoff, and local sanitation risks early so communities can protect freshwater sources.",
    accent: "cyan",
    focusAreas: [
      "Surface water contamination",
      "Drainage & sanitation stress",
      "Watershed health indicators",
    ],
  },
  {
    code: "SDG 13",
    number: 13,
    title: "Climate Action",
    subtitle: "Resilience & Emissions Signals",
    description:
      "Track urban heat islands, extreme weather impacts, and localized emission patterns to guide climate adaptation.",
    accent: "emerald",
    focusAreas: [
      "Urban heat & air quality",
      "Flood & drought vulnerability",
      "Community resilience planning",
    ],
  },
  {
    code: "SDG 15",
    number: 15,
    title: "Life on Land",
    subtitle: "Ecosystem & Canopy Protection",
    description:
      "Surface deforestation signals, soil degradation, and habitat fragmentation to support rapid local conservation.",
    accent: "emerald",
    focusAreas: [
      "Illegal clearing & land-use change",
      "Soil erosion & waste dumping",
      "Biodiversity corridor alerts",
    ],
  },
];
