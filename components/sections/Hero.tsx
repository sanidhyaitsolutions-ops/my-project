"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center"
      >
        <motion.p
          variants={item}
          className="mb-6 text-sm uppercase tracking-[0.4em] text-muted"
        >
          Introducing Aether
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display text-6xl md:text-8xl font-semibold tracking-tightest leading-[0.95] max-w-4xl"
        >
          Crafted for
          <br />
          the senses.
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-8 max-w-md text-lg text-muted leading-relaxed"
        >
          A quiet piece of engineering. Built with obsessive attention to
          motion, material, and detail.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex items-center gap-4">
          <a
            href="#design"
            className="rounded-full bg-paper px-7 py-3 text-sm font-medium text-ink transition-transform hover:scale-105 active:scale-95"
          >
            Explore the design
          </a>
          <a
            href="#craft"
            className="rounded-full border border-white/15 px-7 py-3 text-sm font-medium text-paper transition-colors hover:bg-white/5"
          >
            Watch the film
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-xs uppercase tracking-[0.3em]"
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          className="h-8 w-px bg-gradient-to-b from-muted to-transparent"
        />
      </motion.div>
    </section>
  );
}
