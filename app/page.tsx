import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  LuActivity,
  LuArrowUpRight,
  LuBoxes,
  LuBot,
  LuBriefcase,
  LuKeyRound,
  LuMessageSquareText,
  LuCircleCheck,
  LuCloud,
  LuDownload,
  LuDraftingCompass,
  LuEye,
  LuFileCode,
  LuGauge,
  LuGitBranch,
  LuGithub,
  LuGraduationCap,
  LuHeartPulse,
  LuLandmark,
  LuLinkedin,
  LuLock,
  LuMail,
  LuNetwork,
  LuPhone,
  LuPiggyBank,
  LuRocket,
  LuServer,
  LuShieldCheck,
  LuShoppingCart,
  LuSiren,
  LuTimer,
  LuWorkflow,
} from "react-icons/lu";
import { SiGooglecloud } from "react-icons/si";
import { AiAssistant } from "@/components/ai-assistant";
import { AskButton } from "@/components/ask-button";
import { CommandPalette } from "@/components/command-palette";
import { Terminal } from "@/components/terminal";
import { CopyEmail } from "@/components/copy-email";
import { IncidentChart } from "@/components/incident-chart";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ToolMarquee } from "@/components/tool-marquee";
import { getToolIcon } from "@/lib/tool-icons";
import {
  caseStudies,
  credentials,
  experience,
  metrics,
  ownership,
  profile,
  services,
  stack,
} from "@/lib/content";

type Accent = { icon: IconType; color: string };

const metricAccents: Accent[] = [
  { icon: LuPiggyBank, color: "var(--green)" },
  { icon: LuTimer, color: "var(--orange)" },
  { icon: LuRocket, color: "var(--violet)" },
  { icon: LuActivity, color: "var(--cyan)" },
];

const stepAccents: Accent[] = [
  { icon: LuDraftingCompass, color: "var(--blue)" },
  { icon: LuWorkflow, color: "var(--violet)" },
  { icon: LuShieldCheck, color: "var(--green)" },
  { icon: LuHeartPulse, color: "var(--orange)" },
];

const studyAccents: Record<string, Accent> = {
  axis: { icon: LuLandmark, color: "var(--pink)" },
  wiz: { icon: LuShoppingCart, color: "var(--blue)" },
  "zero-trust": { icon: LuNetwork, color: "var(--cyan)" },
  "mern-aws": { icon: LuCloud, color: "var(--orange)" },
};

const stackAccents: Record<string, Accent> = {
  Cloud: { icon: LuCloud, color: "var(--blue)" },
  Platform: { icon: LuBoxes, color: "var(--cyan)" },
  Delivery: { icon: LuGitBranch, color: "var(--violet)" },
  "IaC & secrets": { icon: LuFileCode, color: "var(--orange)" },
  Observe: { icon: LuEye, color: "var(--green)" },
  Security: { icon: LuLock, color: "var(--pink)" },
};

const serviceAccents: Accent[] = [
  { icon: LuServer, color: "var(--blue)" },
  { icon: LuWorkflow, color: "var(--violet)" },
  { icon: LuPiggyBank, color: "var(--green)" },
  { icon: LuGauge, color: "var(--orange)" },
  { icon: LuShieldCheck, color: "var(--pink)" },
  { icon: LuSiren, color: "var(--cyan)" },
];

const credentialIcons: Accent[] = [
  { icon: FaAws, color: "#FF9900" },
  { icon: SiGooglecloud, color: "#4285F4" },
  { icon: LuGraduationCap, color: "var(--violet)" },
];

const tone = (color: string) => ({ "--tile": color }) as CSSProperties;

function Tile({ accent, size = "md" }: { accent: Accent; size?: "sm" | "md" | "lg" }) {
  const box = size === "sm" ? "h-9 w-9 !rounded-xl" : size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const ico = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-7 w-7" : "h-5 w-5";
  return (
    <span className={`tile ${box}`} style={tone(accent.color)} aria-hidden="true">
      <accent.icon className={ico} />
    </span>
  );
}

