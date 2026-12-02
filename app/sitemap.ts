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
"/brands/KCS-Heradesign-produkts",
    "/brands/rockfon",
    "/brands/rockfon-products",

    "/brands/kraft",
    "/brands/kraft-products",

    "/brands/knauf",
    "/brands/knauf-products",

    "/products/cleanspace-essential",

    "/products/rockfon-sonar",
    "/products/rockfon-eclipse",
    "/products/rockfon-eclipse-colour",
    "/products/rockfon-contour",
    "/products/rockfon-industrial",
    "/products/rockfon-color-all",
    "/products/rockfon-blanka-db",

    "/products/kraft-fortis",
    "/products/kraft-nova",
    "/products/kraft-clip-in",
    "/products/kraft-cube-rail",
    "/products/kraft-grilyato-classic",
    "/products/kraft-grilyato-glk",
    "/products/kraft-grilyato-pyramid",
    "/products/kraft-led",
    "/products/kraft-mesh",
    "/products/kraft-metal-ceiling-panels",
    "/products/kraft-plate-baffle",

    "/products/Armstrong-Plain",
    "/products/Armstrong-Plain-Tegulars",
    "/products/Armstrong-Retail",
    "/products/Armstrong-Sahara-Tegular",

    "/products/Thermatex-Feinstratos-Tegular",

    "/products/KCS-AMF-ECOMIN-Filigran",
    "/products/KCS-AMF-Ecomin-Orbit",
    "/products/KCS-AMF-Ecomin-Planet",
    "/products/KCS-AMF-Hygena-Plain",
    "/products/KCS-AMF-Thermatex-Antaris",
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
        : route.startsWith("/products/")
        ? 0.9
        : route.startsWith("/brands/")
        ? 0.8
        : 0.7,
  }));
}