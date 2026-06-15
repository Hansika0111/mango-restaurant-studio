import { Marquee } from "./ui/Marquee";
import { logos } from "@/lib/content";

export function TrustBar() {
  return (
    <section className="border-y border-line bg-paper-2/60 py-6">
      <div className="mx-auto mb-5 max-w-6xl px-6">
        <p className="label text-center text-muted">
          Trusted by independent restaurants &amp; food brands
        </p>
      </div>
      <Marquee itemClassName="items-center">
        {logos.map((name) => (
          <span
            key={name}
            className="mx-7 whitespace-nowrap font-display text-xl font-medium text-ink-soft/70 transition-colors hover:text-ink sm:mx-10 sm:text-2xl"
          >
            {name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
