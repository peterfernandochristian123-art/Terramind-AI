import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface EcoReportRow {
  id: string;
  title: string;
  location: string;
  sdg: string;
  severity: "Low" | "Moderate" | "High" | "Critical";
  summary: string;
  potential_causes: string[];
  recommended_actions: string[];
  live_context: string | null;
  status: "Reviewed" | "Pending" | "Draft";
  created_at: string;
}

function mapReportRow(row: EcoReportRow) {
  return {
    id: row.id,
    title: row.title,
    location: row.location,
    sdg: row.sdg,
    severity: row.severity,
    summary: row.summary,
    potentialCauses: row.potential_causes ?? [],
    recommendedActions: row.recommended_actions ?? [],
    liveContext: row.live_context,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ reports: [], authenticated: false });
  }

  const { data, error } = await supabase
    .from("eco_reports")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    reports: (data ?? []).map((row) => mapReportRow(row as EcoReportRow)),
    authenticated: true,
  });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: {
    title?: string;
    location?: string;
    sdg?: string;
    severity?: "Low" | "Moderate" | "High" | "Critical";
    summary?: string;
    potentialCauses?: string[];
    recommendedActions?: string[];
    liveContext?: string | null;
    status?: "Reviewed" | "Pending" | "Draft";
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body.title?.trim() || !body.location?.trim() || !body.summary?.trim()) {
    return NextResponse.json(
      { error: "title, location, and summary are required." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("eco_reports")
    .insert({
      user_id: user.id,
      title: body.title.trim(),
      location: body.location.trim(),
      sdg: body.sdg ?? "SDG 6",
      severity: body.severity ?? "Moderate",
      summary: body.summary.trim(),
      potential_causes: body.potentialCauses ?? [],
      recommended_actions: body.recommendedActions ?? [],
      live_context: body.liveContext ?? null,
      status: body.status ?? "Reviewed",
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { report: mapReportRow(data as EcoReportRow) },
    { status: 201 }
  );
}
