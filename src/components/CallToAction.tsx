"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";

export function CallToAction() {
  return (
    <section id="contact" className="scroll-mt-24 px-4 pb-8 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-terracotta px-6 py-16 text-paper sm:px-12 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-mango/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-terracotta-deep/60 blur-3xl" />

        <motion.svg
          aria-hidden
          viewBox="0 0 64 64"
          className="absolute right-8 top-10 hidden size-16 opacity-90 sm:block"
          animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5 16 53 8.5 44 9 33.5 9.4 24 16.5 16 26 13.5c7-1.8 13.5-.5 18.5 5z"
            fill="var(--color-mango)"
          />
        </motion.svg>

        <div className="relative max-w-2xl">
          <p className="label text-paper/70">Let&apos;s talk</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-6xl">
            Ready to fill more tables?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-paper/85 text-pretty">
            Book a free 20-minute strategy call. We&apos;ll look at your current
            site, spot the easy wins, and tell you exactly what we&apos;d do —
            no obligation, no jargon.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="mailto:hello@mango.studio" className="btn-mango">
              Book a strategy call
              <ArrowUpRight className="size-4" />
            </MagneticButton>
            <a
              href="mailto:hello@mango.studio"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-paper/10"
            >
              <Mail className="size-4" />
              hello@mango.studio
            </a>
            <a
              href="tel:+61000000000"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-paper/10"
            >
              <Phone className="size-4" />
              (02) 0000 0000
            </a>
          </div>

          <p className="mt-6 font-hand text-2xl text-paper/90">
            Usually booked out a week ahead — like the good restaurants. ✦
          </p>
        </div>
      </div>
    </section>
  );
}
