"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { SMOOTH_WRAPPER_ID } from "@/components/SmoothScrollProvider";

const links = [
  { href: "#design", label: "Design" },
  { href: "#performance", label: "Performance" },
  { href: "#craft", label: "Craft" },
  { href: "#cta", label: "Get Aether" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const progress = useMotionValue(0);
  const background = useTransform(
    progress,
    [0, 1],
    ["rgba(10,10,11,0)", "rgba(10,10,11,0.72)"]
  );
  const borderOpacity = useTransform(progress, [0, 1], [0, 1]);

  useEffect(() => {
    const wrapper = document.getElementById(SMOOTH_WRAPPER_ID);
    if (!wrapper) return;

    const onScroll = () => {
      const isScrolled = wrapper.scrollTop > 80;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };
    onScroll();
    wrapper.addEventListener("scroll", onScroll, { passive: true });
    return () => wrapper.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const controls = animate(progress, scrolled ? 1 : 0, {
      duration: 0.35,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [scrolled, progress]);

  return (
    <motion.header
      style={{ background }}
      className="fixed top-0 z-50 w-full backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px hairline"
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Aether
        </a>
        <ul className="hidden gap-8 text-sm text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#cta"
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors hover:bg-white/10"
        >
          Buy
        </a>
      </nav>
    </motion.header>
  );
}
