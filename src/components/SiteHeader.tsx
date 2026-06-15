"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="px-4 pt-3 sm:px-6 sm:pt-4">
          <div
            className={cn(
              "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
              scrolled
                ? "border border-line bg-paper/80 shadow-[0_10px_40px_-20px_rgba(34,26,16,0.45)] backdrop-blur-xl"
                : "border border-transparent bg-transparent",
            )}
          >
            <a href="#top" className="group flex items-center gap-2.5" aria-label="Mango home">
              <Logo />
              <span className="font-display text-xl font-bold tracking-tight">Mango</span>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-paper-2 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="btn btn-primary hidden h-10 px-5 py-0 text-sm sm:inline-flex"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </a>
              <button
                onClick={() => setOpen(true)}
                className="grid size-10 place-items-center rounded-full border border-line bg-card text-ink md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative m-3 rounded-3xl border border-line bg-paper p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Logo />
                  <span className="font-display text-xl font-bold">Mango</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="grid size-10 place-items-center rounded-full border border-line bg-card"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                    className="border-b border-line-soft py-4 font-display text-2xl font-medium"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-6 w-full"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo() {
  return (
    <span className="relative grid size-8 place-items-center">
      <svg viewBox="0 0 64 64" className="size-8" aria-hidden>
        <path
          d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5 16 53 8.5 44 9 33.5 9.4 24 16.5 16 26 13.5c7-1.8 13.5-.5 18.5 5z"
          fill="var(--color-mango)"
        />
        <path
          d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5c12-2 20-11 20-22 0-6-2-11-5.5-15 1.5 1 2.8 2.2 4 3.5z"
          fill="var(--color-mango-deep)"
        />
        <path
          d="M40 14c2-4 6.5-6 10.5-5.5C49 12 45.5 15 41.5 15.5 41 15 40.5 14.5 40 14z"
          fill="var(--color-leaf)"
        />
      </svg>
    </span>
  );
}
