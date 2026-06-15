"use client";

import * as React from "react";
import { motion, type PanInfo } from "motion/react";
import { cn } from "@/lib/utils";

export type Position = "front" | "middle" | "back";

export type TestimonialCardProps = {
  handleShuffle: () => void;
  testimonial: string;
  position: Position;
  id: number;
  author: string;
  avatar?: string;
};

/**
 * A draggable, stacked testimonial card. Drag the front card to the left to
 * shuffle the next one forward. Themed for Mango (warm translucent on dark ink).
 */
export function TestimonialCard({
  handleShuffle,
  testimonial,
  position,
  id,
  author,
  avatar,
}: TestimonialCardProps) {
  const isFront = position === "front";

  return (
    <motion.div
      style={{
        zIndex: position === "front" ? 2 : position === "middle" ? 1 : 0,
      }}
      animate={{
        rotate: position === "front" ? "-6deg" : position === "middle" ? "0deg" : "6deg",
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
      }}
      drag={isFront ? "x" : false}
      dragElastic={0.35}
      dragListener={isFront}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragEnd={(_event, info: PanInfo) => {
        if (info.offset.x < -150) handleShuffle();
      }}
      transition={{ duration: 0.35 }}
      className={cn(
        "absolute left-0 top-0 grid h-[440px] w-[320px] select-none place-content-center gap-6 rounded-3xl border border-mango/25 bg-paper/[0.06] p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md sm:w-[350px]",
        isFront && "cursor-grab active:cursor-grabbing",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatar ?? `https://i.pravatar.cc/128?img=${id}`}
        alt={`Portrait of ${author}`}
        className="pointer-events-none mx-auto size-28 rounded-full border-2 border-mango/40 object-cover"
      />
      <span className="text-balance text-center font-display text-lg italic leading-snug text-paper/85">
        &ldquo;{testimonial}&rdquo;
      </span>
      <span className="text-center text-sm font-semibold text-mango-bright">{author}</span>
    </motion.div>
  );
}
