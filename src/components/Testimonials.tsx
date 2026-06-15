"use client";

import { useState } from "react";
import { Star, MousePointer2, RefreshCw } from "lucide-react";
import { TestimonialCard, type Position } from "./ui/testimonial-cards";
import { testimonials } from "@/lib/content";
import { Reveal } from "./ui/Reveal";

// Map our content testimonials into the shuffle-card shape.
const cards = testimonials.map((t, i) => ({
  id: i + 1,
  testimonial: t.quote,
  author: `${t.name} · ${t.role}`,
  avatar: t.avatar,
}));

export function Testimonials() {
  const [positions, setPositions] = useState<Position[]>(["front", "middle", "back"]);

  const handleShuffle = () => {
    setPositions((prev) => {
      const next = [...prev];
      next.unshift(next.pop() as Position);
      return next;
    });
  };

  return (
    <section className="overflow-hidden bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
        {/* Left — words */}
        <Reveal>
          <p className="label text-mango-bright">Kind words</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
            Loved by the people who run the room.
          </h2>
          <p className="mt-5 max-w-md text-paper/70 text-pretty">
            Don&apos;t take our word for it — take theirs. Real chefs and owners,
            real results. Give the top card a drag to hear from the next one.
          </p>

          <div className="mt-6 flex items-center gap-1 text-mango">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} className="size-4 fill-current" />
            ))}
            <span className="ml-2 text-sm text-paper/60">5.0 average across 48 kitchens</span>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 rounded-full bg-mango px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-mango-bright"
            >
              <RefreshCw className="size-4" />
              Next story
            </button>
            <span className="inline-flex items-center gap-1.5 text-sm text-paper/50">
              <MousePointer2 className="size-4" />
              or drag the card
            </span>
          </div>
        </Reveal>

        {/* Right — draggable stack */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative h-[440px] w-[320px] sm:w-[350px]">
            {cards.map((card, index) => (
              <TestimonialCard
                key={card.id}
                {...card}
                handleShuffle={handleShuffle}
                position={positions[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
