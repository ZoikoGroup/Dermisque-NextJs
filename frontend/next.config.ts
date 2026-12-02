import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // the Black Friday 2026 campaign page was removed after the sale
    return [{ source: "/black-friday", destination: "/shop", permanent: false }];
  },
  experimental: {
    serverActions: { bodySizeLimit: "6mb" }, // admin image uploads
  },
};

export default nextConfig;
