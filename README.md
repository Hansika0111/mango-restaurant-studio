# 🥭 Mango — *Ripe for growth*

A brand & growth studio website for **restaurants and food businesses**. Mango designs sites built to fill tables and turn hungry browsers into bookings — not just to impress.

Warm, editorial, and alive: cream paper, juicy mango-gold and terracotta accents, a display serif voice, and rich motion throughout.

## ✨ Highlights

- **Warm editorial design system** — custom Tailwind v4 theme (`src/app/globals.css`) with paper/ink/mango/terracotta/leaf tokens, Fraunces + Inter + Caveat type.
- **Animated line-art hero background** — cycling neural / flow / geometric / spiral SVG paths, themed to the Mango palette (`components/ui/mango-background-paths.tsx`).
- **"Connect with us" social band** — Instagram, TikTok, Facebook, LinkedIn pills that lift, shake and glow in brand-warm accents (`components/ui/connect-with-us.tsx`).
- **Motion everywhere** — scroll reveals, magnetic buttons, tilt cards, marquees, count-ups, a smokey cursor, and a sticky mobile CTA.
- **Accessible & considerate** — respects `prefers-reduced-motion`, semantic landmarks, focus-visible states.

## 🛠 Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (Framer Motion)
- TypeScript
- lucide-react

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## 📁 Structure

```
src/
├─ app/                  # App Router entry (layout, page, globals.css)
├─ components/           # Page sections (Hero, Services, Work, Pricing, …)
│  └─ ui/                # Reusable UI + effects (backgrounds, cursor, socials)
└─ lib/                  # Shared content + utils (edit copy in lib/content.ts)
```

Most editable copy and case studies live in [`src/lib/content.ts`](src/lib/content.ts).

## 📝 Notes

- Imagery currently uses example Unsplash photography — swap for a real shoot before launch.
- Social links in the "Connect with us" section are placeholders.

---

Built with care in Sydney. 🌏
