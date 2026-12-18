import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  // Перенаправлення старих URL на актуальні адреси
  async redirects() {
    return [
      {
        source: "/gallery",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/projects/malls",
        destination: "/projects/retail",
        permanent: true,
      },
     {
        source: "/projects/restaurants",
        destination: "/projects/horeca",
        permanent: true,
      },

      // KRAFT
      {
        source: "/products/:slug(kraft-.*)",
        destination: "/brands/kraft-products/:slug",
        permanent: true,
      },

      // Rockfon
      {
        source: "/products/:slug(rockfon-.*|cleanspace-essential)",
        destination: "/brands/rockfon-products/:slug",
        permanent: true,
      },

      // Knauf
      {
        source: "/products/:slug(Armstrong-.*|KCS-AMF-.*|Thermatex-.*)",
        destination: "/brands/knauf-products/:slug",
        permanent: true,
      },

      // HERADESIGN
      {
        source: "/brands/KCS-Heradesign-produkts",
        destination: "/brands/heradesign-products",
        permanent: true,
      },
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