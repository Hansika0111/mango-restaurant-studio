"use client";

import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `value` when scrolled into view.
 */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [display, setDisplay] = useState(0);

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 80, damping: 18, mass: 0.8 });

  // Drive the motion value when the element enters the viewport.
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  // Subscribe to the spring (callback updates — not a synchronous setState).
  useEffect(() => spring.on("change", (v) => setDisplay(v)), [spring]);

  const shown = reduce ? value : display;

  return (
    <span ref={ref}>
      {prefix}
      {shown.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
