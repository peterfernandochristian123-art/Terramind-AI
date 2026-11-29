import type { SdgCode } from "@/lib/design-tokens";

export interface SavedEcoReport {
  id: string;
  title: string;
  location: string;
  sdg: SdgCode;
  severity: "Low" | "Moderate" | "High" | "Critical";
  summary: string;
  potentialCauses: string[];
  recommendedActions: string[];
  liveContext?: string | null;
  status: "Reviewed" | "Pending" | "Draft";
  createdAt: string;
}

const STORAGE_KEY = "terramind-eco-reports";
const UPDATE_EVENT = "terramind-reports-updated";

export function getSavedEcoReports(): SavedEcoReport[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedEcoReport[]) : [];
  } catch {
    return [];
  }
}

export function addSavedEcoReport(
  input: Omit<SavedEcoReport, "id" | "createdAt" | "status">
): SavedEcoReport {
  const existing = getSavedEcoReports();
  const nextNumber = existing.length + 1;
  const report: SavedEcoReport = {
    ...input,
    id: `ECO-${String(nextNumber).padStart(3, "0")}`,
    status: "Reviewed",
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const updated = [report, ...existing];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(UPDATE_EVENT));

    // Persist to Supabase backend when user is authenticated
    void fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.report?.id) {
          const current = getSavedEcoReports();
          const replaced = current.map((item) =>
            item.id === report.id ? (data.report as SavedEcoReport) : item
          );
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(replaced));
          window.dispatchEvent(new Event(UPDATE_EVENT));
        }
      })
      .catch(() => {});
  }

  return report;
}

export function deleteSavedEcoReport(id: string): void {
  if (typeof window === "undefined") return;
  const updated = getSavedEcoReports().filter((r) => r.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(UPDATE_EVENT));

  void fetch(`/api/reports/${encodeURIComponent(id)}`, {
    method: "DELETE",
  }).catch(() => {});
}

export async function syncEcoReportsFromServer(): Promise<SavedEcoReport[]> {
  if (typeof window === "undefined") return [];
  try {
    const res = await fetch("/api/reports");
    if (!res.ok) return getSavedEcoReports();
    const data = await res.json();
    if (data?.authenticated && Array.isArray(data.reports)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.reports));
      window.dispatchEvent(new Event(UPDATE_EVENT));
      return data.reports as SavedEcoReport[];
    }
  } catch {
    // Fallback to localStorage when offline
  }
  return getSavedEcoReports();
}

export function subscribeEcoReports(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
