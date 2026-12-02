"use client";

import React, { useEffect, useRef, useState } from "react";

interface ProofStat {
  id: string;
  rawValue: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  description: string;
  pendingNote?: string;
}

const PROOF_STATS: ProofStat[] = [
  {
    id: "systems-implemented",
    rawValue: "15–20",
    description: "Business systems implemented across sales, service, HR & finance.",
    pendingNote: "Pending exact figure confirmation",
  },
  {
    id: "the-ly-leads",
    rawValue: "+340%",
    numericTarget: 340,
    prefix: "+",
    suffix: "%",
    decimals: 0,
    description: "Qualified international leads driven (The Ly case study).",
  },
  {
    id: "course-proxy-engagement",
    rawValue: "2.8x",
    numericTarget: 2.8,
    suffix: "x",
    decimals: 1,
    description: "Student engagement lift achieved (Course Proxy case study).",
  },
];

function AnimatedStatValue({
  stat,
  inView,
}: {
  stat: ProofStat;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(stat.rawValue);

  useEffect(() => {
    if (!inView || stat.numericTarget === undefined) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(stat.rawValue);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();
    const target = stat.numericTarget;
    const decimals = stat.decimals ?? 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      setDisplay(`${stat.prefix ?? ""}${formatted}${stat.suffix ?? ""}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.rawValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, stat]);

  return <span>{display}</span>;
}

export function ProofNumbers() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proof-numbers"
      className="relative bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-label="Verified Proof Numbers"
    >
      {/* Horizontal Illuminated Light-Beam Effect Behind Cards */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-44 sm:h-52 opacity-55 blur-2xl"
        style={{
          background:
            "linear-gradient(90deg, rgba(56,189,248,0.18) 0%, rgba(203,252,107,0.22) 35%, rgba(59,130,246,0.28) 68%, rgba(56,189,248,0.12) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px opacity-45"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(147,197,253,0.65) 25%, rgba(203,252,107,0.55) 55%, rgba(96,165,250,0.45) 85%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10" data-cx-reveal>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PROOF_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl bg-[#221A16]/80 backdrop-blur-md border border-white/10 p-7 sm:p-8 min-h-[210px] sm:min-h-[235px] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-[#CBFC6B]/35 transition-colors"
            >
              <div className="text-4xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[-0.03em] text-[#FAF5F0] tabular-nums leading-none">
                <AnimatedStatValue stat={stat} inView={inView} />
              </div>

              <div className="mt-12">
                <p className="text-sm text-[#B8ABA3] leading-relaxed">
                  {stat.description}
                </p>
                {stat.pendingNote && (
                  <span className="inline-block mt-2 text-[10px] uppercase tracking-wider text-white/40">
                    {stat.pendingNote}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

