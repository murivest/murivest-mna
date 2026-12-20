import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are pre-optimised at build time (fixed dimensions, quality-tuned
  // JPEG); skip the runtime optimiser so `next start` needs no sharp binary.
  images: { unoptimized: true },
};

export default nextConfig;
