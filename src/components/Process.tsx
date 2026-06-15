"use client";

import { motion, useReducedMotion } from "motion/react";
import { process } from "@/lib/content";
import { Reveal } from "./ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, when: "beforeChildren", staggerChildren: 0.08 },
  },
} as const;

const badge = {
  hidden: { scale: 0.4, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 360, damping: 16 },
  },
} as const;

const line = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease } },
};

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 sm:py-28">
      <Reveal className="max-w-2xl">
        <p className="label">How it works</p>
        <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
          Four steps from{" "}
          <span className="italic text-terracotta">overlooked</span> to overbooked.
        </h2>
      </Reveal>

      {reduce ? (
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <div key={step.num} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-mango font-display text-lg font-semibold text-ink">
                  {step.num}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft text-pretty">{step.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          {process.map((step) => (
            <motion.div
              key={step.num}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative"
            >
              <div className="flex items-center gap-3">
                <motion.span
                  variants={badge}
                  whileHover={{ scale: 1.12, rotate: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 12 }}
                  className="grid size-10 place-items-center rounded-full bg-mango font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:bg-mango-bright"
                >
                  {step.num}
                </motion.span>
                <motion.span
                  variants={line}
                  className="h-px flex-1 origin-left bg-line"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft text-pretty">{step.body}</p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
