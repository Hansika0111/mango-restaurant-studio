/* ------------------------------------------------------------------ *
 * Mango — site content. A brand & growth studio FOR RESTAURANTS
 * and food businesses. Realistic placeholder copy & case studies.
 * Imagery uses example Unsplash photos for now.
 * ------------------------------------------------------------------ */

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Method", href: "#method" },
  { label: "Story", href: "#story" },
  { label: "Pricing", href: "#pricing" },
];

export const stats = [
  { value: 3.4, suffix: "×", decimals: 1, label: "Avg. lift in online bookings after launch" },
  { value: 92, suffix: "", decimals: 0, label: "Mobile performance score, median build" },
  { value: 48, suffix: "", decimals: 0, label: "Restaurants & food brands grown since 2019" },
  { value: 14, suffix: " days", decimals: 0, label: "From kickoff to a site that fills tables" },
];

export type Service = {
  id: string;
  num: string;
  title: string;
  blurb: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "brand",
    num: "01",
    title: "Brand & menu identity",
    blurb:
      "The story only your kitchen can tell — turned into a look, a voice and a menu people photograph. We bottle the feeling of your room and put it everywhere, from the logo to the last page of the wine list.",
    points: ["Naming & messaging", "Logo & visual identity", "Menu & print design", "Food photography direction"],
  },
  {
    id: "web",
    num: "02",
    title: "Websites that fill tables",
    blurb:
      "Fast, mobile-first sites built to turn hungry browsers into booked tables — not just to look pretty. Real HTML menus Google can read, and a 'Book a table' button that's never more than a tap away.",
    points: ["Conversion-first design", "Booking integration", "HTML menus, no PDFs", "Mobile-first, always"],
  },
  {
    id: "growth",
    num: "03",
    title: "Local growth & SEO",
    blurb:
      "89% of diners research on their phone before they choose. We make sure that when someone nearby searches 'best dinner near me', it's your restaurant Google serves up first.",
    points: ["Local & maps SEO", "Google Business Profile", "Reviews & ratings", "Landing pages"],
  },
  {
    id: "care",
    num: "04",
    title: "Revenue & momentum",
    blurb:
      "A great restaurant site earns between visits, too. We bolt on the revenue streams that keep it paying for itself — gift cards, events, set menus and online ordering — then tune it month after month.",
    points: ["Gift cards & vouchers", "Events & functions", "Online ordering", "Monthly reporting"],
  },
];

export type CaseStudy = {
  id: string;
  client: string;
  category: string;
  title: string;
  result: string;
  metric: string;
  metricLabel: string;
  image: string;
  tags: string[];
  accent: string;
};

export const work: CaseStudy[] = [
  {
    id: "saffron",
    client: "Saffron Lane",
    category: "Modern Indian",
    title: "A neighbourhood kitchen, booked out by Friday",
    result: "+212% online reservations in the first quarter",
    metric: "+212%",
    metricLabel: "reservations",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    tags: ["Brand", "Website", "Booking"],
    accent: "var(--color-terracotta)",
  },
  {
    id: "forno",
    client: "Forno",
    category: "Wood-fired pizzeria",
    title: "From a quiet midweek to a sell-out online order book",
    result: "3.1× online orders within two months",
    metric: "3.1×",
    metricLabel: "online orders",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    tags: ["Ordering", "Identity", "SEO"],
    accent: "var(--color-mango-deep)",
  },
  {
    id: "tide",
    client: "Tide Coffee",
    category: "Café · 3 sites",
    title: "One brand, three suburbs, top of the map in all",
    result: "#1 local ranking for ‘coffee near me’ in all 3 areas",
    metric: "#1",
    metricLabel: "local rank",
    image:
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1200&q=80",
    tags: ["Multi-venue", "Local SEO", "Web"],
    accent: "var(--color-leaf)",
  },
  {
    id: "bakery",
    client: "Little Lane Bakery",
    category: "Artisan bakery",
    title: "Pre-orders you can finish before the coffee cools",
    result: "68% of weekend pre-orders now placed on mobile",
    metric: "68%",
    metricLabel: "mobile pre-orders",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
    tags: ["UX", "Mobile-first", "Ordering"],
    accent: "var(--color-terracotta-deep)",
  },
];

export const logos = [
  "Saffron Lane",
  "Forno",
  "Tide Coffee",
  "Little Lane Bakery",
  "Harvest Grocer",
  "The Wine Cellar",
  "Maya's Kitchen",
  "Olive & Vine",
];

export type Step = {
  num: string;
  title: string;
  body: string;
};

