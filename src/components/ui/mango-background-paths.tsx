"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

/**
 * MangoBackgroundPaths
 * ---------------------------------------------------------------------------
 * Living line-art background for the Mango hero. Four hand-built path systems —
 * neural mesh, organic flow, geometric grid and spirals — drawn with animated
 * SVG strokes and cycled slowly. Re-themed from a cool slate/blue/purple demo
 * to Mango's warm world: terracotta, mango-gold and leaf strokes faded into the
 * cream paper so the editorial hero type stays crisp.
 *
 * Notes for this codebase:
 *  - Imports `motion` from "motion/react" (the installed package) — no
 *    framer-motion dependency.
 *  - The path geometry uses Math.random(), so the SVG is rendered only after
 *    mount to avoid SSR hydration mismatches.
 *  - Respects prefers-reduced-motion: shows a single static pattern, no cycling.
 */

const PATTERNS = ["neural", "flow", "geometric", "spiral"] as const;

// Warm stroke colour per pattern, drawn via `currentColor`.
const PATTERN_COLOR: Record<(typeof PATTERNS)[number], string> = {
  neural: "var(--color-terracotta)",
  flow: "var(--color-mango-deep)",
  geometric: "var(--color-leaf)",
  spiral: "var(--color-mango)",
};

export function MangoBackgroundPaths({
  className = "",
}: {
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [pattern, setPattern] = useState(0);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setPattern((p) => (p + 1) % PATTERNS.length),
      12000,
    );
    return () => clearInterval(id);
  }, [reduce]);

  const key = PATTERNS[pattern];

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {mounted && (
        <div
          className="absolute inset-0"
          style={{ color: PATTERN_COLOR[key], opacity: 0.85 }}
        >
          <motion.div
            key={key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            {key === "neural" && <NeuralPaths reduce={!!reduce} />}
            {key === "flow" && <FlowPaths reduce={!!reduce} />}
            {key === "geometric" && <GeometricPaths reduce={!!reduce} />}
            {key === "spiral" && <SpiralPaths reduce={!!reduce} />}
          </motion.div>
        </div>
      )}

      {/* Melt the line-art into the cream page and keep hero copy readable. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 95% at 72% 12%, transparent 0%, transparent 40%, var(--color-paper) 90%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/20 via-transparent to-paper" />
    </div>
  );
}

/* ── Neural network ─────────────────────────────────────────────────────── */
function NeuralPaths({ reduce }: { reduce: boolean }) {
  const { nodes, connections } = useMemo(() => {
    const nodes = Array.from({ length: 50 }, (_, i) => ({
      x: Math.random() * 800,
      y: Math.random() * 600,
      id: `node-${i}`,
    }));

    const connections: { id: string; d: string; delay: number }[] = [];
    nodes.forEach((node, i) => {
      nodes.forEach((other, j) => {
        if (i >= j) return;
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        if (dist < 120 && Math.random() > 0.6) {
          connections.push({
            id: `conn-${i}-${j}`,
            d: `M${node.x},${node.y} L${other.x},${other.y}`,
            delay: Math.random() * 10,
          });
        }
      });
    });
    return { nodes, connections };
  }, []);

  return (
    <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 800 600">
      {connections.map((conn) => (
        <motion.path
          key={conn.id}
          d={conn.d}
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={reduce ? { pathLength: 1, opacity: 0.5 } : { pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={reduce ? { duration: 0 } : { duration: 6, delay: conn.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {nodes.map((node) => (
        <motion.circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r="2"
          fill="currentColor"
          initial={{ scale: 0, opacity: 0 }}
          animate={reduce ? { scale: 1, opacity: 0.6 } : { scale: [0, 1, 1.2, 1], opacity: [0, 0.6, 0.8, 0.6] }}
          transition={reduce ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ── Organic flow ───────────────────────────────────────────────────────── */
function FlowPaths({ reduce }: { reduce: boolean }) {
  const flowPaths = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const amplitude = 50 + i * 10;
        const offset = i * 60;
        return {
          id: `flow-${i}`,
          d: `M-100,${200 + offset} Q200,${200 + offset - amplitude} 500,${200 + offset} T900,${200 + offset}`,
          strokeWidth: 1 + i * 0.3,
          opacity: 0.1 + i * 0.05,
          delay: i * 0.8,
        };
      }),
    [],
  );

  return (
    <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 800 800">
      {flowPaths.map((path) => (
        <motion.path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={path.strokeWidth}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={reduce ? { pathLength: 1, opacity: path.opacity } : { pathLength: [0, 1, 0.8, 0], opacity: [0, path.opacity, path.opacity * 0.7, 0] }}
          transition={reduce ? { duration: 0 } : { duration: 15, delay: path.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ── Geometric grid ─────────────────────────────────────────────────────── */
function GeometricPaths({ reduce }: { reduce: boolean }) {
  const paths = useMemo(() => {
    const gridSize = 40;
    const out: { id: string; d: string; delay: number }[] = [];
    for (let x = 0; x < 20; x++) {
      for (let y = 0; y < 12; y++) {
        if (Math.random() > 0.7) {
          out.push({
            id: `grid-${x}-${y}`,
            d: `M${x * gridSize},${y * gridSize} L${(x + 1) * gridSize},${y * gridSize} L${(x + 1) * gridSize},${(y + 1) * gridSize} L${x * gridSize},${(y + 1) * gridSize} Z`,
            delay: Math.random() * 5,
          });
        }
      }
    }
    return out;
  }, []);

  return (
    <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 800 480">
      {paths.map((path) => (
        <motion.path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={reduce ? { pathLength: 1, opacity: 0.5 } : { pathLength: [0, 1, 0], opacity: [0, 0.6, 0], scale: [1, 1.05, 1] }}
          transition={reduce ? { duration: 0 } : { duration: 8, delay: path.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ── Spirals ────────────────────────────────────────────────────────────── */
function SpiralPaths({ reduce }: { reduce: boolean }) {
  const spirals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const centerX = 400 + ((i % 4) - 1.5) * 200;
        const centerY = 300 + Math.floor(i / 4 - 0.5) * 200;
        const radius = 80 + i * 15;
        const turns = 3 + i * 0.5;

        let path = `M${centerX + radius},${centerY}`;
        for (let angle = 0; angle <= turns * 360; angle += 5) {
          const radian = (angle * Math.PI) / 180;
          const currentRadius = radius * (1 - angle / (turns * 360));
          const x = centerX + currentRadius * Math.cos(radian);
          const y = centerY + currentRadius * Math.sin(radian);
          path += ` L${x},${y}`;
        }
        return { id: `spiral-${i}`, d: path, delay: i * 1.2 };
      }),
    [],
  );

  return (
    <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 800 600">
      {spirals.map((spiral) => (
        <motion.path
          key={spiral.id}
          d={spiral.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={reduce ? { pathLength: 1 } : { pathLength: [0, 1, 0], rotate: [0, 360] }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  pathLength: { duration: 12, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  delay: spiral.delay,
                }
          }
        />
      ))}
    </svg>
  );
}
