"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import {
  LuBoxes,
  LuBriefcase,
  LuCommand,
  LuCopy,
  LuDownload,
  LuGauge,
  LuGithub,
  LuLinkedin,
  LuMail,
  LuRocket,
  LuSearch,
  LuSparkles,
  LuSunMoon,
  LuTerminal,
  LuUser,
  LuWorkflow,
} from "react-icons/lu";
import { askAI } from "@/components/ai-assistant";
import { profile } from "@/lib/content";

type Item = {
  id: string;
  label: string;
  group: "Go to" | "Actions" | "Links";
  icon: ComponentType<{ className?: string }>;
  keywords?: string;
  run: () => void;
};

export function openCommandPalette() {
  window.dispatchEvent(new Event("open-palette"));
}

const go = (hash: string) => () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(
    () => [
      { id: "ai", label: "Ask the assistant", group: "Actions", icon: LuSparkles, keywords: "chat gemini question", run: () => askAI() },
      { id: "terminal", label: "Open the terminal", group: "Actions", icon: LuTerminal, keywords: "shell cli kubectl", run: () => {
        go("#ai")();
        window.setTimeout(() => document.getElementById("term-input")?.focus({ preventScroll: true }), 600);
      } },
      { id: "theme", label: "Toggle dark / light mode", group: "Actions", icon: LuSunMoon, keywords: "theme dark light", run: () => {
        const next = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
      } },
      { id: "copy", label: "Copy email address", group: "Actions", icon: LuCopy, keywords: "email clipboard", run: () => {
        void navigator.clipboard?.writeText(profile.email).then(() => flash("Email copied"));
      } },
      { id: "mail", label: "Send an email", group: "Actions", icon: LuMail, keywords: "contact hire", run: () => { window.location.href = `mailto:${profile.email}`; } },
      { id: "resume", label: "Download résumé (PDF)", group: "Actions", icon: LuDownload, keywords: "cv resume", run: () => {
        const a = document.createElement("a");
        a.href = profile.resume;
        a.download = "";
        a.click();
      } },
      { id: "impact", label: "Results", group: "Go to", icon: LuGauge, keywords: "impact metrics numbers", run: go("#impact") },
      { id: "aisec", label: "AI in operations", group: "Go to", icon: LuSparkles, keywords: "mcp llm aiops", run: go("#ai") },
      { id: "craft", label: "How I work", group: "Go to", icon: LuWorkflow, keywords: "process", run: go("#craft") },
      { id: "work", label: "Selected work", group: "Go to", icon: LuRocket, keywords: "case studies projects axis wizcommerce", run: go("#work") },
      { id: "stack", label: "Tools & stack", group: "Go to", icon: LuBoxes, keywords: "skills kubernetes aws gcp", run: go("#stack") },
      { id: "services", label: "Work with me", group: "Go to", icon: LuBriefcase, keywords: "services consulting hire", run: go("#services") },
      { id: "about", label: "Experience & credentials", group: "Go to", icon: LuUser, keywords: "about certifications", run: go("#about") },
      { id: "contact", label: "Contact", group: "Go to", icon: LuMail, keywords: "email phone", run: go("#contact") },
      { id: "linkedin", label: "LinkedIn", group: "Links", icon: LuLinkedin, run: () => window.open(profile.linkedin, "_blank", "noopener") },
      { id: "github", label: "GitHub", group: "Links", icon: LuGithub, run: () => window.open(profile.github, "_blank", "noopener") },
    ],
    [],
  );

  function flash(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 1800);
  }

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((i) => `${i.label} ${i.keywords ?? ""} ${i.group}`.toLowerCase().includes(q))
    : items;
  // When nothing matches, the query itself becomes a question for the AI.
  const results: Item[] = filtered.length
    ? filtered
    : [{ id: "ask", label: `Ask the assistant: “${query.trim()}”`, group: "Actions", icon: LuSparkles, run: () => askAI(query.trim()) }];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  };

  const run = (item: Item) => {
    close();
    window.setTimeout(item.run, 60);
  };

  let lastGroup = "";

  return (
    <>
      {toast && (
        <div role="status" className="fixed left-1/2 top-5 z-[70] -translate-x-1/2 rounded-full bg-contrast px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0b1324]/50 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-rule bg-card shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-rule px-5">
              <LuSearch aria-hidden className="h-5 w-5 text-slate" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIndex((i) => (i + 1) % results.length);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIndex((i) => (i - 1 + results.length) % results.length);
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    const item = results[index];
                    if (item) run(item);
                  }
                }}
                placeholder="Search, jump to a section, or ask a question…"
                aria-label="Command"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                className="h-14 flex-1 bg-transparent text-[1rem] text-ink placeholder:text-slate focus:outline-none"
              />
              <kbd>esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <li key={item.id} role="presentation">
                    {header && <p className="px-3 pb-1 pt-3 text-xs font-medium text-slate">{header}</p>}
                    <button
                      id={`cmd-${item.id}`}
                      role="option"
                      aria-selected={i === index}
                      type="button"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => run(item)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[0.95rem] transition ${
                        i === index ? "bg-paper-2 text-ink" : "text-ink/85"
                      }`}
                    >
                      <item.icon className={`h-4 w-4 ${i === index ? "text-[var(--violet)]" : "text-slate"}`} />
                      <span className="flex-1">{item.label}</span>
                      {i === index && <kbd>↵</kbd>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-rule px-5 py-2.5 text-xs text-slate">
              <span className="flex items-center gap-1.5"><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span className="flex items-center gap-1.5"><kbd>↵</kbd> select</span>
              <span className="ml-auto flex items-center gap-1"><LuCommand className="h-3 w-3" />K to toggle</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
