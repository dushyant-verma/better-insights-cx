"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type GsapLike = {
  registerPlugin?: (...args: unknown[]) => void;
  context?: (fn: () => void, scope?: Element | null) => { revert: () => void };
  fromTo: (
    targets: Element | Element[] | NodeListOf<Element>,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>
  ) => unknown;
  to: (targets: Element | Element[] | NodeListOf<Element>, vars: Record<string, unknown>) => unknown;
  ticker?: {
    add: (cb: (time: number) => void) => void;
    remove: (cb: (time: number) => void) => void;
    lagSmoothing: (val: number) => void;
  };
};

type SplitTextStatic = {
  create: (
    target: Element | string,
    vars: Record<string, unknown>
  ) => {
    lines?: Element[];
    words?: Element[];
    chars?: Element[];
    revert: () => void;
  };
};

type ScrollTriggerStatic = {
  update: () => void;
  refresh: () => void;
  getAll: () => Array<{ kill: () => void }>;
};

type LenisInstance = {
  on: (event: string, cb: () => void) => void;
  raf: (time: number) => void;
  stop?: () => void;
  start?: () => void;
  destroy: () => void;
};

type LenisConstructor = new (opts?: Record<string, unknown>) => LenisInstance;

function getAnimationGlobals() {
  if (typeof window === "undefined") return {};
  const win = window as unknown as {
    gsap?: GsapLike;
    ScrollTrigger?: ScrollTriggerStatic;
    SplitText?: SplitTextStatic;
    Lenis?: LenisConstructor;
  };
  return {
    gsap: win.gsap,
    ScrollTrigger: win.ScrollTrigger,
    SplitText: win.SplitText,
    Lenis: win.Lenis,
  };
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ============================================================================
   Reusable Typography Components
   ============================================================================ */

export function SplitHeadline({
  children,
  className = "",
  as: Tag = "h2",
  delay = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  delay?: number;
  id?: string;
}) {
  return (
    <Tag id={id} data-cx-split-lines="true" data-cx-delay={delay} className={className}>
      {children}
    </Tag>
  );
}

export function LineReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div data-cx-split-lines="true" data-cx-delay={delay} className={className}>
      {children}
    </div>
  );
}

export function WordReveal({
  children,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  delay?: number;
}) {
  return (
    <Tag data-cx-split-words="true" data-cx-delay={delay} className={className}>
      {children}
    </Tag>
  );
}

export function ScrollScrubText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-cx-scrub="true" className={className}>
      {children}
    </div>
  );
}

export function ScrollTextReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div data-cx-reveal="true" data-cx-delay={delay} className={className}>
      {children}
    </div>
  );
}

export function SectionTextAnimation({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-cx-reveal="true" className={className}>
      {children}
    </div>
  );
}

/* ============================================================================
   Global Orchestrator (Mounted in SiteLayout across all pages)
   ============================================================================ */
