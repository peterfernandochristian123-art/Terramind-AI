import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in .env.local." },
      { status: 500 }
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const messages = body.messages ?? [];
  const latest = messages[messages.length - 1]?.content?.trim();
  if (!latest) {
    return NextResponse.json(
      { error: "Please enter a question for Terra AI." },
      { status: 400 }
    );
  }

  const conversationText = messages
    .slice(-6)
    .map((m) => `${m.role === "user" ? "User" : "Terra AI"}: ${m.content}`)
    .join("\n");

  const prompt = `You are Terra AI Advisor inside TerraMind AI, an environmental intelligence platform aligned with SDG 6 (Clean Water), SDG 13 (Climate Action), and SDG 15 (Life on Land).
Give clear, practical, accurate, and concise answers for communities. Respond in the same language as the user's latest message.

Conversation:
${conversationText}`;

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5 },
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

    const reply =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "No response generated.";

    // Persist chat exchange to Supabase when the user is signed in
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("ai_chat_messages").insert([
          { user_id: user.id, role: "user", content: latest },
          { user_id: user.id, role: "assistant", content: reply },
        ]);
      }
    } catch {
      // Non-fatal: chat response still succeeds even if history table isn't ready
    }

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to contact Terra AI.",
      },
      { status: 500 }
    );
  }
}
