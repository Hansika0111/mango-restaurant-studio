"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { ArrowUpRight } from "lucide-react";

/**
 * Persistent mobile "Book a table" style bar — Principle 02.
 * Appears after the hero, hides near the contact section.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const doc = document.documentElement;
    const nearBottom = v + window.innerHeight > doc.scrollHeight - 900;
    setShow(v > 700 && !nearBottom);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 p-3 md:hidden"
        >
          <a
            href="#contact"
            className="btn btn-primary flex w-full shadow-[0_-8px_30px_-12px_rgba(34,26,16,0.5)]"
          >
            Start a project — free strategy call
            <ArrowUpRight className="size-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
