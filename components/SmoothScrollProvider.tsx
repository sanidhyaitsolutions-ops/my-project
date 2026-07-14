"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export const SMOOTH_WRAPPER_ID = "smooth-wrapper";
export const SMOOTH_SCROLLER = `#${SMOOTH_WRAPPER_ID}`;

// PinnedSection creates its ScrollTrigger inside a gsap.context() scoped to
// its own <section>, which makes GSAP resolve string selectors (like
// SMOOTH_SCROLLER) against that section's descendants only. Since the
// wrapper is an ancestor, not a descendant, that lookup always fails —
// callers should use this element reference for `scroller` instead.
export const getSmoothWrapperEl = () =>
  typeof document === "undefined" ? null : document.getElementById(SMOOTH_WRAPPER_ID);

// PinnedSection/CTA must not call ScrollTrigger.create({ scroller, pin })
// until the scrollerProxy below is registered — child effects fire before
// this component's own effect, so without this gate they'd race it.
const ScrollReadyContext = createContext(false);
export const useScrollReady = () => useContext(ScrollReadyContext);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Custom-scroller bridge: PinnedSection/CTA triggers reference
    // scroller={SMOOTH_SCROLLER}, so ScrollTrigger needs a proxy telling
    // it how to read/drive scroll position on our Lenis wrapper instead
    // of the (intentionally non-scrolling) window.
    ScrollTrigger.scrollerProxy(wrapper, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value as number, { immediate: true });
        }
        return wrapper.scrollTop;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: "transform",
    });

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    // Native anchor scrolling can't reach an element inside our custom
    // scroll container, so in-page `#hash` links are routed through Lenis.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    setReady(true);

    return () => {
      document.removeEventListener("click", onClick);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // Children's ScrollTriggers are created during the ready flip; refresh
  // once more afterward so pin/scrub distances account for their content.
  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <div
      ref={wrapperRef}
      id={SMOOTH_WRAPPER_ID}
      className="fixed inset-0 overflow-y-scroll no-scrollbar"
    >
      <div ref={contentRef}>
        <ScrollReadyContext.Provider value={ready}>{children}</ScrollReadyContext.Provider>
      </div>
    </div>
  );
}
