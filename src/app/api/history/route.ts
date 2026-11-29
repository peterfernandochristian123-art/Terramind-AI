import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({
      chats: [],
      scans: [],
      authenticated: false,
    });
  }

  const [chatsRes, scansRes] = await Promise.all([
    supabase
      .from("ai_chat_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("ai_scans")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  if (chatsRes.error || scansRes.error) {
    return NextResponse.json(
      { error: chatsRes.error?.message ?? scansRes.error?.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    chats: chatsRes.data ?? [],
    scans: scansRes.data ?? [],
    authenticated: true,
  });
}
