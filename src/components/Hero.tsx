"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Star, ArrowUpRight, ArrowDown } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";
import { MangoBackgroundPaths } from "./ui/mango-background-paths";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Living warm line-art background, tuned to the Mango palette */}
      <MangoBackgroundPaths />

      <motion.div
        style={{ y: blobY }}
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-mango/25 blur-3xl"
      />
      <motion.div
        style={{ y: blobY }}
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-blush/40 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="tag"
          >
            <span className="size-1.5 rounded-full bg-leaf" />
            Brand &amp; growth studio for restaurants · Sydney
          </motion.div>

          <h1 className="mt-6 font-display text-[2.65rem] font-medium leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
            <Line delay={0.05}>Websites built to</Line>{" "}
            <Line delay={0.13}>
              <span className="marker text-ink">convert</span>
            </Line>{" "}
            <Line delay={0.21}>
              <span className="italic text-terracotta">— not just</span>
            </Line>{" "}
            <Line delay={0.29}>to impress.</Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft text-pretty"
          >
            Mango is the studio restaurants and food businesses call when their
            website should be filling tables — and isn&apos;t. We make it{" "}
            <span className="font-hand text-2xl text-terracotta">ripe for growth.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#contact" className="btn-primary">
              Start a project
              <ArrowUpRight className="size-4" />
            </MagneticButton>
            <MagneticButton href="#work" className="btn-ghost">
              See our work
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-9 flex items-center gap-4"
          >
            <div className="flex -space-x-2.5">
              {[45, 12, 32, 5].map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={n}
                  src={`https://i.pravatar.cc/80?img=${n}`}
                  alt=""
                  className="size-9 rounded-full border-2 border-paper object-cover"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-mango-deep">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 text-ink-soft">
                <span className="font-semibold text-ink">48 restaurants &amp; food brands</span> grown since 2019
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: fade }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-paper-2 shadow-[0_40px_80px_-40px_rgba(34,26,16,0.5)]"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
                alt="A warm, busy restaurant dining room at golden hour"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
                preload
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, x: 10 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -left-3 bottom-10 rounded-2xl border border-line bg-card/95 p-4 shadow-xl backdrop-blur sm:-left-6"
          >
            <p className="font-display text-3xl font-semibold text-leaf">+212%</p>
            <p className="text-xs text-ink-soft">reservations, Saffron Lane</p>
          </motion.div>

          <div className="absolute -right-3 -top-3 grid size-24 place-items-center sm:-right-5 sm:-top-5">
            <div className="animate-spin-slow absolute inset-0">
              <svg viewBox="0 0 100 100" className="size-full">
                <defs>
                  <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-ink font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em]">
                  <textPath href="#circle">
                    Ripe for growth · Ripe for growth ·
                  </textPath>
                </text>
              </svg>
            </div>
            <span className="grid size-11 place-items-center rounded-full bg-mango text-ink">
              <svg viewBox="0 0 64 64" className="size-7" aria-hidden>
                <path
                  d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5 16 53 8.5 44 9 33.5 9.4 24 16.5 16 26 13.5c7-1.8 13.5-.5 18.5 5z"
                  fill="var(--color-ink)"
                />
              </svg>
            </span>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto hidden max-w-6xl px-6 pb-8 lg:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 text-sm text-muted"
        >
          <ArrowDown className="size-4" />
          Scroll to see what we do
        </motion.div>
      </div>
    </section>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}
