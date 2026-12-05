"use client";

import { useEffect, useRef, useState } from "react";

type Stage = { step: string; title: string; copy: string };

// CI-run semantics: the stage currently running glows gold; stages already
// passed turn teal with a check — the same state language as a pipeline UI.
export function Pipeline({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(stages.length);
      return;
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setActive(1);
        for (let i = 1; i < stages.length; i++) {
          timers.push(window.setTimeout(() => setActive(i + 1), i * 700));
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [stages.length]);

  const progress = active <= 1 ? 0 : ((active - 1) / (stages.length - 1)) * 100;
  const complete = active >= stages.length;

  return (
    <div ref={ref} className="mt-14">
      <div className="relative mb-10 hidden lg:grid lg:grid-cols-4" aria-hidden="true">
        <div className="absolute left-[12.5%] right-[12.5%] top-[13px] h-px bg-[var(--line)]" />
        <div
          className="absolute left-[12.5%] top-[13px] h-px bg-[var(--gold)] transition-all duration-500 ease-out"
          style={{ width: `${progress * 0.75}%` }}
        />
        {stages.map((stage, i) => {
          const reached = active > i;
          const running = reached && active - 1 === i && !complete;
          const passed = reached && !running;
          return (
            <div key={stage.step} className="flex justify-center">
              <span
                className={`relative flex h-[26px] w-[26px] items-center justify-center rounded-full border bg-[var(--ink)] font-mono text-[0.58rem] transition-all duration-300 ease-out ${running ? "pulse-dot" : ""}`}
                style={
                  running
                    ? {
                        borderColor: "var(--gold)",
                        color: "var(--gold)",
                        boxShadow: `0 0 18px rgba(201, 165, 106, 0.4)`,
                      }
                    : passed
                      ? { borderColor: "var(--teal)", color: "var(--teal-2)" }
                      : { borderColor: "var(--line)", color: "var(--mute)" }
                }
              >
                {passed ? "✓" : stage.step}
              </span>
            </div>
          );
        })}
      </div>
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {stages.map((item, i) => {
          const reached = active > i;
          const running = reached && active - 1 === i && !complete;
          const passed = reached && !running;
          return (
            <article
              key={item.step}
              className="transition-all duration-500 ease-out"
              style={
                reached
                  ? { opacity: 1, transform: "none" }
                  : { opacity: 0.25, transform: "translateY(10px)" }
              }
            >
              <p
                className="font-mono text-[0.7rem]"
                style={{
                  color: running
                    ? "var(--gold)"
                    : passed
                      ? "var(--teal-2)"
                      : "var(--mute)",
                }}
              >
                {item.step}
                {running && " · running"}
                {passed && " · done"}
              </p>
              <h3 className="display mt-3 text-2xl text-[var(--bone)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--mute)]">{item.copy}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}