export const process: Step[] = [
  {
    num: "01",
    title: "Taste the concept",
    body: "We interview you like a food writer. Why does this place exist? What's on the plate that ten thousand other kitchens can't make? That answer becomes the spine of everything.",
  },
  {
    num: "02",
    title: "Design to convert",
    body: "Every pixel earns its place. We lead with the food, put your reviews and hats up top, and make sure 'Book a table' is never more than a tap away — on any screen.",
  },
  {
    num: "03",
    title: "Build it fast & clean",
    body: "Hand-built on modern tech. No bloat, no autoplay music, no PDF menus. Fast pages Google can actually read — and hungry diners actually enjoy.",
  },
  {
    num: "04",
    title: "Launch & keep the tables full",
    body: "We measure what happens, then improve it. Gift cards, events, set menus, online ordering — we turn your site into an engine that keeps the bookings coming.",
  },
];

/* The 8 universal principles from the playbook — Mango's method. */
export const principles = [
  { n: "01", t: "Lead with the food, not the logo", d: "The hero shot is your first pitch. Museum-quality food photography is the highest-ROI thing a restaurant can invest in." },
  { n: "02", t: "Book a table in three taps", d: "The booking button follows the diner everywhere. Always visible, never more than three taps from a confirmed reservation." },
  { n: "03", t: "Tell the story only you can tell", d: "Generic copy is invisible. We find the chef, the reason, the obsession — and make it the spine of every page." },
  { n: "04", t: "Credentials above the fold", d: "Hats, stars, reviews, years in business. Trust gets earned before the diner ever reaches the booking button." },
  { n: "05", t: "Design for the phone first", d: "89% of restaurant research happens on mobile. If it doesn't sing on a 6-inch screen, it doesn't ship." },
  { n: "06", t: "Kill the PDF menu", d: "Real HTML menus Google can index and diners can read. No downloads, no pinch-to-zoom, no outdated prices." },
  { n: "07", t: "Silence is hospitality", d: "No autoplay music, no loading gates. Quiet, fast and clear is the most hospitable design there is." },
  { n: "08", t: "Build revenue into the site", d: "Gift cards, events, online orders — every extra stream is a reason to come back and spend between visits." },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We went from a website we were quietly embarrassed by to one diners actually compliment. Bookings doubled in two months. Hansika just gets hospitality.",
    name: "Priya Menon",
    role: "Owner, Saffron Lane",
    avatar: "https://i.pravatar.cc/160?img=45",
  },
  {
    quote:
      "Mango didn't just make us look good — they made us findable. We're now top of the map for our area and the online orders haven't stopped.",
    name: "Daniel Cooper",
    role: "Founder, Tide Coffee",
    avatar: "https://i.pravatar.cc/160?img=12",
  },
  {
    quote:
      "They killed our clunky PDF menu and the difference was instant. Two weeks, plain-English the whole way, and our Friday nights are full again. Worth every cent.",
    name: "Marco Rossi",
    role: "Chef-owner, Forno",
    avatar: "https://i.pravatar.cc/160?img=15",
  },
];

export type Plan = {
  id: string;
  name: string;
  best: boolean;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  {
    id: "spark",
    name: "The Spark",
    best: false,
    price: "$2,400",
    cadence: "one-off",
    tagline: "A single, sharp page built to take bookings.",
    features: [
      "One-page conversion site",
      "HTML menu (no more PDFs)",
      "Booking button built in",
      "Mobile-first, lightning fast",
      "Live in ~10 days",
    ],
    cta: "Start small",
  },
  {
    id: "ripe",
    name: "Ripe",
    best: true,
    price: "$6,900",
    cadence: "one-off",
    tagline: "The full brand + restaurant website package.",
    features: [
      "Brand & menu identity",
      "Up to 6-page custom site",
      "Food photography direction",
      "Booking + local SEO",
      "Gift cards & events built in",
      "Live in ~3 weeks",
    ],
    cta: "Most popular",
  },
  {
    id: "orchard",
    name: "The Orchard",
    best: false,
    price: "$850",
    cadence: "/ month",
    tagline: "We stay on as your growth partner.",
    features: [
      "Ongoing optimisation",
      "Seasonal menu updates",
      "New landing pages",
      "Local SEO & reviews",
      "Priority support",
    ],
    cta: "Keep growing",
  },
];

export const faqs = [
  {
    q: "Do I need to have everything figured out first?",
    a: "Not at all. Most of our clients come to us with a wonderful restaurant and a not-so-wonderful website. Figuring out the story, the menu structure and the strategy is literally the first thing we do together.",
  },
  {
    q: "What if I don't have good food photography?",
    a: "Food photography is the single highest-ROI investment a restaurant can make, so we treat it as part of the job — we'll art-direct a shoot or source the right imagery before a single dish goes live.",
  },
  {
    q: "Can you replace my PDF menu and connect bookings?",
    a: "Absolutely — it's our favourite fix. We rebuild your menu as fast, searchable HTML and integrate whichever booking platform you use, so a diner can go from your homepage to a confirmed table in three taps.",
  },
  {
    q: "How long does a project actually take?",
    a: "A single booking-focused landing page can be live in about ten days. A full brand-and-website build is usually three weeks. We move fast because we've done this for dozens of kitchens.",
  },
];
