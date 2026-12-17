import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Каталог KRAFT | Металеві стельові системи, грильято та рейкові стелі",

  description:
    "Каталог продукції KRAFT: Clip-In, Fortis, Nova, кубоподібні рейки, Grilyato, Mesh, LED профілі та металеві стельові панелі. Архітектурні стельові системи для офісів, ТРЦ, аеропортів і громадських просторів.",

  keywords: [
    "KRAFT",
    "каталог KRAFT",
    "металеві стельові системи",
    "стеля KRAFT",
    "KRAFT Clip-In",
    "KRAFT Fortis",
    "KRAFT Nova",
    "KRAFT Grilyato",
    "KRAFT Mesh",
    "кубоподібна рейка",
    "рейкова стеля",
    "грильято",
    "металеві підвісні стелі",
    "архітектурні стелі",
    "стельові системи",
  ],

  alternates: {
    canonical: "/brands/kraft-products",
  },

  openGraph: {
    title: "Каталог KRAFT",
    description:
      "Металеві стельові системи KRAFT: Clip-In, Nova, Fortis, Grilyato, Mesh, LED та інші архітектурні рішення.",
    type: "website",
  },

};
const products = [
  {
    name: "KRAFT Clip-In",
    image: "/images/products/kraft/clip-in/KRAFT-Clip-In-1.jpg",
    link: "/brands/kraft-products/kraft-clip-in",
  },
  {
    name: "KRAFT Кубоподібна рейка",
    image: "/images/products/kraft/cube-rail/cube.jpg",
    link: "/brands/kraft-products/kraft-cube-rail",
  },
  {
    name: "KRAFT Fortis",
    image: "/images/products/kraft/fortis/fortis.jpg",
    link: "/brands/kraft-products/kraft-fortis",
  },
  {
    name: "KRAFT Nova",
    image: "/images/products/kraft/nova/nova.jpg",
    link: "/brands/kraft-products/kraft-nova",
  },
  {
    name: "KRAFT Grilyato Classic",
    image: "/images/products/kraft/grilyato-classic/grilyato-classic.jpg",
    link: "/brands/kraft-products/kraft-grilyato-classic",
  },
  {
    name: "KRAFT Grilyato GLK",
    image: "/images/products/kraft/grilyato-glk/grilyato-glk-1.jpg",
    link: "/brands/kraft-products/kraft-grilyato-glk",
  },
  {
    name: "KRAFT Grilyato Pyramid",
    image: "/images/products/kraft/grilyato-pyramid/grilyato-pyramid.jpg",
    link: "/brands/kraft-products/kraft-grilyato-pyramid",
  },
  {
    name: "KRAFT LED",
    image: "/images/products/kraft/led/t-led.jpg",
    link: "/brands/kraft-products/kraft-led",
  },
  {
    name: "KRAFT Mesh",
    image: "/images/products/kraft/mesh/mesh.jpg",
    link: "/brands/kraft-products/kraft-mesh",
  },
  {
    name: "KRAFT Metal Ceiling Panels",
    image: "/images/products/kraft/metal-ceiling-panels/panels.jpg",
    link: "/brands/kraft-products/kraft-metal-ceiling-panels",
  },
  {
    name: "KRAFT Пластинчаста рейка",
    image: "/images/products/kraft/plate-baffle/plate-baffle.jpg",
    link: "/brands/kraft-products/kraft-plate-baffle",
  },
];

export default function KraftProductsPage() {
  return (
    <main className="bg-white">
      <section className="px-6 py-12 lg:py-16">
  <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
      KRAFT
    </p>

    <h1 className="mt-3 text-5xl font-bold text-sky-900">
      Каталог KRAFT
    </h1>

    <p className="mt-4 max-w-2xl text-lg text-slate-600">
      Металеві стельові системи, грильято, рейкові конструкції,
      освітлення та дизайнерські рішення KRAFT.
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
                  className="h-[220px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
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