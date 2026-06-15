import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { SmokeyCursor } from "@/components/ui/smokey-cursor-effect";
import { ContactDialog } from "@/components/ui/contact-dialog";

/* Warm editorial display serif — the "voice" of the brand */
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
});

/* Clean, legible workhorse for body + UI */
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* Hand-drawn accent for playful annotations */
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mango.studio"),
  title: {
    default: "Mango — Ripe for growth",
    template: "%s · Mango",
  },
  description:
    "Mango is a brand & growth studio for restaurants and food businesses. We design websites built to fill tables and turn hungry browsers into bookings — not just to impress. Founded by Hansika.",
  keywords: [
    "restaurant web design",
    "restaurant branding",
    "hospitality marketing",
    "restaurant SEO",
    "menu design",
    "restaurant booking website",
  ],
  openGraph: {
    title: "Mango — Ripe for growth",
    description:
      "A brand & growth studio for restaurants and food businesses. Websites built to fill tables.",
    type: "website",
    locale: "en_AU",
  },
  icons: {
    icon: [{ url: "/mango.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SmokeyCursor />
        {children}
        <ContactDialog />
      </body>
    </html>
  );
}
