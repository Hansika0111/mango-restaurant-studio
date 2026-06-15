"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, Check, Mail } from "lucide-react";

/**
 * ContactDialog — a warm, on-brand enquiry form modal.
 *
 * Self-wiring: it opens whenever the user clicks any `<a href="#contact">`
 * anywhere on the site (header, hero, pricing, footer, mobile bar…), or when
 * `window.dispatchEvent(new Event("mango:open-contact"))` is fired. Mount it
 * once, globally — no other component needs to change.
 */

const PROJECT_TYPES = [
  "A brand-new website",
  "A rebrand + website",
  "Menu + online bookings",
  "Local SEO & growth",
  "Not sure yet — let's chat",
];

const inputClass =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink focus:ring-2 focus:ring-mango/30";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export function ContactDialog() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Open on any #contact link click, or a custom event.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.('a[href="#contact"]');
      if (link) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("click", onClick);
    window.addEventListener("mango:open-contact", onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("mango:open-contact", onOpen);
    };
  }, []);

  // Lock scroll, focus first field, close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstFieldRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  function close() {
    setOpen(false);
    // Reset a moment later so the closing animation doesn't flicker.
    setTimeout(() => setSent(false), 350);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Contact Mango"
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={close}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92vh] w-full max-w-lg overflow-auto rounded-3xl border border-line bg-paper p-6 shadow-[0_40px_90px_-30px_rgba(34,26,16,0.55)] sm:p-8"
          >
            <button
              onClick={close}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-line bg-card text-ink-soft transition-colors hover:text-ink"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            {!sent ? (
              <>
                {/* Header */}
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 64 64" className="size-7" aria-hidden>
                    <path
                      d="M44.5 18.5c6 5 8.5 13 5 21.5C45.5 50 35 56 26 54.5 16 53 8.5 44 9 33.5 9.4 24 16.5 16 26 13.5c7-1.8 13.5-.5 18.5 5z"
                      fill="var(--color-mango)"
                    />
                    <path
                      d="M40 14c2-4 6.5-6 10.5-5.5C49 12 45.5 15 41.5 15.5 41 15 40.5 14.5 40 14z"
                      fill="var(--color-leaf)"
                    />
                  </svg>
                  <span className="label">Start a project</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-balance">
                  Let&apos;s get your tables full.
                </h2>
                <p className="mt-2 text-sm text-ink-soft text-pretty">
                  Tell us a little about your place. We read every message and
                  reply within <span className="font-medium text-ink">one business day</span> —
                  no bots, no call centre.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className={labelClass}>
                        Your name
                      </label>
                      <input
                        ref={firstFieldRef}
                        id="c-name"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Menon"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@restaurant.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-biz" className={labelClass}>
                        Restaurant / business
                      </label>
                      <input
                        id="c-biz"
                        name="business"
                        required
                        placeholder="Saffron Lane"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className={labelClass}>
                        Phone <span className="text-muted">(optional)</span>
                      </label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        placeholder="(02) 0000 0000"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-type" className={labelClass}>
                      What do you need?
                    </label>
                    <select id="c-type" name="projectType" className={inputClass} defaultValue={PROJECT_TYPES[0]}>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className={labelClass}>
                      Anything else? <span className="text-muted">(optional)</span>
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows={3}
                      placeholder="A line about your restaurant and what's not working on your current site…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-full">
                    Send enquiry
                    <ArrowUpRight className="size-4" />
                  </button>

                  <p className="text-center text-xs text-muted">
                    Prefer email? Reach us at{" "}
                    <a href="mailto:hello@mango.studio" className="font-medium text-terracotta link-underline">
                      hello@mango.studio
                    </a>
                  </p>
                </form>
              </>
            ) : (
              /* Success state */
              <div className="py-6 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                  className="mx-auto grid size-16 place-items-center rounded-full bg-leaf/15 text-leaf"
                >
                  <Check className="size-8" />
                </motion.div>
                <h2 className="mt-5 font-display text-3xl font-medium tracking-tight">
                  Thanks{name ? `, ${name.split(" ")[0]}` : ""}! 🥭
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft text-pretty">
                  Your enquiry just landed with us. We&apos;ll be in touch within
                  one business day to find a time for a free strategy call.
                </p>
                <div className="mt-6 flex flex-col items-center gap-3">
                  <button onClick={close} className="btn btn-mango">
                    Back to the site
                  </button>
                  <a
                    href="mailto:hello@mango.studio"
                    className="inline-flex items-center gap-1.5 text-sm text-ink-soft link-underline"
                  >
                    <Mail className="size-4" />
                    hello@mango.studio
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
