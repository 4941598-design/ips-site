import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://buddecor.com.ua";

  const routes = [
    "",

    "/about",
    "/contacts",
    "/projects",
    "/architects",
    "/brands",

    "/brands/heradesign",
"/brands/heradesign-products",
    "/brands/rockfon",
    "/brands/rockfon-products",

    "/brands/kraft",
    "/brands/kraft-products",

    "/brands/knauf",
    "/brands/knauf-products",

    "/brands/rockfon-products/cleanspace-essential",

    "/brands/rockfon-products/rockfon-sonar",
    "/brands/rockfon-products/rockfon-eclipse",
    "/brands/rockfon-products/rockfon-eclipse-colour",
    "/brands/rockfon-products/rockfon-contour",
    "/brands/rockfon-products/rockfon-industrial",
    "/brands/rockfon-products/rockfon-color-all",
    "/brands/rockfon-products/rockfon-blanka-db",

    "/brands/kraft-products/kraft-fortis",
    "/brands/kraft-products/kraft-nova",
    "/brands/kraft-products/kraft-clip-in",
    "/brands/kraft-products/kraft-cube-rail",
    "/brands/kraft-products/kraft-grilyato-classic",
    "/brands/kraft-products/kraft-grilyato-glk",
    "/brands/kraft-products/kraft-grilyato-pyramid",
    "/brands/kraft-products/kraft-led",
    "/brands/kraft-products/kraft-mesh",
    "/brands/kraft-products/kraft-metal-ceiling-panels",
    "/brands/kraft-products/kraft-plate-baffle",

    "/brands/knauf-products/Armstrong-Plain",
    "/brands/knauf-products/Armstrong-Plain-Tegulars",
    "/brands/knauf-products/Armstrong-Retail",
    "/brands/knauf-products/Armstrong-Sahara-Tegular",

    "/brands/knauf-products/Thermatex-Feinstratos-Tegular",

    "/brands/knauf-products/KCS-AMF-ECOMIN-Filigran",
    "/brands/knauf-products/KCS-AMF-Ecomin-Orbit",
    "/brands/knauf-products/KCS-AMF-Ecomin-Planet",
    "/brands/knauf-products/KCS-AMF-Hygena-Plain",
    "/brands/knauf-products/KCS-AMF-Thermatex-Antaris",
    "/projects/medical",
"/projects/offices",
"/projects/education",
"/projects/horeca",
"/projects/retail",
"/projects/sports",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority:
      route === ""
        ? 1.0
        : /^\/brands\/[^/]+-products\/[^/]+$/.test(route)
        ? 0.9
        : route.startsWith("/brands/")
        ? 0.8
        : 0.7,
  }));
}