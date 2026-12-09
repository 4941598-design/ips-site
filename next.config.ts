import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Товари переїхали з /products/<slug> у /brands/<бренд>-products/<slug>
  async redirects() {
    return [
      { source: "/products/:slug(kraft-.*)", destination: "/brands/kraft-products/:slug", permanent: true },
      { source: "/products/:slug(rockfon-.*|cleanspace-essential)", destination: "/brands/rockfon-products/:slug", permanent: true },
      { source: "/products/:slug(Armstrong-.*|KCS-AMF-.*|Thermatex-.*)", destination: "/brands/knauf-products/:slug", permanent: true },
      { source: "/brands/KCS-Heradesign-produkts", destination: "/brands/heradesign-products", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
