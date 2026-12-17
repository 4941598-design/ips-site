import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Каталог Rockfon | Акустичні стелі та дизайнерські рішення",

  description:
    "Каталог продукції Rockfon: Sonar, Eclipse, Industrial, Blanka dB, Color-all, Contour та CleanSpace Essential. Акустичні рішення для офісів, лікарень, освітніх і громадських просторів.",

  keywords: [
    "Rockfon",
    "каталог Rockfon",
    "Rockfon Sonar",
    "Rockfon Eclipse",
    "Rockfon Industrial",
    "Rockfon Blanka dB",
    "Rockfon Color-all",
    "Rockfon Contour",
    "акустичні стелі",
    "акустичні панелі",
    "підвісні стелі",
    "Rockfon Україна",
  ],

  alternates: {
    canonical: "/brands/rockfon-products",
  },

  openGraph: {
    title: "Каталог Rockfon",
    description:
      "Акустичні, гігієнічні та дизайнерські стельові рішення Rockfon.",
    type: "website",
  },
};

const products = [
  {
    name: "Rockfon Sonar",
    image: "/images/products/rockfon/rockfon-sonar.jpg",
    link: "/brands/rockfon-products/rockfon-sonar",
  },
  {
    name: "CleanSpace Essential",
    image: "/images/products/rockfon/cleanspace-essential.jpg",
    link: "/brands/rockfon-products/cleanspace-essential",
  },
  {
    name: "Rockfon Eclipse",
    image: "/images/products/rockfon/rockfon-eclipse.jpg",
    link: "/brands/rockfon-products/rockfon-eclipse",
  },
  {
    name: "Rockfon Blanka dB",
    image: "/images/products/rockfon/rockfon-blanka-db.jpg",
    link: "/brands/rockfon-products/rockfon-blanka-db",
  },
  {
    name: "Rockfon Eclipse Colour",
    image: "/images/products/rockfon/rockfon-eclipse-colour.jpg",
    link: "/brands/rockfon-products/rockfon-eclipse-colour",
  },
  {
    name: "Rockfon Industrial",
    image: "/images/products/rockfon/rockfon-industrial.jpg",
    link: "/brands/rockfon-products/rockfon-industrial",
  },
  {
    name: "Rockfon Contour",
    image: "/images/products/rockfon/rockfon-contour.jpg",
    link: "/brands/rockfon-products/rockfon-contour",
  },
  {
    name: "Rockfon Color-all",
    image: "/images/products/rockfon/rockfon-color-all.jpg",
    link: "/brands/rockfon-products/rockfon-color-all",
  },
];

export default function RockfonProductsPage() {
  return (
    <main className="bg-white">
      <section className="px-6 py-12 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
            ROCKFON
          </p>

          <h1 className="mt-3 text-5xl font-bold text-sky-900">
            Каталог Rockfon
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Акустичні, гігієнічні та дизайнерські стельові рішення Rockfon.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:gap-8">
            {products.map((product) => (
              <a
                key={product.name}
                href={product.link}
                className="group block w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-sky-300 hover:shadow-2xl"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />

                <div className="flex h-[72px] items-center justify-center p-4">
                  <h3 className="text-center text-xl font-bold leading-tight text-sky-900">
                    {product.name}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}