export function GlobalScrollTypographyOrchestrator() {
  const pathname = usePathname();
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;

    let cancelled = false;

    const init = async () => {
      // Wait for fonts so SplitText line breaks match final rendered typography
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed if fonts API rejects
        }
      }
      if (cancelled) return;

      // Wait briefly if GSAP scripts are still initializing
      let attempts = 0;
      while (attempts < 25) {
        const { gsap, ScrollTrigger } = getAnimationGlobals();
        if (gsap && ScrollTrigger) break;
        await new Promise((r) => setTimeout(r, 80));
        attempts += 1;
      }
      if (cancelled) return;

      const { gsap, ScrollTrigger, SplitText, Lenis } = getAnimationGlobals();
      if (!gsap || !ScrollTrigger) return;

      if (SplitText) {
        gsap.registerPlugin?.(ScrollTrigger, SplitText);
      } else {
        gsap.registerPlugin?.(ScrollTrigger);
      }

      // 1. Lenis Smooth Scroll (desktop / fine pointer; skip pages that initialize their own Lenis)
      let lenis: LenisInstance | null = null;
      let tickerFn: ((t: number) => void) | null = null;
      let ownsWindowLenis = false;
      const winObj = window as unknown as { lenis?: LenisInstance | null };
      const hasOwnLenisPage = pathname === "/home-2" || pathname === "/home-redesign-1";

      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      if (Lenis && isFinePointer && !hasOwnLenisPage && !winObj.lenis) {
        lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        winObj.lenis = lenis;
        ownsWindowLenis = true;
        lenis.on("scroll", () => ScrollTrigger.update());
        tickerFn = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker?.add(tickerFn);
        gsap.ticker?.lagSmoothing(0);
      }

      const splitInstances: Array<{ revert: () => void }> = [];
      const mainEl = document.querySelector("main") || document.body;

      const ctx = gsap.context
        ? gsap.context(() => {
            const isInViewport = (el: Element) => {
              const rect = el.getBoundingClientRect();
              return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
            };

            // A. Masked Line-by-Line Reveal (Explicit [data-cx-split-lines] + section h1/h2)
            const headlineTargets = Array.from(
              mainEl.querySelectorAll<HTMLElement>(
                "[data-cx-split-lines], section h1:not([data-cx-no-split]), section h2:not([data-cx-no-split])"
              )
            ).filter((el) => {
              if (el.closest("footer") || el.closest("header") || el.closest("nav")) return false;
              if (el.dataset.cxSplitBound === "1") return false;
              // Skip headings containing interactive/rotating child elements like hero verb switcher
              if (el.querySelector("[data-cx-rotating]")) return false;
              return true;
            });

            headlineTargets.forEach((el) => {
              el.dataset.cxSplitBound = "1";
              const delay = Number(el.dataset.cxDelay || 0);
              const aboveFold = isInViewport(el);

              if (SplitText && el.textContent && el.textContent.trim().length > 0) {
                try {
                  const split = SplitText.create(el, {
                    type: "lines",
                    mask: "lines",
                  });
                  splitInstances.push(split);

                  const lines = split.lines && split.lines.length > 0 ? split.lines : [el];
                  gsap.fromTo(
                    lines,
                    { yPercent: 105, opacity: 0 },
                    {
                      yPercent: 0,
                      opacity: 1,
                      duration: 0.72,
                      delay,
                      stagger: 0.08,
                      ease: "power3.out",
                      clearProps: "transform",
                      ...(aboveFold
                        ? {}
                        : {
                            scrollTrigger: {
                              trigger: el,
                              start: "top 88%",
                              once: true,
                            },
                          }),
                    }
                  );
                  return;
                } catch {
                  // Fallback to container reveal below
                }
              }

              gsap.fromTo(
                el,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  delay,
                  ease: "power2.out",
                  clearProps: "transform",
                  ...(aboveFold
                    ? {}
                    : {
                        scrollTrigger: {
                          trigger: el,
                          start: "top 88%",
                          once: true,
                        },
                      }),
                }
              );
            });

            // B. Word-by-Word Reveal ([data-cx-split-words])
            const wordTargets = Array.from(
              mainEl.querySelectorAll<HTMLElement>("[data-cx-split-words]")
            ).filter((el) => el.dataset.cxWordBound !== "1");

            wordTargets.forEach((el) => {
              el.dataset.cxWordBound = "1";
              const delay = Number(el.dataset.cxDelay || 0);
              const aboveFold = isInViewport(el);

              if (SplitText && el.textContent && el.textContent.trim().length > 0) {
                try {
                  const split = SplitText.create(el, { type: "words" });
                  splitInstances.push(split);
                  const words = split.words && split.words.length > 0 ? split.words : [el];
                  gsap.fromTo(
                    words,
                    { y: 14, opacity: 0.12 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.55,
                      delay,
                      stagger: 0.04,
                      ease: "power2.out",
                      clearProps: "transform",
                      ...(aboveFold
                        ? {}
                        : {
                            scrollTrigger: {
                              trigger: el,
                              start: "top 88%",
                              once: true,
                            },
                          }),
                    }
                  );
                  return;
                } catch {
                  // Fallback below
                }
              }

              gsap.fromTo(
                el,
                { y: 16, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  delay,
                  ease: "power2.out",
                  clearProps: "transform",
                  ...(aboveFold
                    ? {}
                    : {
                        scrollTrigger: {
                          trigger: el,
                          start: "top 88%",
                          once: true,
                        },
                      }),
                }
              );
            });

            // C. Scroll-Scrubbed Highlight & Editorial Emphasis ([data-cx-scrub], blockquotes)
            const scrubTargets = Array.from(
              mainEl.querySelectorAll<HTMLElement>("[data-cx-scrub], section blockquote")
            ).filter((el) => !el.closest("footer") && el.dataset.cxScrubBound !== "1");

            scrubTargets.forEach((el) => {
              el.dataset.cxScrubBound = "1";
              gsap.fromTo(
                el,
                { "--hl-progress": 0, y: 10 },
                {
                  "--hl-progress": 1,
                  y: 0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 86%",
                    end: "center 48%",
                    scrub: 0.4,
                  },
                }
              );
            });

            // D. Section-Based Staggered Content Reveal ([data-cx-reveal])
            const revealTargets = Array.from(
              mainEl.querySelectorAll<HTMLElement>("[data-cx-reveal]")
            ).filter((el) => !el.closest("footer") && el.dataset.cxRevealBound !== "1");

            revealTargets.forEach((el) => {
              el.dataset.cxRevealBound = "1";
              const delay = Number(el.dataset.cxDelay || 0);
              const aboveFold = isInViewport(el);

              gsap.fromTo(
                el,
                { y: 20, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  delay,
                  ease: "power2.out",
                  clearProps: "transform",
                  ...(aboveFold
                    ? {}
                    : {
                        scrollTrigger: {
                          trigger: el,
                          start: "top 86%",
                          once: true,
                        },
                      }),
                }
              );
            });
          }, mainEl)
        : null;

      // Recalculate ScrollTrigger on resize
      let resizeTimer: ReturnType<typeof setTimeout> | null = null;
      const onResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 180);
      };
      window.addEventListener("resize", onResize, { passive: true });
      ScrollTrigger.refresh();

      cleanupRef.current = () => {
        window.removeEventListener("resize", onResize);
        if (resizeTimer) clearTimeout(resizeTimer);
        splitInstances.forEach((s) => {
          try {
            s.revert();
          } catch {
            // Ignore revert errors on unmounted nodes
          }
        });
        ctx?.revert();
        if (tickerFn) gsap.ticker?.remove(tickerFn);
        lenis?.destroy();
        if (ownsWindowLenis && winObj.lenis === lenis) {
          winObj.lenis = null;
        }

        // Clear bound flags so re-mounts initialize cleanly
        mainEl
          .querySelectorAll<HTMLElement>(
            "[data-cx-split-bound],[data-cx-word-bound],[data-cx-scrub-bound],[data-cx-reveal-bound]"
          )
          .forEach((el) => {
            delete el.dataset.cxSplitBound;
            delete el.dataset.cxWordBound;
            delete el.dataset.cxScrubBound;
            delete el.dataset.cxRevealBound;
          });
      };
    };

    init();

    return () => {
      cancelled = true;
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [pathname]);

  return null;
}

