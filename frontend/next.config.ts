import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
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
    // one hop each; the host (dermisque.com -> www) and trailing-slash redirects run before these
    const moved = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      // the Black Friday 2026 campaign page was removed after the sale
      { source: "/black-friday", destination: "/shop", permanent: false },
      // checkout pages renamed (DERM-WEB-URL-001); query strings such as Stripe's payment_intent carry over
      moved("/order-success/:orderNumber", "/checkout/confirmation/:orderNumber"),
      moved("/checkout/complete", "/checkout/payment-return"),
      // old WordPress addresses still indexed by search engines
      moved("/home-2", "/"),
      moved("/product/dermisque-3x-aloe-glow", "/product/aloe-glow-face-serum"),
      moved("/product/dermisque-3x-dark-spot-corrector", "/product/dark-spot-corrector-face-serum"),
      moved("/product/skin-hydrating-serum", "/product/skin-hydrating-face-serum"),
      moved("/product/skin-brightening-serum", "/product/skin-brightening-face-serum"),
      moved("/product/dermisque-3x-hair-growth", "/product/hair-growth-serum"),
    ];
  },
  experimental: {
    serverActions: { bodySizeLimit: "6mb" }, // admin image uploads
  },
};

export default nextConfig;
