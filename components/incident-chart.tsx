// The one bold moment on the page: an on-call night drawn as a p99 latency
// trace. Noisy before, one incident, a fast rollback, then quiet.

const W = 1200;
const H = 300;
const STEP = 6;

// Deterministic PRNG so server and client render the same path.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const INCIDENT_START = 423; // 02:14 on a 22:00 → 10:00 axis (100px per hour)
const RESOLVED = 452; // 02:31

function buildPath() {
  const rand = mulberry32(7);
  const pts: [number, number][] = [];
  for (let x = 0; x <= W; x += STEP) {
    const n = rand() - 0.5;
    let y: number;
    if (x < INCIDENT_START) {
      // Before: a noisy, occasionally twitchy service.
      const twitch = rand() > 0.9 ? -28 * rand() : 0;
      y = 214 + n * 26 + twitch;
    } else if (x < INCIDENT_START + 14) {
      const t = (x - INCIDENT_START) / 14;
      y = 214 - t * 176 + n * 8;
    } else if (x < RESOLVED) {
      y = 40 + n * 22;
    } else if (x < RESOLVED + 40) {
      const t = (x - RESOLVED) / 40;
      const ease = 1 - Math.pow(1 - t, 3);
      y = 40 + ease * 186 + n * 8;
    } else {
      // After: quiet.
      y = 228 + n * 7;
    }
    pts.push([x, Math.round(y * 10) / 10]);
  }
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
}

const LINE = buildPath();
const HOURS = ["22:00", "00:00", "02:00", "04:00", "06:00", "08:00", "10:00"];
const pct = (x: number) => `${(x / W) * 100}%`;

export function IncidentChart() {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-rule bg-card p-5 shadow-[0_30px_60px_-40px_rgba(37,99,235,0.45)] sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="heading flex items-center gap-3 text-lg text-ink sm:text-xl">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          A night on call, as a latency graph
        </span>
        <span className="text-sm text-slate">p99 latency of a core API (illustrative)</span>
      </figcaption>

      <div className="relative mt-6 h-[210px] sm:h-[280px]">
        {/* SLO threshold */}
        <div
          className="absolute inset-x-0 border-t border-dashed border-rule"
          style={{ top: `${(150 / H) * 100}%` }}
          aria-hidden="true"
        >
          <span className="absolute -top-6 left-0 font-mono text-[0.7rem] text-slate">
            SLO 800 ms
          </span>
        </div>

        {/* Incident window */}
        <div
          className="chart-fade absolute inset-y-0 bg-incident/10"
          style={{
            left: pct(INCIDENT_START),
            width: pct(RESOLVED - INCIDENT_START + 30),
            animationDelay: "1.2s",
          }}
          aria-hidden="true"
        />

        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="chart-reveal absolute inset-0 h-full w-full overflow-visible"
          role="img"
          aria-label="Latency is noisy until 02:14, spikes during an incident, recovers by 02:31 after a rollback, and stays flat afterwards."
        >
          <defs>
            <linearGradient id="trace" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" style={{ stopColor: "var(--slate)" }} />
              <stop offset={INCIDENT_START / W - 0.01} style={{ stopColor: "var(--slate)" }} />
              <stop offset={INCIDENT_START / W} style={{ stopColor: "var(--incident)" }} />
              <stop offset={(RESOLVED + 30) / W} style={{ stopColor: "var(--incident)" }} />
              <stop offset={(RESOLVED + 44) / W} style={{ stopColor: "var(--ok)" }} />
              <stop offset="1" style={{ stopColor: "var(--ok)" }} />
            </linearGradient>
          </defs>
          <path
            d={LINE}
            fill="none"
            stroke="url(#trace)"
            strokeWidth={2.25}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Annotations */}
        <div
          className="chart-fade absolute top-0 hidden sm:block"
          style={{ left: pct(INCIDENT_START), animationDelay: "1.15s" }}
        >
          <div className="-translate-x-full pr-3 text-right">
            <p className="font-mono text-[0.72rem] text-incident">02:14</p>
            <p className="text-sm font-medium text-ink">Paged: p99 at 4.8 s</p>
          </div>
        </div>
        <div
          className="chart-fade absolute top-[38%]"
          style={{ left: pct(RESOLVED + 40), animationDelay: "1.5s" }}
        >
          <div className="pl-3">
            <p className="font-mono text-[0.72rem] text-ok">02:31</p>
            <p className="text-sm font-medium text-ink">Rolled back with Argo CD</p>
          </div>
        </div>
        <div
          className="chart-fade absolute bottom-[30%] right-0 hidden md:block"
          style={{ animationDelay: "2.6s" }}
        >
          <p className="flex items-center gap-2 text-sm text-ok">
            <span className="live-dot h-2 w-2 rounded-full bg-ok" />
            Quiet since
          </p>
        </div>
      </div>

      <div className="relative mt-3 h-5 font-mono text-[0.68rem] text-slate" aria-hidden="true">
        {HOURS.map((h, i) => (
          <span
            key={h}
            className={`absolute ${i % 2 ? "hidden sm:block" : ""}`}
            style={{
              left: `${(i / (HOURS.length - 1)) * 100}%`,
              transform: i === 0 ? "none" : i === HOURS.length - 1 ? "translateX(-100%)" : "translateX(-50%)",
            }}
          >
            {h}
          </span>
        ))}
      </div>
    </figure>
  );
}
