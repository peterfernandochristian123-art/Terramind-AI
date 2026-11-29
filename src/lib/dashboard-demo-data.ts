import type { SdgCode } from "@/lib/design-tokens";

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  delta: string;
  sublabel: string;
  accent: "emerald" | "cyan" | "teal" | "purple";
}

export interface TimeSeriesPoint {
  period: string;
  water: number;
  waste: number;
  climate: number;
}

export interface CategoryBreakdown {
  name: string;
  count: number;
  percentage: number;
  color: string;
  dotClass: string;
}

export interface DemoReport {
  id: string;
  title: string;
  category: "Water" | "Waste" | "Deforestation" | "Climate";
  sdg: SdgCode;
  location: string;
  timestamp: string;
  status: "Reviewed" | "Pending" | "Draft";
}

export const DEMO_STATS: DashboardStat[] = [
  {
    id: "total-reports",
    label: "Total Reports",
    value: "48",
    delta: "+6 this week",
    sublabel: "Sample demo records",
    accent: "emerald",
  },
  {
    id: "water-issues",
    label: "Water Issues",
    value: "18",
    delta: "SDG 6",
    sublabel: "Turbidity & runoff logs",
    accent: "cyan",
  },
  {
    id: "waste-issues",
    label: "Waste Issues",
    value: "14",
    delta: "SDG 6 · 15",
    sublabel: "Dumping & drainage logs",
    accent: "teal",
  },
  {
    id: "observations",
    label: "Environmental Observations",
    value: "126",
    delta: "4 active sectors",
    sublabel: "Community field notes",
    accent: "purple",
  },
];

export const DEMO_REPORTS_OVER_TIME: TimeSeriesPoint[] = [
  { period: "Week 1", water: 4, waste: 3, climate: 2 },
  { period: "Week 2", water: 6, waste: 4, climate: 3 },
  { period: "Week 3", water: 5, waste: 6, climate: 4 },
  { period: "Week 4", water: 8, waste: 5, climate: 5 },
  { period: "Week 5", water: 7, waste: 7, climate: 4 },
  { period: "Week 6", water: 9, waste: 6, climate: 6 },
];

export const DEMO_CATEGORIES: CategoryBreakdown[] = [
  {
    name: "Water Pollution",
    count: 18,
    percentage: 37.5,
    color: "#22d3ee",
    dotClass: "bg-cyan-400",
  },
  {
    name: "Waste Management",
    count: 14,
    percentage: 29.2,
    color: "#10b981",
    dotClass: "bg-emerald-400",
  },
  {
    name: "Deforestation",
    count: 9,
    percentage: 18.8,
    color: "#2dd4bf",
    dotClass: "bg-teal-400",
  },
  {
    name: "Climate Stress",
    count: 7,
    percentage: 14.5,
    color: "#a855f7",
    dotClass: "bg-purple-400",
  },
];

export const DEMO_RECENT_REPORTS: DemoReport[] = [
  {
    id: "DEMO-104",
    title: "Riverbank turbidity spike near eastern canal",
    category: "Water",
    sdg: "SDG 6",
    location: "Demo Sector A",
    timestamp: "Demo · 2h ago",
    status: "Reviewed",
  },
  {
    id: "DEMO-103",
    title: "Uncollected plastic accumulation along storm drain",
    category: "Waste",
    sdg: "SDG 6",
    location: "Demo Sector C",
    timestamp: "Demo · 6h ago",
    status: "Pending",
  },
  {
    id: "DEMO-102",
    title: "Canopy clearing observed along hillside buffer",
    category: "Deforestation",
    sdg: "SDG 15",
    location: "Demo Sector B",
    timestamp: "Demo · 1d ago",
    status: "Reviewed",
  },
  {
    id: "DEMO-101",
    title: "Afternoon heat island reading above baseline",
    category: "Climate",
    sdg: "SDG 13",
    location: "Demo Sector D",
    timestamp: "Demo · 2d ago",
    status: "Draft",
  },
];

export const DEMO_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Demo: New water observation logged",
    time: "10m ago",
  },
  {
    id: "n2",
    title: "Demo: EcoReport template #104 ready",
    time: "1h ago",
  },
  {
    id: "n3",
    title: "Demo: SDG 15 weekly digest compiled",
    time: "Yesterday",
  },
];
