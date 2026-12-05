// 2 = healthy, 1 = brief degradation — status-page style uptime bars.
const BARS: number[] = [2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2];

export function StatusStrip() {
  return (
    <section aria-label="System status" className="border-y border-[var(--line)] bg-[var(--ink-2)]/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <span
            className="pulse-dot dot"
            style={{ background: "var(--teal)", boxShadow: "0 0 10px var(--teal)" }}
          />
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-[var(--bone-dim)]">
            System status — all operational
          </span>
        </div>
        <div className="flex items-end gap-1" aria-hidden="true">
          {BARS.map((state, i) => (
            <span
              key={i}
              className="uptime-bar w-1.5 rounded-[1px]"
              style={{
                height: `${14 + (i % 3) * 4}px`,
                background: state === 2 ? "var(--teal)" : "var(--amber)",
                opacity: state === 2 ? 0.8 : 1,
                animationDelay: `${i * 45}ms`,
              }}
            />
          ))}
        </div>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--mute)]">
          90-day uptime · 99.98%
        </p>
      </div>
    </section>
  );
}