function Tool({ label }: { label: string }) {
  const tool = getToolIcon(label);
  return (
    <span
      className="chip inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.82rem] text-ink"
      style={tool ? ({ "--chip": tool.color } as CSSProperties) : undefined}
    >
      {tool && <tool.Icon aria-hidden style={{ color: tool.color }} className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

function SectionHead({
  title,
  intro,
  accent,
}: {
  title: ReactNode;
  intro?: string;
  accent: Accent;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
      <div>
        <Tile accent={accent} size="lg" />
        <h2 className="display mt-6 text-[2.6rem] text-ink sm:text-6xl">{title}</h2>
      </div>
      {intro && <p className="max-w-md text-lg leading-relaxed text-slate">{intro}</p>}
    </div>
  );
}

export default function Home() {
  const [current] = experience;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* ---------------- Hero ---------------- */}
        <section id="top" className="relative isolate overflow-hidden">
          <div className="dot-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
          <div className="glow -z-10 h-[420px] w-[420px] bg-[var(--green)]" style={{ left: "-8%", top: "-10%" }} />
          <div className="glow -z-10 h-[460px] w-[460px] bg-[var(--blue)]" style={{ right: "-10%", top: "5%" }} />
          <div className="glow -z-10 h-[360px] w-[360px] bg-[var(--violet)]" style={{ right: "25%", top: "45%" }} />

          <div className="mx-auto max-w-6xl px-5 pb-10 pt-10 md:px-8 md:pt-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--ok)_30%,transparent)] bg-ok-soft px-3.5 py-1.5 text-sm font-medium text-ok">
              <span className="live-dot h-2 w-2 rounded-full bg-ok" />
              Open to platform roles and consulting work
            </p>

            <h1 className="display mt-8 max-w-5xl text-[3.6rem] text-ink sm:text-8xl lg:text-[8.5rem]">
              I keep production <span className="grad-text">quiet.</span>
            </h1>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start">
              <div>
                <p className="max-w-[38rem] text-lg leading-relaxed text-slate sm:text-xl">
                  I&apos;m {profile.name}, a DevOps and SRE engineer. For three years I&apos;ve owned
                  the whole path to production at Axis Bank and WizCommerce: clusters, pipelines,
                  identity, cost and compliance. Then I answer the page when it breaks.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary">
                    <LuMail aria-hidden className="h-4 w-4" />
                    Email me
                  </a>
                  <a href="#work" className="btn btn-ghost">
                    See case studies
                  </a>
                  <a href={profile.resume} download className="link ml-2 inline-flex items-center gap-1.5 text-[0.95rem] text-ink">
                    <LuDownload aria-hidden className="h-4 w-4" />
                    Résumé (PDF)
                  </a>
                </div>
                <p className="mt-6 hidden items-center gap-2 text-sm text-slate sm:flex">
                  Tip: press <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd> to search, jump anywhere, or ask a question.
                </p>
              </div>

              <aside className="rounded-3xl border border-rule bg-card/80 p-6 backdrop-blur" aria-label="At a glance">
                <dl className="space-y-5">
                  <div className="flex gap-4">
                    <Tile accent={{ icon: LuBriefcase, color: "var(--blue)" }} size="sm" />
                    <div>
                      <dt className="text-sm text-slate">Currently</dt>
                      <dd className="heading mt-0.5 text-lg text-ink">
                        {current.role}, {current.company}
                      </dd>
                      <dd className="text-sm text-slate">
                        {current.place}, {current.about}
                      </dd>
                    </div>
                  </div>
                  <div className="border-t border-rule pt-5">
                    <dt className="sr-only">Certified</dt>
                    {credentials.slice(0, 2).map((c, i) => {
                      const a = credentialIcons[i];
                      return (
                        <dd key={c} className="mt-2.5 flex items-center gap-3 text-[0.95rem] text-ink first:mt-0">
                          <a.icon aria-hidden className="h-5 w-5 flex-shrink-0" style={{ color: a.color }} />
                          {c}
                        </dd>
                      );
                    })}
                  </div>
                </dl>
              </aside>
            </div>

            <div className="mt-14">
              <IncidentChart />
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-5 pb-6 md:px-8">
            <ToolMarquee />
          </div>
        </section>

        {/* ---------------- Impact ---------------- */}
        <section id="impact" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Results from production"
            intro="Measured on real banking and SaaS systems, not in a lab."
            accent={{ icon: LuGauge, color: "var(--green)" }}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => {
              const a = metricAccents[i % metricAccents.length];
              return (
                <li key={m.label} className="accent-card rounded-3xl border border-rule bg-card p-6" style={tone(a.color)}>
                  <Tile accent={a} />
                  <p className="display num mt-6 text-5xl" style={{ color: a.color }}>
                    {m.value}
                  </p>
                  <p className="mt-1 text-sm text-slate">{m.unit}</p>
                  <p className="heading mt-4 text-lg text-ink">{m.label}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{m.detail}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ---------------- AI in operations + terminal ---------------- */}
        <section id="ai" className="relative isolate overflow-hidden bg-contrast text-white">
          <div className="glow -z-10 h-[460px] w-[460px] bg-[#7c3aed]" style={{ left: "-10%", top: "-10%" }} />
          <div className="glow -z-10 h-[420px] w-[420px] bg-[#0891b2]" style={{ right: "-8%", bottom: "-15%" }} />
          <div className="dot-grid absolute inset-0 -z-10 opacity-40 [--dots:rgba(255,255,255,0.07)]" />
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <span className="ai-fab inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white" aria-hidden="true">
                <LuBot className="h-7 w-7" />
              </span>
              <h2 className="display mt-6 text-[2.6rem] sm:text-6xl">
                AI in my{" "}
                <span className="bg-gradient-to-r from-[#34d399] via-[#22d3ee] to-[#a78bfa] bg-clip-text text-transparent">operations</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
                AI makes diagnosis faster. Guardrails keep it from becoming the next incident. I treat an LLM like any
                other workload: least privilege, audited access, and no new blast radius.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  { icon: LuBot, color: "#a78bfa", title: "MCP-powered troubleshooting", copy: "At WizCommerce, LLM assistants read cluster and monitoring state through MCP servers, so on-call gets answers in seconds instead of hunting dashboards." },
                  { icon: LuKeyRound, color: "#34d399", title: "Read-only by design", copy: "Agents run on scoped, read-only credentials. They can explain the outage, but they can't cause one." },
                  { icon: LuMessageSquareText, color: "#22d3ee", title: "Try it on this page", copy: "The assistant and terminal here run entirely in your browser, with no paid API and no data sent anywhere. On Chrome with built-in AI, the assistant uses the on-device Gemini Nano model." },
                ].map((p) => (
                  <li key={p.title} className="flex gap-4">
                    <span className="tile h-11 w-11" style={tone(p.color)} aria-hidden="true">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="heading text-lg">{p.title}</h3>
                      <p className="mt-1 leading-relaxed text-white/65">{p.copy}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <AskButton />
              </div>
            </div>
            <Terminal />
          </div>
        </section>

        {/* ---------------- Process ---------------- */}
        <section id="craft" className="relative isolate overflow-hidden bg-paper-2">
          <div className="dot-grid absolute inset-0 -z-10 opacity-70" />
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <SectionHead
              title="How I work"
              intro="One person from design to the 2 a.m. page. The engineer who writes the Helm chart is the one who gets paged for it."
              accent={{ icon: LuWorkflow, color: "var(--violet)" }}
            />
            <div className="relative mt-14">
            <div
              className="absolute left-[12%] right-[12%] top-[3.1rem] hidden h-[3px] rounded-full lg:block"
              style={{ background: "linear-gradient(90deg, var(--blue), var(--violet), var(--green), var(--orange))", opacity: 0.5 }}
              aria-hidden="true"
            />
            <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ownership.map((s, i) => {
                const a = stepAccents[i % stepAccents.length];
                return (
                  <li key={s.step} className="accent-card relative rounded-3xl border border-rule bg-card p-6" style={tone(a.color)}>
                    <div className="flex items-center justify-between">
                      <Tile accent={a} size="lg" />
                      <span className="num font-mono text-sm" style={{ color: a.color }}>
                        Step {i + 1}
                      </span>
                    </div>
                    <h3 className="heading mt-6 text-2xl text-ink">{s.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{s.copy}</p>
                  </li>
                );
              })}
            </ol>
            </div>
          </div>
        </section>

        {/* ---------------- Work ---------------- */}
        <section id="work" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Selected work"
            intro="Two production roles and two lab builds. What the problem was, what I changed, and what it did."
            accent={{ icon: LuRocket, color: "var(--blue)" }}
          />
          <div className="mt-14 space-y-6">
            {caseStudies.map((study) => {
              const a = studyAccents[study.id] ?? { icon: LuServer, color: "var(--blue)" };
              return (
                <article
                  key={study.id}
                  id={study.id}
                  style={tone(a.color)}
                  className="accent-card grid gap-8 rounded-3xl border border-rule bg-card p-6 sm:p-9 lg:grid-cols-[1fr_1.35fr] lg:gap-14"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <Tile accent={a} />
                      <p className="text-[0.95rem] text-slate">
                        <span className="font-semibold text-ink">{study.org}</span>, {study.period}
                      </p>
                    </div>
                    <h3 className="heading mt-5 text-3xl text-ink md:text-[2.4rem]">{study.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-slate">{study.lede}</p>
                    <dl className="mt-8 grid grid-cols-2 gap-3">
                      {study.impact.map((i) => (
                        <div
                          key={i.note}
                          className="rounded-2xl p-4"
                          style={{ background: `color-mix(in srgb, ${a.color} 8%, transparent)` }}
                        >
                          <dt className="display num text-3xl" style={{ color: a.color }}>
                            {i.stat}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-snug text-slate">{i.note}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex flex-col justify-between gap-8 lg:border-l lg:border-rule lg:pl-14">
                    <ul className="space-y-4 text-[1.02rem] leading-[1.7] text-ink/85">
                      {study.narrative.map((p) => (
                        <li key={p} className="flex gap-3">
                          <LuCircleCheck aria-hidden className="mt-1.5 h-4 w-4 flex-shrink-0" style={{ color: a.color }} />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div>
                      <p className="sr-only">Tools used</p>
                      <div className="flex flex-wrap gap-2">
                        {study.stack.map((tag) => (
                          <Tool key={tag} label={tag} />
                        ))}
                      </div>
                      {"repo" in study && study.repo && (
                        <a
                          href={study.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 text-[0.95rem] font-medium transition hover:underline"
                          style={{ color: a.color }}
                        >
                          <LuGithub aria-hidden className="h-4 w-4" />
                          View the code on GitHub
                          <LuArrowUpRight aria-hidden className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------------- Stack ---------------- */}
        <section id="stack" className="relative isolate overflow-hidden border-y border-rule bg-paper-2">
          <div className="dot-grid absolute inset-0 -z-10 opacity-70" />
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <SectionHead
              title="Tools I use every week"
              intro="Cloud, containers, delivery, IaC, observability and security: the full toolchain behind the results."
              accent={{ icon: LuBoxes, color: "var(--cyan)" }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stack.map((group) => {
                const a = stackAccents[group.group] ?? { icon: LuBoxes, color: "var(--cyan)" };
                return (
                  <article key={group.group} className="accent-card rounded-3xl border border-rule bg-card p-6" style={tone(a.color)}>
                    <div className="flex items-center gap-3">
                      <Tile accent={a} size="sm" />
                      <h3 className="heading text-xl text-ink">{group.group}</h3>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Tool key={`${group.group}-${item}`} label={item} />
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Work with me"
            intro="Fixed-scope projects or a monthly retainer, for teams that need a senior owner for their platform."
            accent={{ icon: LuBriefcase, color: "var(--orange)" }}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const a = serviceAccents[i % serviceAccents.length];
              return (
                <article key={s.title} className="accent-card flex flex-col rounded-3xl border border-rule bg-card p-6" style={tone(a.color)}>
                  <Tile accent={a} />
                  <h3 className="heading mt-5 text-[1.4rem] text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate">{s.copy}</p>
                  <ul className="mt-5 space-y-2 border-t border-rule pt-4">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-[0.95rem] text-ink">
                        <LuCircleCheck aria-hidden className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: a.color }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <div
            className="mt-6 flex flex-col items-start gap-5 rounded-3xl p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9"
            style={{ background: "linear-gradient(110deg, #047857, #0e7490 45%, #1d4ed8 80%, #6d28d9)" }}
          >
            <p className="heading max-w-xl text-2xl">
              Have a platform problem that needs an owner, not another vendor call?
            </p>
            <a href="#contact" className="btn flex-shrink-0 bg-white text-[#0b1324] hover:bg-white/90">
              Tell me about it
              <LuArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className="border-t border-rule">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
            <div>
              <Tile accent={{ icon: LuBriefcase, color: "var(--blue)" }} size="lg" />
              <h2 className="display mt-6 text-[2.6rem] text-ink sm:text-6xl">Experience</h2>
              <ol className="relative mt-10 space-y-10 border-l-2 border-rule pl-8">
                {experience.map((job, i) => (
                  <li key={job.company} className="relative">
                    <span
                      className={`absolute -left-[2.45rem] top-1.5 h-4 w-4 rounded-full border-[3px] border-paper ${
                        i === 0 ? "bg-ok" : "bg-[var(--pink)]"
                      }`}
                      aria-hidden="true"
                    />
                    <p className="num text-sm text-slate">{job.dates}</p>
                    <h3 className="heading mt-1 text-3xl text-ink">{job.company}</h3>
                    <p className="mt-1 font-medium" style={{ color: i === 0 ? "var(--ok)" : "var(--pink)" }}>
                      {job.role}
                    </p>
                    <p className="mt-1 text-[0.95rem] text-slate">
                      {job.place}. {job.about}.
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Tile accent={{ icon: LuShieldCheck, color: "var(--violet)" }} size="lg" />
              <h2 className="display mt-6 text-[2.6rem] text-ink sm:text-6xl">Credentials</h2>
              <ul className="mt-10 space-y-3">
                {credentials.map((c, i) => {
                  const a = credentialIcons[i % credentialIcons.length];
                  return (
                    <li key={c} className="flex items-center gap-4 rounded-2xl border border-rule bg-card px-5 py-4 text-ink">
                      <Tile accent={a} size="sm" />
                      {c}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="relative isolate overflow-hidden bg-contrast text-white">
          <div className="glow -z-10 h-[420px] w-[420px] bg-[#10b981]" style={{ left: "-6%", bottom: "-20%" }} />
          <div className="glow -z-10 h-[420px] w-[420px] bg-[#6366f1]" style={{ right: "-6%", top: "-20%" }} />
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
            <h2 className="display max-w-4xl text-[3rem] sm:text-7xl lg:text-[6.5rem]">
              Noisy platform? Let&apos;s make it{" "}
              <span className="bg-gradient-to-r from-[#34d399] via-[#22d3ee] to-[#818cf8] bg-clip-text text-transparent">
                quiet.
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              Tell me what keeps paging your team. I usually reply within a day.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="heading break-all text-2xl text-white underline decoration-white/30 decoration-2 underline-offset-[0.25em] transition hover:decoration-[#34d399] sm:text-4xl"
              >
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Phone", value: profile.phone, href: "tel:+917000533408", icon: LuPhone, color: "#34d399" },
                { label: "LinkedIn", value: "himanshusaini70", href: profile.linkedin, external: true, icon: LuLinkedin, color: "#60a5fa" },
                { label: "GitHub", value: "HimanshuSaini70", href: profile.github, external: true, icon: LuGithub, color: "#c4b5fd" },
                { label: "Résumé", value: "Download PDF", href: profile.resume, download: true, icon: LuDownload, color: "#fbbf24" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    {...(l.download ? { download: true } : {})}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/30 hover:bg-white/[0.08]"
                  >
                    <span className="tile h-11 w-11" style={tone(l.color)} aria-hidden="true">
                      <l.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/55">{l.label}</span>
                      <span className="mt-0.5 block text-white">{l.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <AiAssistant />
      <CommandPalette />
    </>
  );
}
