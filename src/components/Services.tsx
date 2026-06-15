"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Check } from "lucide-react";
import { services } from "@/lib/content";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

export function Services() {
  const [active, setActive] = useState<string>(services[0].id);

  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="label">What we do</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
              Four ways we make you{" "}
              <span className="italic text-terracotta">grow</span>.
            </h2>
            <p className="mt-5 max-w-sm text-ink-soft text-pretty">
              Pick one or take the lot. Every engagement starts with the same
              question: what would actually fill more tables for your restaurant?
            </p>
          </Reveal>

          <div className="divide-y divide-line border-y border-line">
            {services.map((s) => {
              const open = active === s.id;
              return (
                <div key={s.id}>
                  <button
                    onClick={() => setActive(s.id)}
                    onMouseEnter={() => setActive(s.id)}
                    className="group flex w-full items-center gap-4 py-6 text-left"
                  >
                    <span
                      className={cn(
                        "font-mono text-sm tabular-nums transition-colors",
                        open ? "text-terracotta" : "text-muted",
                      )}
                    >
                      {s.num}
                    </span>
                    <span
                      className={cn(
                        "flex-1 font-display text-2xl font-medium tracking-tight transition-colors sm:text-3xl",
                        open ? "text-ink" : "text-ink-soft group-hover:text-ink",
                      )}
                    >
                      {s.title}
                    </span>
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        open
                          ? "rotate-45 border-terracotta bg-terracotta text-paper"
                          : "border-line text-ink-soft group-hover:border-ink",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-10">
                          <p className="max-w-xl text-ink-soft text-pretty">{s.blurb}</p>
                          <ul className="mt-5 flex flex-wrap gap-2.5">
                            {s.points.map((p) => (
                              <li key={p} className="tag">
                                <Check className="size-3.5 text-leaf" />
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
