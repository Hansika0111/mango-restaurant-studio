import { Check, Sparkles } from "lucide-react";
import { plans } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label">Ways to work together</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
            Honest pricing. No surprises on the bill.
          </h2>
          <p className="mt-5 text-ink-soft text-pretty">
            Every kitchen is different, so these are starting points — not
            straitjackets. We&apos;ll tailor the right mix on a quick call.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 lg:grid-cols-3" stagger={0.1}>
          {plans.map((p) => (
            <RevealItem key={p.id}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-7 transition-transform duration-500 hover:-translate-y-1.5",
                  p.best
                    ? "border-transparent bg-ink text-paper shadow-[0_40px_80px_-44px_rgba(34,26,16,0.6)]"
                    : "border-line bg-card",
                )}
              >
                {p.best && (
                  <div className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-mango px-3 py-1 text-xs font-semibold text-ink">
                    <Sparkles className="size-3.5" />
                    Most popular
                  </div>
                )}

                <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                <p className={cn("mt-1 text-sm", p.best ? "text-paper/70" : "text-ink-soft")}>
                  {p.tagline}
                </p>

                <div className="mt-5 flex items-end gap-1.5">
                  <span className="font-display text-4xl font-semibold tracking-tight">{p.price}</span>
                  <span className={cn("pb-1 text-sm", p.best ? "text-paper/60" : "text-muted")}>
                    {p.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.best ? "bg-mango/20 text-mango" : "bg-leaf/15 text-leaf",
                        )}
                      >
                        <Check className="size-3.5" />
                      </span>
                      <span className={p.best ? "text-paper/85" : "text-ink-soft"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "btn mt-7 w-full",
                    p.best ? "btn-mango" : "btn-ghost",
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
