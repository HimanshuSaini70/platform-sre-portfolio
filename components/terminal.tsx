"use client";

import { useEffect, useState } from "react";

const PROMPT = "himanshu@sre:~$";

type Out = { text: string; tone?: "dim" | "head" | "ok" };
type Command = { cmd: string; out: Out[] };

const SESSION: Command[] = [
  {
    cmd: "whoami",
    out: [
      { text: "himanshu-saini · devops / sre / platform engineer", tone: "ok" },
      { text: "production owner — axis bank → wizcommerce · 3+ yrs", tone: "dim" },
    ],
  },
  {
    cmd: "kubectl get platform -A",
    out: [
      { text: "NAMESPACE    SERVICE        STATUS     UPTIME", tone: "head" },
      { text: "axis-bank    core-banking   Running    99.98%" },
      { text: "wizcommerce  saas-platform  Running    99.95%" },
      { text: "wizcommerce  gitops         Synced     healthy", tone: "ok" },
    ],
  },
];

const toneClass: Record<NonNullable<Out["tone"]>, string> = {
  dim: "text-[var(--mute)]",
  head: "text-[var(--mute)]",
  ok: "text-[var(--teal-2)]",
};

export function Terminal() {
  const [done, setDone] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(SESSION.length);
      return;
    }
    const id = window.setInterval(() => setChars((c) => c + 1), 45);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (done >= SESSION.length || chars < SESSION[done].cmd.length) return;
    const t = window.setTimeout(() => {
      setDone((d) => d + 1);
      setChars(0);
    }, 400);
    return () => window.clearTimeout(t);
  }, [chars, done]);

  return (
    <div className="panel overflow-hidden bg-[var(--ink-2)]/85" aria-label="Terminal session">
      <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-4 py-2.5">
        <span className="dot" style={{ background: "var(--coral)" }} />
        <span className="dot" style={{ background: "var(--amber)" }} />
        <span className="dot" style={{ background: "var(--teal)" }} />
        <span className="ml-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--mute)]">
          sre@prod — zsh
        </span>
      </div>
      <div className="min-h-[236px] space-y-1 p-4 font-mono text-[0.66rem] leading-relaxed sm:text-[0.7rem] md:text-[0.72rem]">
        {SESSION.map((command, i) => {
          if (i > done) return null;
          const isCurrent = i === done;
          const typed = isCurrent ? command.cmd.slice(0, chars) : command.cmd;
          return (
            <div key={command.cmd}>
              <p>
                <span className="text-[var(--teal)]">{PROMPT}</span>{" "}
                <span className="text-[var(--bone)]">{typed}</span>
                {isCurrent && <span className="term-cursor" aria-hidden="true" />}
              </p>
              {!isCurrent &&
                command.out.map((line) => (
                  <p
                    key={line.text}
                    className={`whitespace-pre ${line.tone ? toneClass[line.tone] : "text-[var(--bone-dim)]"}`}
                  >
                    {line.text}
                  </p>
                ))}
            </div>
          );
        })}
        {done >= SESSION.length && (
          <p>
            <span className="text-[var(--teal)]">{PROMPT}</span>{" "}
            <span className="term-cursor" aria-hidden="true" />
          </p>
        )}
      </div>
    </div>
  );
}