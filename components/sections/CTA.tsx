"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-muted">
          Available now
        </p>
        <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tightest leading-[0.95] max-w-3xl">
          Own the feeling.
        </h2>
        <p className="mt-6 max-w-md text-lg text-muted leading-relaxed">
          From $1,299. Free engraving. Free delivery.
        </p>
        <motion.a
          href="#top"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 rounded-full bg-accent px-9 py-4 text-sm font-semibold text-ink"
        >
          Pre-order Aether
        </motion.a>
      </motion.div>

      <footer className="absolute bottom-0 w-full border-t border-white/10 px-6 py-8 text-xs text-muted">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <span>© {new Date().getFullYear()} Aether, Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-paper transition-colors">Privacy</a>
            <a href="#" className="hover:text-paper transition-colors">Terms</a>
            <a href="#" className="hover:text-paper transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
