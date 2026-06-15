import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { TiltCard } from "./ui/TiltCard";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-mango-bright">Selected work</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
              Real kitchens. Real numbers.
            </h2>
          </div>
          <p className="max-w-xs text-paper/70 text-pretty">
            We don&apos;t measure success in awards. We measure it in bookings,
            orders and phones that won&apos;t stop ringing.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2" stagger={0.1}>
          {work.map((c) => (
            <RevealItem key={c.id}>
              <a href="#contact" className="group block">
                <TiltCard className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={c.image}
                      alt={`${c.client} — ${c.title}`}
                      fill
                      sizes="(max-width: 640px) 90vw, 540px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />

                    <div
                      className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-sm font-semibold text-ink"
                      style={{ backgroundColor: c.accent }}
                    >
                      {c.metric} {c.metricLabel}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-xs font-medium uppercase tracking-widest text-paper/60">
                        {c.client} · {c.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-medium leading-snug text-balance">
                        {c.title}
                      </h3>
                    </div>

                    <div className="absolute right-4 top-4 grid size-10 translate-y-1 place-items-center rounded-full bg-paper/95 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="size-5" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 p-5">
                    <span className="text-sm text-paper/80">{c.result}</span>
                    <span className="mx-1 text-paper/30">·</span>
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/12 px-2.5 py-1 text-xs text-paper/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 flex justify-center" delay={0.1}>
          <a href="#contact" className="btn btn-mango">
            Could your numbers look like this?
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
