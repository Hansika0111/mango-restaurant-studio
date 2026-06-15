import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Example imagery for now — Unsplash. `unoptimized` keeps things robust
    // in local/dev (the browser loads directly, no server-side fetch needed).
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
    ],
  },
};

export default nextConfig;
