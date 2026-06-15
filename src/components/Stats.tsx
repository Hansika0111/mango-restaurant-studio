import { Counter } from "./ui/Counter";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <Reveal className="mb-10 max-w-2xl">
        <p className="label">By the numbers</p>
        <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          The website should be a commercial engine — not a digital business card.
        </h2>
      </Reveal>

      <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <RevealItem key={s.label} className="bg-card p-6 sm:p-8">
            <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-sm leading-snug text-ink-soft">{s.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
