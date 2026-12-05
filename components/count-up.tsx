"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1400;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function format(n: number, decimals: number, grouped: boolean) {
  const fixed = n.toFixed(decimals);
  if (!grouped) return fixed;
  const [int, dec] = fixed.split(".");
  const g = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return dec ? `${g}.${dec}` : g;
}

// Animates the numeric part of strings like "$4,000", "40%", "99.9%" —
// prefix, decimals, and thousands separators are preserved from the source.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^\d]*)(\d[\d,.]*)([^\d]*)$/);
    if (!match) return;
    const [, prefix, rawNum, suffix] = match;
    const target = parseFloat(rawNum.replace(/,/g, ""));
    if (Number.isNaN(target)) return;
    const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0;
    const grouped = rawNum.includes(",");

    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setDisplay(`${prefix}${format(target * easeOut(t), decimals, grouped)}${suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}