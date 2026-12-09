export type CatalogLink = { name: string; href: string };

export const BRAND_CATALOGS: Record<string, { label: string; href: string; products: CatalogLink[] }> = {
  rockfon: {
    label: "Rockfon",
    href: "/brands/rockfon-products",
    products: [
      { name: "Rockfon Sonar", href: "/brands/rockfon-products/rockfon-sonar" },
      { name: "CleanSpace Essential", href: "/brands/rockfon-products/cleanspace-essential" },
      { name: "Rockfon Eclipse", href: "/brands/rockfon-products/rockfon-eclipse" },
      { name: "Rockfon Blanka dB", href: "/brands/rockfon-products/rockfon-blanka-db" },
      { name: "Rockfon Eclipse Colour", href: "/brands/rockfon-products/rockfon-eclipse-colour" },
      { name: "Rockfon Industrial", href: "/brands/rockfon-products/rockfon-industrial" },
      { name: "Rockfon Contour", href: "/brands/rockfon-products/rockfon-contour" },
      { name: "Rockfon Color-all", href: "/brands/rockfon-products/rockfon-color-all" },
    ],
  },
  knauf: {
    label: "Knauf Ceiling Solutions",
    href: "/brands/knauf-products",
    products: [
      { name: "Armstrong Plain Board", href: "/brands/knauf-products/Armstrong-Plain" },
      { name: "Armstrong Plain Tegular 15/24", href: "/brands/knauf-products/Armstrong-Plain-Tegulars" },
      { name: "Armstrong Retail", href: "/brands/knauf-products/Armstrong-Retail" },
      { name: "Armstrong Sahara Tegular", href: "/brands/knauf-products/Armstrong-Sahara-Tegular" },
      { name: "KCS AMF Ecomin Filigran", href: "/brands/knauf-products/KCS-AMF-ECOMIN-Filigran" },
      { name: "KCS AMF Ecomin Orbit", href: "/brands/knauf-products/KCS-AMF-Ecomin-Orbit" },
      { name: "KCS AMF Ecomin Planet", href: "/brands/knauf-products/KCS-AMF-Ecomin-Planet" },
      { name: "KCS AMF Hygena Plain", href: "/brands/knauf-products/KCS-AMF-Hygena-Plain" },
      { name: "KCS AMF Thermatex Antaris", href: "/brands/knauf-products/KCS-AMF-Thermatex-Antaris" },
      { name: "THERMATEX Feinstratos Tegular", href: "/brands/knauf-products/Thermatex-Feinstratos-Tegular" },
    ],
  },
  kraft: {
    label: "KRAFT",
    href: "/brands/kraft-products",
    products: [
      { name: "KRAFT Clip-In", href: "/brands/kraft-products/kraft-clip-in" },
      { name: "KRAFT Кубоподібна рейка", href: "/brands/kraft-products/kraft-cube-rail" },
      { name: "KRAFT Fortis", href: "/brands/kraft-products/kraft-fortis" },
      { name: "KRAFT Nova", href: "/brands/kraft-products/kraft-nova" },
      { name: "KRAFT Grilyato Classic", href: "/brands/kraft-products/kraft-grilyato-classic" },
      { name: "KRAFT Grilyato GLK", href: "/brands/kraft-products/kraft-grilyato-glk" },
      { name: "KRAFT Grilyato Pyramid", href: "/brands/kraft-products/kraft-grilyato-pyramid" },
      { name: "KRAFT LED", href: "/brands/kraft-products/kraft-led" },
      { name: "KRAFT Mesh", href: "/brands/kraft-products/kraft-mesh" },
      { name: "KRAFT Metal Ceiling Panels", href: "/brands/kraft-products/kraft-metal-ceiling-panels" },
      { name: "KRAFT Пластинчаста рейка", href: "/brands/kraft-products/kraft-plate-baffle" },
    ],
  },
  heradesign: {
    label: "HERADESIGN®",
    href: "/brands/heradesign-products",
    products: [],
  },
};
