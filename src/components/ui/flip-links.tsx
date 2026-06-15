"use client";

import { cn } from "@/lib/utils";

const DURATION = 0.3;
const STAGGER = 0.025;

/**
 * FlipLink — big editorial link whose letters flip on hover: the resting word
 * slides up and out while a warm-coloured copy rolls up from below.
 * Themed for Mango (ink → terracotta). CSS-only, no JS deps.
 */
export function FlipLink({
  children,
  href,
  className,
}: {
  children: string;
  href: string;
  className?: string;
}) {
  const letters = children.split("");

  return (
    <a
      href={href}
      className={cn(
        "group relative block overflow-hidden whitespace-nowrap font-display text-5xl font-bold uppercase leading-[0.85] tracking-tight text-ink sm:text-7xl md:text-8xl",
        className,
      )}
    >
      {/* Top layer — resting word, slides up out of view on hover */}
      <span className="flex">
        {letters.map((letter, i) => (
          <span
            key={`t-${i}`}
            className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[110%]"
            style={{ transitionDelay: `${i * STAGGER}s` }}
          >
            {letter === " " ? " " : letter}
          </span>
        ))}
      </span>

      {/* Bottom layer — warm reveal, rolls up from below on hover */}
      <span className="absolute inset-0 flex text-terracotta">
        {letters.map((letter, i) => (
          <span
            key={`b-${i}`}
            className="inline-block translate-y-[110%] transition-transform duration-300 ease-out group-hover:translate-y-0"
            style={{ transitionDelay: `${i * STAGGER}s` }}
          >
            {letter === " " ? " " : letter}
          </span>
        ))}
      </span>
    </a>
  );
}

// Keep the duration constant referenced (tunable single source of truth).
void DURATION;
