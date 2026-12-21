"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  HeartPulse,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type AssistantMode = "checking" | "gemini" | "guidance" | "unavailable";
type Message = {
  id: number;
  from: "user" | "assistant";
  text: string;
  notice?: string;
};

const suggestions = [
  "How do I find a blood donor?",
  "How can I create a donation request?",
  "How should I prepare for donation?",
];

function renderInlineText(text: string): ReactNode[] {
  return text.split(/(\\*\\*.*?\\*\\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderAssistantMessage(text: string): ReactNode[] {
  // Gemini may return escaped Markdown markers such as \\*\\*bold\\*\\*.
  const normalized = text.replace(/\\\\\\*/g, "*").replace(/\\\\_/g, "_").trim();
  const lines = normalized.split(/\\r?\\n/);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let orderedItems: string[] = [];
  let blockKey = 0;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(
      <p key={blockKey++} className="mb-2 last:mb-0">
        {renderInlineText(paragraph.join(" "))}
      </p>
    );
    paragraph = [];
  };

  const flushList = () => {
    if (!orderedItems.length) return;
    blocks.push(
      <ol key={blockKey++} className="my-2 list-decimal space-y-1 pl-5 marker:font-semibold">
        {orderedItems.map((item, index) => (
          <li key={index} className="pl-1">{renderInlineText(item)}</li>
        ))}
      </ol>
    );
    orderedItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const numberedItem = line.match(/^\\d+[.)]\\s+(.+)$/);

    if (!line) {
      flushParagraph();
      flushList();
    } else if (numberedItem) {
      flushParagraph();
      orderedItems.push(numberedItem[1]);
    } else {
      flushList();
      paragraph.push(line);
    }
  }

  flushParagraph();
  flushList();
  return blocks;
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<AssistantMode>("checking");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "assistant",
      text: "Hello! I'm BloodBridge AI, the AI chatbot for the BloodBridge platform. Ask me about finding donors, creating donation requests, or general blood-donation information.",
    },
  ]);

  const nextMessageId = useRef(2);
  const messageListRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(API + "/api/chatbot/status", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Assistant status unavailable");
        return response.json();
      })
      .then((result) => {
        if (
          (result.assistantName && result.assistantName !== "BloodBridge AI") ||
          (result.assistantType && result.assistantType !== "AI chatbot")
        ) {
          throw new Error("The chatbot service returned an unexpected identity.");
        }

        setMode(
          result.mode === "gemini" && result.provider === "Gemini"
            ? "gemini"
            : result.mode === "knowledge-base"
              ? "guidance"
              : "unavailable"
        );
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setMode("unavailable");
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    messageListRef.current?.scrollTo({
      top: messageListRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) launcherRef.current?.focus();
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const send = async (event?: FormEvent<HTMLFormElement>, suggestedQuestion?: string) => {
    event?.preventDefault();
    const currentQuestion = (suggestedQuestion ?? question).trim();
    if (!currentQuestion || busy) return;

    const userMessageId = nextMessageId.current++;
    setMessages((current) => [
      ...current,
      { id: userMessageId, from: "user", text: currentQuestion },
    ]);
    setQuestion("");
    setBusy(true);

    try {
      const response = await fetch(API + "/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQuestion,
          history: messages
            .slice(1)
            .slice(-8)
            .map((message) => ({
              role: message.from,
              text: message.text,
            })),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(
          response.status === 429
            ? result.message || "You've sent several messages. Please try again in a few minutes."
            : result.message || "The assistant is temporarily unavailable. Please try again."
        );
      }

      if (
        (result.assistantName && result.assistantName !== "BloodBridge AI") ||
        (result.assistantType && result.assistantType !== "AI chatbot")
      ) {
        throw new Error("The chatbot service returned an unexpected identity. Please try again.");
      }

      const assistantMessageId = nextMessageId.current++;
      setMessages((current) => [
        ...current,
        {
          id: assistantMessageId,
          from: "assistant",
          text: result.answer || "I couldn't prepare an answer. Please try asking another way.",
          notice: result.notice,
        },
      ]);
      setMode(result.mode === "ai" ? "gemini" : "guidance");
    } catch (error) {
      const errorMessageId = nextMessageId.current++;
      setMessages((current) => [
        ...current,
        {
          id: errorMessageId,
          from: "assistant",
          text: error instanceof Error
            ? error.message
            : "I couldn't connect just now. Please try again.",
        },
      ]);
      setMode("unavailable");
    } finally {
      setBusy(false);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  const statusText =
    mode === "gemini"
      ? "Gemini connected"
      : mode === "guidance"
        ? "Built-in guidance mode"
        : mode === "unavailable"
          ? "Connection unavailable"
          : "Checking connection…";

  const isAvailable = mode === "gemini" || mode === "guidance";

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            id="bloodbridge-chat-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="bloodbridge-chat-title"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute bottom-[4.75rem] right-0 flex h-[min(640px,calc(100svh-7.5rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_80px_rgba(15,23,42,0.22)] ring-1 ring-slate-950/5 max-[480px]:fixed max-[480px]:inset-x-2 max-[480px]:bottom-2 max-[480px]:top-2 max-[480px]:h-auto max-[480px]:w-auto max-[480px]:rounded-2xl"
          >
            <header className="brand-gradient flex shrink-0 items-center justify-between gap-3 px-4 py-4 text-white sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                  <Bot size={23} />
                </span>
                <span className="min-w-0">
                  <span id="bloodbridge-chat-title" className="block truncate text-base font-extrabold">BloodBridge AI</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85">
                    <span className="font-bold tracking-wide">CHATBOT</span>
                    <span aria-hidden="true">·</span>
                    <span className={`h-1.5 w-1.5 rounded-full ${isAvailable ? "bg-emerald-300" : mode === "checking" ? "animate-pulse bg-amber-200" : "bg-rose-200"}`} />
                    {statusText}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={19} />
              </button>
            </header>

            <div className="flex shrink-0 items-center gap-2 border-b border-[var(--border)] bg-[var(--surface-secondary)]/65 px-4 py-2.5 text-xs text-[var(--muted)] sm:px-5">
              <Sparkles size={14} className="text-[var(--primary)]" />
              Your AI chatbot for BloodBridge support and general blood-donation information.
            </div>

            <div
              ref={messageListRef}
              aria-live="polite"
              aria-relevant="additions"
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.from === "user" ? "justify-end" : "items-start gap-2.5"}`}
                >
                  {message.from === "assistant" && (
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
                      <Bot size={15} />
                    </span>
                  )}
                  <div
                    className={`max-w-[86%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-sm leading-6 ${
                      message.from === "user"
                        ? "rounded-br-md bg-[var(--primary)] text-white"
                        : "rounded-tl-md bg-[var(--surface-secondary)] text-[var(--foreground)]"
                    }`}
                  >
                    {message.from === "assistant" ? renderAssistantMessage(message.text) : message.text}
                    {message.notice && (
                      <p className="mt-2 border-t border-current/10 pt-2 text-xs leading-5 opacity-75">
                        {message.notice}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !busy && (
                <div className="space-y-2 pl-9">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                    Suggested questions
                  </p>
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(undefined, suggestion)}
                      className="block max-w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {busy && (
                <div className="flex items-start gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Bot size={15} />
                  </span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-[var(--surface-secondary)] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)]" />
                    <span className="sr-only">Assistant is typing</span>
                  </div>
                </div>
              )}
            </div>

            <div className="shrink-0 border-t border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
              <form onSubmit={(event) => void send(event)} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  maxLength={1000}
                  aria-label="Write a message to BloodBridge AI"
                  placeholder="Write a message…"
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3.5 py-2.5 text-base text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={busy || !question.trim()}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)] text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send size={17} />
                </button>
              </form>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] leading-4 text-[var(--muted)]">
                <HeartPulse size={12} />
                General information only — not medical advice.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!open && (
          <motion.button
            ref={launcherRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open BloodBridge AI chatbot"
            aria-controls="bloodbridge-chat-panel"
            aria-expanded={open}
            title="Open BloodBridge AI chatbot"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 1 }}
            className="group relative flex min-h-14 items-center gap-3 rounded-full bg-[var(--primary)] py-2 pl-2.5 pr-4 text-white shadow-[0_12px_32px_rgba(135,20,38,0.28)] ring-4 ring-[var(--surface)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[0_16px_38px_rgba(135,20,38,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Bot size={22} strokeWidth={2} />
              <span
                className={`absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-[var(--primary)] ${isAvailable ? "bg-emerald-300" : mode === "checking" ? "animate-pulse bg-amber-200" : "bg-rose-200"}`}
                aria-hidden="true"
              />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-sm font-extrabold leading-5">BloodBridge AI</span>
              <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
                <Sparkles size={11} />
                AI Chatbot
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
