"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, Bot, Loader2, Send, Sparkles, User } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function DashboardAssistantPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const nextIdRef = useRef(1);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayedMessages: Message[] = [
    {
      id: "welcome",
      role: "assistant",
      content: t.dashboard.assistant.welcome,
    },
    ...messages,
  ];

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${nextIdRef.current++}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `Assistant error (${res.status})`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${nextIdRef.current++}`,
          role: "assistant",
          content: json.reply,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to get response from Terra AI."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
            {t.dashboard.assistant.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#c2cbd8]">
            {t.dashboard.assistant.subtitle}
          </p>
        </div>
        <Badge variant="cyan" dot>
          {t.dashboard.assistant.badge}
        </Badge>
      </div>

      <GlassCard variant="cyan" className="space-y-5">
        <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
          {displayedMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                msg.role === "assistant"
                  ? "border-white/10 bg-[#06090F]/75"
                  : "border-emerald-400/25 bg-emerald-500/10"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                  msg.role === "assistant"
                    ? "border-cyan-400/30 bg-cyan-500/15 text-cyan-300"
                    : "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                }`}
              >
                {msg.role === "assistant" ? (
                  <Bot className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </span>
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#f4f7fb]">
                  {msg.role === "assistant"
                    ? t.dashboard.assistant.advisorName
                    : t.dashboard.assistant.youName}
                </p>
                <p className="whitespace-pre-wrap text-xs leading-relaxed text-[#c2cbd8]">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#06090F]/75 p-4 text-xs text-cyan-300">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t.dashboard.assistant.thinking}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8896ab]">
            {t.dashboard.assistant.quickQuestions}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.dashboard.assistant.prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(prompt)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/20 disabled:opacity-50"
              >
                <Sparkles className="h-3 w-3 text-emerald-300" />
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/8 pt-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder={t.dashboard.assistant.placeholder}
            className="h-11 flex-1 rounded-xl border border-white/12 bg-[#06090F]/90 px-4 text-sm text-[#f4f7fb] placeholder:text-[#8896ab] focus:border-cyan-400/50 focus:outline-none disabled:opacity-50"
          />
          <Button type="submit" disabled={loading || !input.trim()} variant="primary">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {t.dashboard.assistant.send}
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
