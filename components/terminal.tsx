"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { askAI } from "@/components/ai-assistant";
import { localAnswer } from "@/lib/assistant";
import { caseStudies, credentials, experience, profile, stack } from "@/lib/content";

type Line = { kind: "in" | "out" | "ok" | "warn" | "dim" | "accent"; text: ReactNode };

const PROMPT = "himanshu@prod:~$";

const COMMANDS: Record<string, string> = {
  help: "list commands",
  whoami: "who is this",
  experience: "work history",
  skills: "the toolchain",
  projects: "case studies",
  certs: "certifications",
  "kubectl get pods": "what's running",
  uptime: "reliability stats",
  "ask <question>": "ask the assistant",
  contact: "how to reach me",
  "sudo hire-me": "you know you want to",
  theme: "toggle dark/light",
  clear: "clear the screen",
};
const COMPLETIONS = ["help", "whoami", "experience", "skills", "projects", "certs", "kubectl get pods", "kubectl get nodes", "uptime", "ask ", "contact", "sudo hire-me", "theme", "clear", "ls", "cat resume.pdf", "date"];

const pad = (s: string, n: number) => s + " ".repeat(Math.max(1, n - s.length));

function run(raw: string): Line[] | "clear" | { ask: string } {
  const cmd = raw.trim();
  const lower = cmd.toLowerCase();
  if (!cmd) return [];
  if (lower === "clear" || lower === "cls") return "clear";
  if (lower.startsWith("ask ")) return { ask: cmd.slice(4) };

  switch (lower) {
    case "help":
    case "?":
      return [
        { kind: "dim", text: "Available commands:" },
        ...Object.entries(COMMANDS).map(([c, d]) => ({ kind: "out" as const, text: <><span className="text-[#34d399]">{pad(c, 20)}</span><span className="text-white/50">{d}</span></> })),
        { kind: "dim", text: "Tip: Tab autocompletes, ↑/↓ browses history." },
      ];
    case "whoami":
      return [
        { kind: "ok", text: `${profile.name}: ${profile.role}` },
        { kind: "out", text: profile.summary },
      ];
    case "experience":
    case "exp":
      return experience.flatMap((e, i) => [
        { kind: i === 0 ? "ok" : "accent", text: `● ${e.company}: ${e.role}` },
        { kind: "dim", text: `  ${e.dates} · ${e.place} · ${e.about}` },
      ]);
    case "skills":
    case "stack":
      return stack.map((g) => ({ kind: "out" as const, text: <><span className="text-[#60a5fa]">{pad(g.group, 15)}</span>{g.items.join(", ")}</> }));
    case "projects":
    case "ls projects":
      return caseStudies.map((c) => ({ kind: "out" as const, text: <><span className="text-[#fbbf24]">{pad(c.id + "/", 13)}</span>{c.title} <span className="text-white/45">({c.org})</span></> }));
    case "certs":
      return credentials.map((c) => ({ kind: "ok" as const, text: `✔ ${c}` }));
    case "kubectl get pods":
    case "k get pods":
      return [
        { kind: "dim", text: "NAME                          READY   STATUS    RESTARTS   AGE" },
        { kind: "out", text: "gitops-argocd-7f9c4d-x2kq     1/1     Running   0          3y" },
        { kind: "out", text: "ci-jenkins-5b8d6c-m4lp        1/1     Running   0          3y" },
        { kind: "out", text: "observability-prom-0          2/2     Running   0          3y" },
        { kind: "out", text: "finops-rightsizer-6d7f-9wz    1/1     Running   0          2y" },
        { kind: "out", text: "sso-saml-gateway-84c9-qq7t    1/1     Running   0          8mo" },
        { kind: "ok", text: "ai-troubleshooter-mcp-ro      1/1     Running   0          8mo" },
      ];
    case "kubectl get nodes":
    case "k get nodes":
      return [
        { kind: "dim", text: "NAME            STATUS   ROLES           VERSION" },
        { kind: "out", text: "axis-bank       Ready    production      v2023-2026" },
        { kind: "ok", text: "wizcommerce     Ready    control-plane   v2026-now" },
      ];
    case "uptime":
      return [
        { kind: "ok", text: "up 3+ years · load: calm · uptime held at 99.9%" },
        { kind: "out", text: "MTTR −40% · downtime −30% · deploys +45% faster · AWS −$4k/month" },
      ];
    case "contact":
      return [
        { kind: "out", text: <>email    <a className="text-[#34d399] underline" href={`mailto:${profile.email}`}>{profile.email}</a></> },
        { kind: "out", text: `phone    ${profile.phone}` },
        { kind: "out", text: <>linkedin <a className="text-[#60a5fa] underline" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace("https://", "")}</a></> },
      ];
    case "sudo hire-me":
    case "sudo hire me":
      if (typeof window !== "undefined") window.setTimeout(() => (window.location.href = `mailto:${profile.email}?subject=Let's%20work%20together`), 900);
      return [
        { kind: "warn", text: "[sudo] password for recruiter: ********" },
        { kind: "ok", text: "✔ Permission granted. Opening your mail client…" },
      ];
    case "hire-me":
      return [{ kind: "warn", text: "hire-me: permission denied. Try: sudo hire-me" }];
    case "ls":
      return [{ kind: "out", text: <><span className="text-[#60a5fa]">projects/</span>  <span className="text-[#60a5fa]">runbooks/</span>  resume.pdf  README.md</> }];
    case "cat readme.md":
      return [{ kind: "out", text: "Quiet production is the product. Type 'help'." }];
    case "cat resume.pdf":
    case "open resume.pdf":
      if (typeof window !== "undefined") {
        const a = document.createElement("a");
        a.href = profile.resume;
        a.download = "";
        a.click();
      }
      return [{ kind: "ok", text: "Downloading resume.pdf…" }];
    case "theme": {
      const next = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
      return [{ kind: "ok", text: `Theme set to ${next ? "dark" : "light"}.` }];
    }
    case "date":
      return [{ kind: "out", text: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST" }];
    case "rm -rf /":
    case "sudo rm -rf /":
      return [{ kind: "warn", text: "Nice try. Blast radius: contained. 🛡️" }];
    case "exit":
      return [{ kind: "dim", text: "There's no escape from production. 🙂" }];
    default:
      return [
        { kind: "warn", text: `command not found: ${cmd.split(" ")[0]}` },
        { kind: "dim", text: `Type 'help', or try: ask ${cmd}` },
      ];
  }
}

const tone: Record<Line["kind"], string> = {
  in: "text-white",
  out: "text-white/80",
  ok: "text-[#34d399]",
  warn: "text-[#fb923c]",
  dim: "text-white/45",
  accent: "text-[#f472b6]",
};

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "dim", text: "Last login: just now from your browser" },
    { kind: "out", text: <>Welcome. Type <span className="text-[#34d399]">help</span> to look around, or <span className="text-[#34d399]">ask</span> anything.</> },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = async (raw: string) => {
    const echo: Line = { kind: "in", text: <><span className="text-[#34d399]">{PROMPT}</span> {raw}</> };
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 50));
    setHIndex(-1);
    setValue("");
    const result = run(raw);
    if (result === "clear") return setLines([]);
    if (Array.isArray(result)) return setLines((l) => [...l, echo, ...result]);

    // `ask` — stream the built-in assistant's answer into the terminal.
    const q = result.ask.trim();
    if (!q) return setLines((l) => [...l, echo, { kind: "warn", text: "usage: ask <question>" }]);
    setBusy(true);
    setLines((l) => [...l, echo, { kind: "accent", text: "✦ thinking…" }]);
    await new Promise((r) => setTimeout(r, 400));
    const answer = localAnswer(q);
    let acc = "";
    for (const w of answer.match(/\S+\s*/g) ?? []) {
      acc += w;
      const snapshot = acc;
      setLines((l) => [...l.slice(0, -1), { kind: "out", text: <><span className="text-[#a78bfa]">✦ </span>{snapshot}</> }]);
      await new Promise((r) => setTimeout(r, 14));
    }
    setLines((l) => [...l, { kind: "dim", text: <>Want a conversation? <button type="button" onClick={() => askAI(q)} className="text-[#a78bfa] underline">Continue in the chat</button></> }]);
    setBusy(false);
  };

  return (
    <div
      className="flex h-[440px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a1020] shadow-[0_40px_80px_-40px_rgba(79,70,229,0.6)]"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="term ml-3 text-xs text-white/50">himanshu@prod: ~ (zsh)</span>
      </div>
      <div ref={bodyRef} className="term flex-1 overflow-y-auto px-4 py-3 text-[0.82rem] leading-relaxed" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${tone[l.kind]}`}>
            {l.text}
          </div>
        ))}
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!busy) void submit(value);
          }}
        >
          <label htmlFor="term-input" className="shrink-0 text-[#34d399]">
            {PROMPT}
          </label>
          <input
            id="term-input"
            value={value}
            disabled={busy}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                const n = Math.min(hIndex + 1, history.length - 1);
                if (history[n] !== undefined) {
                  setHIndex(n);
                  setValue(history[n]);
                }
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = hIndex - 1;
                setHIndex(Math.max(n, -1));
                setValue(n >= 0 ? history[n] : "");
              } else if (e.key === "Tab") {
                e.preventDefault();
                const match = COMPLETIONS.find((c) => c.startsWith(value.toLowerCase()) && value);
                if (match) setValue(match);
              } else if (e.key === "l" && e.ctrlKey) {
                e.preventDefault();
                setLines([]);
              }
            }}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command"
            className="term min-w-0 flex-1 bg-transparent text-white caret-[#34d399] focus:outline-none"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-2.5">
        {["help", "whoami", "kubectl get pods", "ask what did he do at axis bank?", "sudo hire-me"].map((c) => (
          <button
            key={c}
            type="button"
            disabled={busy}
            onClick={(e) => {
              e.stopPropagation();
              void submit(c);
            }}
            className="term rounded-full border border-white/10 px-2.5 py-1 text-[0.7rem] text-white/60 transition hover:border-[#34d399]/60 hover:text-[#34d399]"
          >
            {c.length > 22 ? c.slice(0, 22) + "…" : c}
          </button>
        ))}
      </div>
    </div>
  );
}
