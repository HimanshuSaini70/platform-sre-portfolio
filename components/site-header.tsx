"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";
import { openCommandPalette } from "@/components/command-palette";
import { LuSearch } from "react-icons/lu";

const links = [
  { href: "#work", label: "Work" },
  { href: "#ai", label: "AI" },
  { href: "#craft", label: "Process" },
  { href: "#stack", label: "Stack" },
  { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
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
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled || open
          ? "border-b border-rule bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Himanshu Saini, back to top">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--green)] via-[var(--cyan)] to-[var(--blue)] text-[0.8rem] font-bold text-white shadow-md transition-transform group-hover:scale-105">
            HS
          </span>
          <span className="heading text-[1.05rem] text-ink">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${active === link.href.slice(1) ? " active" : ""}`}
              aria-current={active === link.href.slice(1) ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center gap-2 rounded-full border border-rule py-1.5 pl-3 pr-1.5 text-sm text-slate transition hover:border-ink hover:text-ink"
            aria-label="Open command palette"
          >
            <LuSearch aria-hidden className="h-4 w-4" />
            Search
            <kbd>⌘K</kbd>
          </button>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open command palette"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink transition hover:border-ink"
        >
          <LuSearch className="h-[18px] w-[18px]" />
        </button>
        <ThemeToggle />
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink transition hover:border-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="border-t border-rule px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="heading flex items-center justify-between border-b border-rule py-3.5 text-2xl text-ink"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  {active === link.href.slice(1) && <span className="h-2 w-2 rounded-full bg-ok" />}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download className="btn btn-primary mt-5 w-full justify-center">
            Download résumé
          </a>
        </nav>
      )}
    </header>
  );
}
