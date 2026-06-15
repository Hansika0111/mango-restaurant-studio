import { ArrowRight } from "lucide-react";
import { principles } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";

export function Method() {
  return (
    <section id="method" className="relative scroll-mt-24 overflow-hidden bg-paper-2 py-20 sm:py-28">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="label">The Mango Method</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
            Eight principles behind every site we build.
          </h2>
          <p className="mt-5 max-w-xl text-ink-soft text-pretty">
            We audited the best (and worst) restaurant websites in the world to
            find what actually separates the booked-out from the overlooked.
            These eight rules are the result — and we apply every one to your
            kitchen.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
        >
          {principles.map((p) => (
            <RevealItem
              key={p.n}
              className="group relative bg-card p-6 transition-colors duration-300 hover:bg-paper"
            >
              <span className="font-display text-3xl font-semibold text-mango-deep/40 transition-colors duration-300 group-hover:text-mango-deep">
                {p.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-medium leading-snug tracking-tight text-balance">
                {p.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft text-pretty">
                {p.d}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-mango transition-transform duration-500 group-hover:scale-x-100" />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10" delay={0.1}>
          <a href="#contact" className="group inline-flex items-center gap-2 font-medium text-terracotta">
            See how we&apos;d apply these to your restaurant
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
