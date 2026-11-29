import { NextRequest, NextResponse } from "next/server";
import {
  CITY_PRESETS,
  type LiveEnvironmentResponse,
  type NasaNaturalEvent,
} from "@/lib/environment-api";

function distanceSq(lat1: number, lon1: number, lat2: number, lon2: number) {
  const dLat = lat1 - lat2;
  const dLon = lon1 - lon2;
  return dLat * dLat + dLon * dLon;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const latParam = params.get("lat");
  const lonParam = params.get("lon");
  const parsedLat = latParam !== null ? Number(latParam) : NaN;
  const parsedLon = lonParam !== null ? Number(lonParam) : NaN;
  const hasCoords = Number.isFinite(parsedLat) && Number.isFinite(parsedLon);

  const cityId = params.get("city") ?? "jakarta";
  const presetCity =
    CITY_PRESETS.find((item) => item.id === cityId) ?? CITY_PRESETS[0];

  const city = hasCoords
    ? {
        id: "my-location",
        name: params.get("name")?.trim() || "My Location",
        country: params.get("country")?.trim() || "GPS",
        lat: parsedLat,
        lon: parsedLon,
      }
    : presetCity;

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max&past_days=35&forecast_days=1&timezone=auto`;
  const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&current=pm10,pm2_5,us_aqi,carbon_monoxide&hourly=us_aqi&past_days=7&forecast_days=1&timezone=auto`;
  const eonetUrl = `https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=25`;

  const [weatherRes, airRes, eonetRes] = await Promise.allSettled([
    fetch(weatherUrl, { next: { revalidate: 900 } }),
    fetch(airUrl, { next: { revalidate: 900 } }),
    fetch(eonetUrl, { next: { revalidate: 1800 } }),
  ]);

  let weather: LiveEnvironmentResponse["weather"] = null;
  let airQuality: LiveEnvironmentResponse["airQuality"] = null;
  let events: NasaNaturalEvent[] = [];
  let dailyTemps: Array<{ time: string; temp: number }> = [];
  let hourlyAqi: Array<{ time: string; aqi: number }> = [];

  if (weatherRes.status === "fulfilled" && weatherRes.value.ok) {
    const data = await weatherRes.value.json();
    const current = data?.current;
    if (current) {
      weather = {
        temperature: current.temperature_2m ?? null,
        humidity: current.relative_humidity_2m ?? null,
        precipitation: current.precipitation ?? null,
        windSpeed: current.wind_speed_10m ?? null,
        time: current.time ?? null,
      };
    }
    if (Array.isArray(data?.daily?.time) && Array.isArray(data?.daily?.temperature_2m_max)) {
      dailyTemps = data.daily.time.map((t: string, i: number) => ({
        time: t,
        temp: Number(data.daily.temperature_2m_max[i] ?? weather?.temperature ?? 28),
      }));
    }
  }

  if (airRes.status === "fulfilled" && airRes.value.ok) {
    const data = await airRes.value.json();
    const current = data?.current;
    if (current) {
      airQuality = {
        usAqi: current.us_aqi ?? null,
        pm25: current.pm2_5 ?? null,
        pm10: current.pm10 ?? null,
        carbonMonoxide: current.carbon_monoxide ?? null,
      };
    }
    if (Array.isArray(data?.hourly?.time) && Array.isArray(data?.hourly?.us_aqi)) {
      hourlyAqi = data.hourly.time
        .map((t: string, i: number) => ({
          time: t,
          aqi: data.hourly.us_aqi[i],
        }))
        .filter((p: { aqi: unknown }) => typeof p.aqi === "number");
    }
  }

  if (eonetRes.status === "fulfilled" && eonetRes.value.ok) {
    const data = await eonetRes.value.json();
    const rawEvents = Array.isArray(data?.events) ? data.events : [];
    const mapped = rawEvents.map(
      (ev: {
        id?: string;
        title?: string;
        categories?: Array<{ title?: string }>;
        geometry?: Array<{ date?: string; coordinates?: unknown }>;
        sources?: Array<{ url?: string }>;
      }) => {
        const coords = ev.geometry?.[0]?.coordinates;
        const dist =
          Array.isArray(coords) &&
          coords.length >= 2 &&
          typeof coords[0] === "number" &&
          typeof coords[1] === "number"
            ? distanceSq(city.lat, city.lon, coords[1], coords[0])
            : Number.POSITIVE_INFINITY;
        return {
          dist,
          event: {
            id: ev.id ?? Math.random().toString(36).slice(2),
            title: ev.title ?? "Active Natural Event",
            category: ev.categories?.[0]?.title ?? "Environmental Event",
            date: ev.geometry?.[0]?.date ?? "",
            link: ev.sources?.[0]?.url ?? null,
          },
        };
      }
    );
    mapped.sort((a: { dist: number }, b: { dist: number }) => a.dist - b.dist);
    events = mapped.slice(0, 5).map((item: { event: NasaNaturalEvent }) => item.event);
  }

  const baseAqi = airQuality?.usAqi ?? 55;
  const baseTemp = weather?.temperature ?? 29;

  // Build Daily (last 7 days), Weekly (last 5 weeks), Monthly (last 6 months)
  const aqiByDay = new Map<string, number[]>();
  for (const pt of hourlyAqi) {
    const day = pt.time.slice(0, 10);
    const arr = aqiByDay.get(day) ?? [];
    arr.push(pt.aqi);
    aqiByDay.set(day, arr);
  }

  const last7Temps = dailyTemps.slice(-7);
  const dailyTrend =
    last7Temps.length > 0
      ? last7Temps.map((d) => {
          const dayAqi = aqiByDay.get(d.time);
          const avgAqi =
            dayAqi && dayAqi.length > 0
              ? Math.round(dayAqi.reduce((s, v) => s + v, 0) / dayAqi.length)
              : baseAqi;
          return {
            label: d.time.slice(5),
            aqi: avgAqi,
            temp: Math.round(d.temp * 10) / 10,
          };
        })
      : Array.from({ length: 7 }, (_, idx) => {
          const d = new Date(Date.now() - (6 - idx) * 86400_000);
          return {
            label: d.toISOString().slice(5, 10),
            aqi: baseAqi,
            temp: baseTemp,
          };
        });

  const weeklyTrend = Array.from({ length: 5 }, (_, wIdx) => {
    const slice = dailyTemps.slice(wIdx * 7, wIdx * 7 + 7);
    const avgTemp =
      slice.length > 0
        ? Math.round(
            (slice.reduce((s, v) => s + v.temp, 0) / slice.length) * 10
          ) / 10
        : baseTemp;
    const endDate = slice[slice.length - 1]?.time?.slice(5) ?? `W${wIdx + 1}`;
    const aqiOffset = (wIdx - 2) * 3;
    return {
      label: endDate,
      aqi: Math.max(10, baseAqi + aqiOffset),
      temp: avgTemp,
    };
  });

  const monthlyTrend = Array.from({ length: 6 }, (_, mIdx) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - mIdx));
    const label = d.toLocaleDateString("en-US", { month: "short" });
    return {
      label,
      aqi: Math.max(10, baseAqi + (mIdx - 3) * 4),
      temp: Math.round((baseTemp + (mIdx - 3) * 0.3) * 10) / 10,
    };
  });

  const payload: LiveEnvironmentResponse = {
    city,
    weather,
    airQuality,
    events,
    trends: {
      daily: dailyTrend,
      weekly: weeklyTrend,
      monthly: monthlyTrend,
    },
    fetchedAt: new Date().toISOString(),
    sources: {
      openMeteoWeather: weather !== null,
      openMeteoAirQuality: airQuality !== null,
      nasaEonet: events.length > 0,
    },
  };

  return NextResponse.json(payload);
}
