import Image from "next/image";
import { Reveal } from "./ui/Reveal";

export function Story() {
  return (
    <section id="story" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal direction="right" className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line shadow-[0_40px_80px_-44px_rgba(34,26,16,0.55)]">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
              alt="Hansika, founder of Mango"
              fill
              sizes="(max-width: 1024px) 80vw, 440px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-2xl border border-line bg-card px-5 py-4 shadow-xl sm:-right-6">
            <p className="font-hand text-2xl text-terracotta">Hansika</p>
            <p className="text-xs text-ink-soft">Founder &amp; lead designer</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="label">Our story</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[1.04] tracking-tight text-balance sm:text-5xl">
              I kept watching great kitchens lose diners to{" "}
              <span className="marker">bad websites</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft text-pretty">
              <p>
                I&apos;m Hansika. Before Mango, I spent years near the restaurant
                world — and kept seeing the same heartbreak. Wonderful food, warm
                rooms, brilliant people… and a website that quietly turned hungry
                diners away before they ever walked in.
              </p>
              <p>
                So I went deep. I audited more than{" "}
                <span className="font-semibold text-ink">25 of the best and worst restaurant websites</span>{" "}
                in the world and pulled out the eight principles that actually
                separate the booked-out from the overlooked. That research became
                the Mango Method — and every site we build runs on it.
              </p>
              <p className="font-display text-xl italic text-ink">
                &ldquo;The best restaurant websites are built to convert diners into
                regulars. The worst are built to impress the owner. That one
                difference is the whole game.&rdquo;
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-8">
              {[
                { k: "2019", v: "Mango founded" },
                { k: "48+", v: "Kitchens grown" },
                { k: "Sydney", v: "Working worldwide" },
              ].map((m) => (
                <div key={m.k}>
                  <p className="font-display text-2xl font-semibold text-ink">{m.k}</p>
                  <p className="text-sm text-ink-soft">{m.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
