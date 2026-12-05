"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

// Same order as the page sections: 01 Impact → 02 Craft → 03 Work → 04 Stack → 05 Services → 08 Contact
const links = [
  { href: "#impact", label: "Impact" },
  { href: "#craft", label: "Craft" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const link of links) {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#0a0908]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="display grad-text text-xl font-semibold tracking-tight">HS</span>
          <span className="hidden text-[0.7rem] uppercase tracking-[0.28em] text-[var(--mute)] sm:inline">
            Platform · SRE
          </span>
        </a>

        <nav className="hidden items-center gap-5 sm:flex md:gap-8" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${active === link.href.slice(1) ? " active" : ""}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="rounded-sm border border-[var(--gold)]/40 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--ink)]"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="flex items-center justify-center rounded-sm border border-[var(--line)] p-2 text-[var(--bone)] transition hover:border-[var(--gold)]/50 hover:text-[var(--gold)] sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="flex flex-col border-t border-[var(--line)] px-6 pb-4 pt-2 sm:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link py-2.5${active === link.href.slice(1) ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="mt-2 rounded-sm border border-[var(--gold)]/40 px-3 py-1.5 text-center text-[0.68rem] uppercase tracking-[0.2em] text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--ink)]"
          >
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
