import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Knauf Ceiling Solutions | Каталог стельових систем AMF та Armstrong",

  description:
    "Каталог Knauf Ceiling Solutions: Armstrong Plain, Retail, Sahara Tegular, CleanSpace, Ecomin, Hygena та Thermatex. Підвісні стельові системи для комерційних і громадських об’єктів.",

  keywords: [
    "Knauf Ceiling Solutions",
    "Armstrong",
    "AMF",
    "каталог Knauf",
    "мінераловолокнисті стелі",
    "підвісні стелі",
    "Thermatex",
    "Hygena",
    "Ecomin",
    "CleanSpace",
  ],

  alternates: {
    canonical: "/brands/knauf-products",
  },

  openGraph: {
    title: "Knauf Ceiling Solutions",
    description:
      "Каталог стельових систем AMF та Armstrong для офісів, лікарень, освітніх і громадських просторів.",
    type: "website",
  },
};

export default function KnaufProductsPage() {
  const products = [
  {
  name: "Armstrong Plain Board",
  image: "/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg",
  href: "/brands/knauf-products/Armstrong-Plain",
},
{
  name: "Armstrong Plain Tegular 15/24",
  image: "/images/products/knauf/Armstrong-Plain-Tegulars/Armstrong-Plain-Tegulars.jpg",
  href: "/brands/knauf-products/Armstrong-Plain-Tegulars",
},
  {
    name: "Armstrong Retail",
    image: "/images/products/knauf/Armstrong-Retail/Armstrong-Retail.jpg",
    href: "/brands/knauf-products/Armstrong-Retail",
  },
  {
    name: "Armstrong Sahara Tegular",
    image: "/images/products/knauf/Armstrong-Sahara-Tegular/Armstrong-Sahara-Tegular.jpg",
    href: "/brands/knauf-products/Armstrong-Sahara-Tegular",
  },
  {
    name: "KCS AMF Ecomin Filigran",
    image: "/images/products/knauf/KCS-AMF-ECOMIN-Filigran/KCS-AMF-ECOMIN-Filigran.jpg",
    href: "/brands/knauf-products/KCS-AMF-ECOMIN-Filigran",
  },
  {
    name: "KCS AMF Ecomin Orbit",
    image: "/images/products/knauf/KCS-AMF-Ecomin-Orbit/KCS-AMF-Ecomin-Orbit.jpg",
    href: "/brands/knauf-products/KCS-AMF-Ecomin-Orbit",
  },
  {
    name: "KCS AMF Ecomin Planet",
    image: "/images/products/knauf/KCS-AMF-Ecomin-Planet/KCS-AMF-Ecomin-Planet.jpg",
    href: "/brands/knauf-products/KCS-AMF-Ecomin-Planet",
  },
  {
    name: "KCS AMF Hygena Plain",
    image: "/images/products/knauf/KCS-AMF-Hygena-Plainу/KCS-AMF-Hygena-Plainу.jpg",
    href: "/brands/knauf-products/KCS-AMF-Hygena-Plain",
  },
  {
    name: "KCS AMF Thermatex Antaris",
    image: "/images/products/knauf/KCS-AMF-Thermatex-Antaris/KCS-AMF-Thermatex-Antaris.jpg",
    href: "/brands/knauf-products/KCS-AMF-Thermatex-Antaris",
  },
  {
  name: "THERMATEX Feinstratos Tegular",
  href: "/brands/knauf-products/Thermatex-Feinstratos-Tegular",
  image:
    "/images/products/knauf/Armstrong-Plain-Tegulars/Armstrong-Plain-Tegulars.jpg",
  description:
    "Мінераловолокниста стельова плита з кромкою Tegular та тонкою текстурованою поверхнею для офісних і громадських інтер’єрів.",
},
];

  return (
    <main className="bg-white">
      <section className="px-6 py-12 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
            KNAUF
          </p>

          <h1 className="mt-3 text-5xl font-bold text-sky-900">
            Knauf Ceiling Solutions
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Каталог стельових рішень AMF та Armstrong
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:gap-8">
            {products.map((product) => (
              <Link
  key={product.name}
  href={product.href}
  className="group block w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-sky-300 hover:shadow-2xl"
>
  <img
    src={product.image}
    alt={product.name}
    className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    loading="lazy"
  />

  <div className="flex h-[72px] items-center justify-center p-4">
    <h2 className="text-center text-xl font-bold leading-tight text-sky-900">
      {product.name}
    </h2>
  </div>
</Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}