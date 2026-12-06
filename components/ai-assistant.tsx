"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowUp, LuRotateCcw, LuSparkles, LuX } from "react-icons/lu";
import { followUps, localAnswer, suggestedQuestions, type ChatMessage } from "@/lib/assistant";
import { onDeviceAnswer, onDeviceAvailable } from "@/lib/on-device-ai";

/** Open the assistant from anywhere: `askAI("question")` or `askAI()`. */
export function askAI(question?: string) {
  window.dispatchEvent(new CustomEvent("ask-ai", { detail: question ?? "" }));
}

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Hi! I'm Himanshu's assistant. Ask me about his experience, stack, projects or how to work with him.",
};

function Message({ m }: { m: ChatMessage }) {
  const mine = m.role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.93rem] leading-relaxed ${
          mine
            ? "rounded-br-md bg-gradient-to-br from-[var(--blue)] to-[var(--violet)] text-white"
            : "rounded-bl-md border border-rule bg-paper text-ink"
        }`}
      >
        {m.content || <span className="inline-flex gap-1 py-1"><Dot d={0} /><Dot d={150} /><Dot d={300} /></span>}
      </div>
    </div>
  );
}

function Dot({ d }: { d: number }) {
  return <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate" style={{ animationDelay: `${d}ms` }} />;
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"on-device" | "local" | null>(null);
  const [lastQ, setLastQ] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || busy) return;
      setInput("");
      setBusy(true);
      const history = [...messages.filter((m) => m !== GREETING), { role: "user" as const, content: q }];
      setMessages((prev) => [...prev, { role: "user", content: q }, { role: "assistant", content: "" }]);

      const controller = new AbortController();
      abortRef.current = controller;
      const update = (content: string) =>
        setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content }]);
      try {
        let answered = false;
        // 1) Free on-device model (Chrome built-in AI), if already available.
        if (await onDeviceAvailable()) {
          try {
            setMode("on-device");
            for await (const text of onDeviceAnswer(history)) {
              if (controller.signal.aborted) return;
              update(text);
              answered = true;
            }
          } catch {
            answered = false;
          }
        }
        // 2) Built-in answer engine, streamed word by word.
        if (!answered) {
          setMode("local");
          const answer = localAnswer(q);
          const words = answer.match(/\S+\s*/g) ?? [answer];
          let acc = "";
          await new Promise((r) => setTimeout(r, 350));
          for (const w of words) {
            if (controller.signal.aborted) return;
            acc += w;
            update(acc);
            await new Promise((r) => setTimeout(r, 16));
          }
        }
        setLastQ(q);
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages],
  );

  // External triggers (terminal, command palette, buttons).
  useEffect(() => {
    const onAsk = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string>).detail;
      if (q) void send(q);
      else window.setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener("ask-ai", onAsk);
    return () => window.removeEventListener("ask-ai", onAsk);
  }, [send]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const reset = () => {
    abortRef.current?.abort();
    setMessages([GREETING]);
    setBusy(false);
    setLastQ("");
  };

  const showSuggestions = messages.length === 1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="ai-assistant"
        className={`ai-fab fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.03] ${
          open ? "pointer-events-none translate-y-2 opacity-0" : ""
        }`}
      >
        <LuSparkles aria-hidden className="h-4 w-4" />
        Ask about me
      </button>

      <section
        id="ai-assistant"
        role="dialog"
        aria-label="AI assistant"
        aria-modal="false"
        className={`fixed bottom-0 right-0 z-50 flex h-[min(620px,100dvh)] w-full flex-col overflow-hidden border border-rule bg-card shadow-2xl transition-all duration-200 sm:bottom-5 sm:right-5 sm:w-[400px] sm:rounded-3xl ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        inert={!open}
      >
        <header className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
          <span className="ai-fab flex h-10 w-10 items-center justify-center rounded-2xl text-white">
            <LuSparkles aria-hidden className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="heading text-[1.05rem] text-ink">Ask about Himanshu</p>
            <p className="flex items-center gap-1.5 truncate text-xs text-slate">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-ok" />
              {mode === "on-device" ? "On-device AI (Gemini Nano) · private" : "Runs in your browser · answers from his résumé"}
            </p>
          </div>
          <button type="button" onClick={reset} aria-label="New conversation" title="New conversation" className="rounded-full p-2 text-slate transition hover:bg-paper hover:text-ink">
            <LuRotateCcw className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-full p-2 text-slate transition hover:bg-paper hover:text-ink">
            <LuX className="h-5 w-5" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.map((m, i) => (
            <Message key={i} m={m} />
          ))}
          {(showSuggestions || (!busy && lastQ)) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {(showSuggestions ? suggestedQuestions : followUps(lastQ)).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void send(q)}
                  className="rounded-full border border-rule px-3 py-1.5 text-left text-[0.82rem] text-ink transition hover:border-[var(--violet)] hover:text-[var(--violet)]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="flex items-center gap-2 border-t border-rule p-3"
        >
          <label htmlFor="ai-input" className="sr-only">
            Your question
          </label>
          <input
            id="ai-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            placeholder="Ask anything about his work…"
            autoComplete="off"
            className="h-11 flex-1 rounded-full border border-rule bg-paper px-4 text-[0.93rem] text-ink placeholder:text-slate focus:border-[var(--violet)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="ai-fab flex h-11 w-11 items-center justify-center rounded-full text-white transition disabled:opacity-40"
          >
            <LuArrowUp className="h-5 w-5" />
          </button>
        </form>
      </section>
    </>
  );
}
