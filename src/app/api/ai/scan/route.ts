import { NextRequest, NextResponse } from "next/server";
import { CITY_PRESETS } from "@/lib/environment-api";
import { createClient } from "@/lib/supabase/server";

interface ScanRequestBody {
  location?: string;
  sdg?: string;
  observation?: string;
  cityId?: string;
  locale?: "en" | "id";
  lat?: number;
  lon?: number;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in .env.local." },
      { status: 500 }
    );
  }

  let body: ScanRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const observation = body.observation?.trim();
  if (!observation) {
    return NextResponse.json(
      { error: "Please enter an environmental observation." },
      { status: 400 }
    );
  }

  const location = body.location?.trim() || "Unspecified local area";
  const sdg = body.sdg || "SDG 6";
  const city = CITY_PRESETS.find((c) => c.id === body.cityId) ?? CITY_PRESETS[0];
  const hasCustomCoords =
    typeof body.lat === "number" &&
    Number.isFinite(body.lat) &&
    typeof body.lon === "number" &&
    Number.isFinite(body.lon);
  const targetLat = hasCustomCoords ? body.lat! : city.lat;
  const targetLon = hasCustomCoords ? body.lon! : city.lon;
  const targetLabel = hasCustomCoords
    ? `Pinned Coordinates (${targetLat.toFixed(4)}, ${targetLon.toFixed(4)})`
    : `Reference City (${city.name})`;

  // Fetch live Open-Meteo context for grounding
  let liveContext = "Live weather/AQI unavailable.";
  try {
    const [wRes, aRes] = await Promise.all([
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${targetLat}&longitude=${targetLon}&current=temperature_2m,relative_humidity_2m,precipitation`
      ),
      fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${targetLat}&longitude=${targetLon}&current=pm2_5,us_aqi`
      ),
    ]);
    const wJson = wRes.ok ? await wRes.json() : null;
    const aJson = aRes.ok ? await aRes.json() : null;
    if (wJson?.current || aJson?.current) {
      liveContext = `${targetLabel}: Temp ${wJson?.current?.temperature_2m ?? "N/A"}°C, Humidity ${wJson?.current?.relative_humidity_2m ?? "N/A"}%, Rain ${wJson?.current?.precipitation ?? "N/A"}mm, US AQI ${aJson?.current?.us_aqi ?? "N/A"}, PM2.5 ${aJson?.current?.pm2_5 ?? "N/A"} µg/m³.`;
    }
  } catch {
    // Non-fatal: proceed without live weather context
  }

  const outputLanguage =
    body.locale === "id" ? "Indonesian (Bahasa Indonesia)" : "English";

  const prompt = `You are TerraMind AI, an environmental intelligence analyst.
Analyze this community observation and respond ONLY with valid JSON matching this exact schema:
{
  "severity": "Low" | "Moderate" | "High" | "Critical",
  "primarySdg": "SDG 6" | "SDG 13" | "SDG 15",
  "ecoReportTitle": "short concise report title",
  "summary": "2-sentence clear assessment",
  "potentialCauses": ["cause 1", "cause 2", "cause 3"],
  "recommendedActions": ["action 1", "action 2", "action 3"]
}

IMPORTANT: Keep "severity" and "primarySdg" strictly as the exact English enum values above, and write "ecoReportTitle", "summary", "potentialCauses", and "recommendedActions" in ${outputLanguage}.

Target SDG selected: ${sdg}
Location: ${location}
Live Telemetry Context: ${liveContext}
Observation: ${observation}`;

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        }),
      }
    );

    const geminiData = await geminiRes.json();
    if (!geminiRes.ok) {
      return NextResponse.json(
        {
          error:
            geminiData?.error?.message ||
            `Gemini API error (${geminiRes.status}). Check your GEMINI_API_KEY in .env.local.`,
        },
        { status: geminiRes.status }
      );
    }

    const rawText =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(rawText);

    // Persist scan result to Supabase when the user is signed in
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("ai_scans").insert({
          user_id: user.id,
          location,
          observation,
          live_context: liveContext,
          analysis: parsed,
        });
      }
    } catch {
      // Non-fatal: scan response still succeeds even if history table isn't ready
    }

    return NextResponse.json({
      analysis: parsed,
      liveContext,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to analyze environmental observation.",
      },
      { status: 500 }
    );
  }
}
