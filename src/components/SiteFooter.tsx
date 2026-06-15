"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, AtSign, Check } from "lucide-react";
import { nav } from "@/lib/content";
import { FlipLink } from "./ui/flip-links";

export function SiteFooter() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <footer className="mt-8 border-t border-line bg-paper-2">
      {/* Big flip-link navigation */}
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-6">
        <p className="label mb-6">Hungry to start?</p>
        <nav className="flex flex-col gap-1 sm:gap-2">
          <FlipLink href="#work">Work</FlipLink>
          <FlipLink href="#story">Story</FlipLink>
          <FlipLink href="#pricing">Pricing</FlipLink>
          <FlipLink href="#contact">Contact</FlipLink>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 64 64" className="size-8" aria-hidden>
                <path
                  d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5 16 53 8.5 44 9 33.5 9.4 24 16.5 16 26 13.5c7-1.8 13.5-.5 18.5 5z"
                  fill="var(--color-mango)"
                />
                <path
                  d="M40 14c2-4 6.5-6 10.5-5.5C49 12 45.5 15 41.5 15.5 41 15 40.5 14.5 40 14z"
                  fill="var(--color-leaf)"
                />
              </svg>
              <span className="font-display text-2xl font-bold">Mango</span>
            </div>
            <p className="mt-4 max-w-sm text-ink-soft text-pretty">
              A brand &amp; growth studio for restaurants and food businesses.
              We build websites that are{" "}
              <span className="font-hand text-xl text-terracotta">ripe for growth.</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-7 max-w-sm">
              <label htmlFor="email" className="text-sm font-medium">
                Get one sharp restaurant-marketing idea a month
              </label>
              <div className="mt-2.5 flex items-center gap-2 rounded-full border border-line bg-card p-1.5 pl-4 focus-within:border-ink">
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@restaurant.com"
                  disabled={sent}
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-terracotta"
                  aria-label="Subscribe"
                >
                  {sent ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
                </button>
              </div>
              {sent && (
                <p className="mt-2 text-sm text-leaf">Thanks — keep an eye on your inbox. 🥭</p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterCol title="Explore" links={nav} />
            <FooterCol
              title="Services"
              links={[
                { label: "Brand & menu", href: "#services" },
                { label: "Websites", href: "#services" },
                { label: "Local SEO", href: "#services" },
                { label: "Revenue streams", href: "#services" },
              ]}
            />
            <FooterCol
              title="Studio"
              links={[
                { label: "Our story", href: "#story" },
                { label: "The Method", href: "#method" },
                { label: "Pricing", href: "#pricing" },
                { label: "Start a project", href: "#contact" },
              ]}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mango Studio · Sydney, made with care.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 link-underline"
              aria-label="Instagram"
            >
              <AtSign className="size-4" /> Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="label">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
