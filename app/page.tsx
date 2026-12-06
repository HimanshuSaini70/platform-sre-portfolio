import { BackToTop } from "@/components/back-to-top";
import { CopyEmail } from "@/components/copy-email";
import { IncidentChart } from "@/components/incident-chart";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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

function Tool({ label }: { label: string }) {
  const tool = getToolIcon(label);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-card px-3 py-1 text-[0.82rem] text-ink">
      {tool && <tool.Icon aria-hidden style={{ color: tool.color }} className="h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1fr] md:items-end md:gap-12">
      <h2 className="display text-[2.6rem] text-ink sm:text-6xl">{title}</h2>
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
        <section id="top" className="mx-auto max-w-6xl px-5 pb-10 pt-10 md:px-8 md:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-ok-soft px-3.5 py-1.5 text-sm font-medium text-ok">
            <span className="live-dot h-2 w-2 rounded-full bg-ok" />
            Open to platform roles and consulting work
          </p>

          <h1 className="display mt-8 max-w-5xl text-[3.6rem] text-ink sm:text-8xl lg:text-[8.5rem]">
            I keep production quiet.
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start">
            <div>
              <p className=" max-w-[38rem] text-lg leading-relaxed text-slate sm:text-xl">
                I&apos;m {profile.name}, a DevOps and SRE engineer. For three years I&apos;ve owned the
                whole path to production at Axis Bank and WizCommerce: clusters, pipelines,
                identity, cost and compliance. Then I answer the page when it breaks.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  Email me
                </a>
                <a href="#work" className="btn btn-ghost">
                  See case studies
                </a>
                <a href={profile.resume} download className="link ml-2 text-[0.95rem] text-ink">
                  Download résumé (PDF)
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-rule bg-card p-6" aria-label="At a glance">
              <dl className="space-y-5">
                <div>
                  <dt className="text-sm text-slate">Currently</dt>
                  <dd className="heading mt-1 text-xl text-ink">
                    {current.role}, {current.company}
                  </dd>
                  <dd className="text-sm text-slate">
                    {current.place}, {current.about}
                  </dd>
                </div>
                <div className="border-t border-rule pt-5">
                  <dt className="text-sm text-slate">Certified</dt>
                  {credentials.slice(0, 2).map((c) => (
                    <dd key={c} className="mt-1.5 flex items-start gap-2 text-[0.95rem] text-ink">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-shrink-0 text-ok" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {c}
                    </dd>
                  ))}
                </div>
              </dl>
            </aside>
          </div>

          <div className="mt-14">
            <IncidentChart />
          </div>
        </section>

        {/* ---------------- Impact ---------------- */}
        <section id="impact" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Results from production"
            intro="Measured on real banking and SaaS systems, not in a lab."
          />
          <ul className="mt-12 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <li
                key={m.label}
                className={`border-b border-rule py-7 sm:px-6 ${i % 2 === 0 ? "sm:pl-0" : "sm:border-l"} lg:border-b-0 ${i > 0 ? "lg:border-l" : ""} lg:pl-6 ${i === 0 ? "lg:!pl-0" : ""}`}
              >
                <p className="display num text-5xl text-ink md:text-6xl">{m.value}</p>
                <p className="mt-1 text-sm text-slate">{m.unit}</p>
                <p className="heading mt-5 text-lg text-ink">{m.label}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{m.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------------- Process (a real sequence, so it is numbered) ---------------- */}
        <section id="craft" className="bg-paper-2">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <SectionHead
              title="How I work"
              intro="One person from design to the 2 a.m. page. The engineer who writes the Helm chart is the one who gets paged for it."
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ownership.map((s, i) => (
                <li key={s.step} className="relative rounded-3xl bg-card p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">
                    {i + 1}
                  </span>
                  <h3 className="heading mt-6 text-2xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{s.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Work ---------------- */}
        <section id="work" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Selected work"
            intro="Two production roles and two lab builds. What the problem was, what I changed, and what it did."
          />
          <div className="mt-14 space-y-6">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                id={study.id}
                className="grid gap-8 rounded-3xl border border-rule bg-card p-6 sm:p-9 lg:grid-cols-[1fr_1.35fr] lg:gap-14"
              >
                <div>
                  <p className="text-[0.95rem] text-slate">
                    <span className="font-semibold text-ink">{study.org}</span>, {study.period}
                  </p>
                  <h3 className="heading mt-3 text-3xl text-ink md:text-[2.4rem]">{study.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate">{study.lede}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                    {study.impact.map((i) => (
                      <div key={i.note}>
                        <dt className="display num text-4xl text-ok">{i.stat}</dt>
                        <dd className="mt-1.5 text-sm leading-snug text-slate">{i.note}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex flex-col justify-between gap-8 lg:border-l lg:border-rule lg:pl-14">
                  <div className="space-y-4 text-[1.02rem] leading-[1.7] text-ink/85">
                    {study.narrative.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div>
                    <p className="sr-only">Tools used</p>
                    <div className="flex flex-wrap gap-2">
                      {study.stack.map((tag) => (
                        <Tool key={tag} label={tag} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- Stack ---------------- */}
        <section id="stack" className="border-y border-rule bg-card">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <SectionHead title="Tools I use every week" />
            <dl className="mt-12">
              {stack.map((group) => (
                <div
                  key={group.group}
                  className="grid gap-3 border-t border-rule py-6 md:grid-cols-[14rem_1fr] md:gap-8"
                >
                  <dt className="heading text-xl text-ink">{group.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Tool key={`${group.group}-${item}`} label={item} />
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionHead
            title="Work with me"
            intro="Fixed-scope projects or a monthly retainer, for teams that need a senior owner for their platform."
          />
          <div className="mt-14 grid gap-x-14 sm:grid-cols-2">
            {services.map((s) => (
              <article key={s.title} className="border-t border-rule py-8">
                <h3 className="heading text-2xl text-ink">{s.title}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-slate">{s.copy}</p>
                <ul className="mt-5 space-y-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[0.95rem] text-ink">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-ok" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-start gap-5 rounded-3xl bg-ok-soft p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <p className="heading max-w-xl text-2xl text-ink">
              Have a platform problem that needs an owner, not another vendor call?
            </p>
            <a href="#contact" className="btn btn-primary flex-shrink-0">
              Tell me about it
            </a>
          </div>
        </section>

        {/* ---------------- About: experience + credentials ---------------- */}
        <section id="about" className="border-t border-rule">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
            <div>
              <h2 className="display text-[2.6rem] text-ink sm:text-6xl">Experience</h2>
              <ol className="relative mt-10 space-y-10 border-l-2 border-rule pl-8">
                {experience.map((job, i) => (
                  <li key={job.company} className="relative">
                    <span
                      className={`absolute -left-[2.45rem] top-1.5 h-4 w-4 rounded-full border-[3px] border-paper ${
                        i === 0 ? "bg-ok" : "bg-slate"
                      }`}
                      aria-hidden="true"
                    />
                    <p className="text-sm text-slate num">{job.dates}</p>
                    <h3 className="heading mt-1 text-3xl text-ink">{job.company}</h3>
                    <p className="mt-1 text-ink">{job.role}</p>
                    <p className="mt-1 text-[0.95rem] text-slate">
                      {job.place}. {job.about}.
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="display text-[2.6rem] text-ink sm:text-6xl">Credentials</h2>
              <ul className="mt-10 space-y-3">
                {credentials.map((c) => (
                  <li key={c} className="rounded-2xl border border-rule bg-card px-5 py-4 text-ink">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
            <h2 className="display max-w-4xl text-[3rem] sm:text-7xl lg:text-[6.5rem]">
              Noisy platform? Let&apos;s make it quiet.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              Tell me what keeps paging your team. I usually reply within a day.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="heading break-all text-2xl text-white underline decoration-white/30 decoration-2 underline-offset-[0.25em] transition hover:decoration-[#5fd3a5] sm:text-4xl"
              >
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
              {[
                { label: "Phone", value: profile.phone, href: "tel:+917000533408" },
                { label: "LinkedIn", value: "himanshusaini70", href: profile.linkedin, external: true },
                { label: "GitHub", value: "HimanshuSaini70", href: profile.github, external: true },
                { label: "Résumé", value: "Download PDF", href: profile.resume, download: true },
              ].map((l) => (
                <li key={l.label} className="bg-ink">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    {...(l.download ? { download: true } : {})}
                    className="block h-full p-5 transition hover:bg-ink-2"
                  >
                    <span className="block text-sm text-white/55">{l.label}</span>
                    <span className="mt-1 block text-white">{l.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
