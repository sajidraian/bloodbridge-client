"use client";

import { FormEvent, useEffect, useState } from "react";
import { Bot, Send, HeartPulse, Sparkles } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Message = { from: "you" | "assistant"; text: string };
type AssistantMode = "checking" | "openai" | "knowledge-base" | "unavailable";

export default function BloodDonationAssistant() {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("checking");
  const [messages, setMessages] = useState<Message[]>([
    { from: "assistant", text: "Hello! Ask me anything about blood donation. You can write in Bangla or English." },
  ]);

  useEffect(() => {
    let active = true;
    fetch(API + "/api/chatbot/status")
      .then((response) => response.json())
      .then((result) => {
        if (active) setMode(result.configured ? "openai" : "knowledge-base");
      })
      .catch(() => {
        if (active) setMode("unavailable");
      });
    return () => { active = false; };
  }, []);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const q = question.trim();
    if (!q || busy) return;

    setMessages((current) => [...current, { from: "you", text: q }]);
    setQuestion("");
    setBusy(true);

    try {
      const response = await fetch(API + "/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Assistant is temporarily unavailable.");
      }

      setMessages((current) => [
        ...current,
        {
          from: "assistant",
          text: result.notice
            ? result.answer + "\n\n⚙️ " + result.notice
            : result.answer,
        },
      ]);
      setMode(result.mode === "ai" ? "openai" : "knowledge-base");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Assistant is temporarily unavailable.";
      setMessages((current) => [...current, { from: "assistant", text: message }]);
      setMode("unavailable");
    } finally {
      setBusy(false);
    }
  };

  const statusLabel = mode === "openai"
    ? "OpenAI AI assistant active"
    : mode === "knowledge-base"
      ? "Basic knowledge mode — OpenAI key not configured"
      : mode === "unavailable"
        ? "Assistant connection unavailable"
        : "Checking assistant…";

  return (
    <section className="surface mx-auto my-16 max-w-4xl overflow-hidden">
      <div className="brand-gradient flex items-center justify-between gap-3 p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/20 p-3"><Bot size={25} /></div>
          <div>
            <h2 className="text-xl font-black">BloodBridge Assistant</h2>
            <p className="text-xs text-white/80">Blood donation information assistant</p>
          </div>
        </div>
        <span className="hidden items-center gap-1 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold sm:inline-flex">
          <Sparkles size={14} /> {statusLabel}
        </span>
      </div>

      <div aria-live="polite" className="max-h-96 space-y-3 overflow-y-auto p-5">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[90%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-6 ${message.from === "you" ? "ml-auto bg-[var(--primary)] text-white" : "bg-[var(--surface-secondary)] text-[var(--foreground)]"}`}
          >
            {message.text}
          </div>
        ))}
        {busy && <p className="text-sm text-[var(--muted)]">Preparing an answer…</p>}
      </div>

      <form onSubmit={send} className="flex gap-2 border-t border-[var(--border)] p-4">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={1000}
          placeholder="Ask in Bangla or English…"
          aria-label="Ask the BloodBridge assistant"
          className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm"
        />
        <button
          type="submit"
          disabled={busy || !question.trim()}
          aria-label="Send question"
          className="rounded-xl bg-[var(--primary)] px-4 text-white disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>

      <p className="flex items-center gap-2 px-5 pb-5 text-xs text-[var(--muted)]">
        <HeartPulse size={14} /> General information only, not medical advice or a personal eligibility decision.
      </p>
      <p className="px-5 pb-5 text-xs text-[var(--muted)] sm:hidden">{statusLabel}</p>
    </section>
  );
}
