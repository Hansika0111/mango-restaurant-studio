import type { ReactNode } from "react";
import clsx from "clsx";

/**
 * Infinite CSS marquee. Renders children twice for a seamless loop.
 */
export function Marquee({
  children,
  reverse = false,
  className,
  itemClassName,
}: {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={clsx("mask-x overflow-hidden", className)}>
      <div
        className={clsx(
          "flex w-max",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        <div className={clsx("flex shrink-0", itemClassName)}>{children}</div>
        <div className={clsx("flex shrink-0", itemClassName)} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
