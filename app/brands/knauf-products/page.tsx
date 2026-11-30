import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Knauf CEILING Solutions | Каталог стельових систем AMF та Armstrong",

  description:
    "Каталог Knauf Ceiling Solutions: Armstrong Plain, Retail, Sahara Tegular, CleanSpace, Ecomin, Hygena та Thermatex. Підвісні стельові системи для комерційних і громадських об'єктів.",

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

  openGraph: {
    title: "Knauf CEILING Solutions",
    description:
      "Каталог стельових систем AMF та Armstrong для офісів, лікарень, освітніх і громадських просторів.",
    type: "website",
  },
};

export default function KnaufProductsPage() {
  const products = [
    {
      name: "Armstrong Plain",
      href: "/products/Armstrong-Plain",
    },
    {
      name: "Armstrong Retail",
      href: "/products/Armstrong-Retail",
    },
    {
      name: "Armstrong Sahara Tegular",
      href: "/products/Armstrong-Sahara-Tegular",
    },
    {
      name: "CleanSpace Essential",
      href: "/products/cleanspace-essential",
    },
    {
      name: "KCS AMF Ecomin Filigran",
      href: "/products/KCS-AMF-ECOMIN-Filigran",
    },
    {
      name: "KCS AMF Ecomin Orbit",
      href: "/products/KCS-AMF-Ecomin-Orbit",
    },
    {
      name: "KCS AMF Ecomin Planet",
      href: "/products/KCS-AMF-Ecomin-Planet",
    },
    {
      name: "KCS AMF Hygena Plain",
      href: "/products/KCS-AMF-Hygena-Plain",
    },
    {
      name: "KCS AMF Thermatex Antaris",
      href: "/products/KCS-AMF-Thermatex-Antaris",
    },
  ];

  return (
    <main className="bg-white">
      <section className="py-12">
        <div className="mx-auto flex flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
            KNAUF
          </p>

          <h1 className="mt-3 text-5xl font-bold text-sky-900">
            Knauf CEILING Solutions
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Каталог стельових рішень AMF та Armstrong
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="flex justify-center">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.name}
                href={product.href}
                className="group flex h-[180px] w-[340px] flex-col justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-sky-300 hover:shadow-2xl"
              >
                <h2 className="text-2xl font-bold text-sky-900 transition-colors duration-300 group-hover:text-sky-700">
                  {product.name}
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Стельова система Knauf Ceiling Solutions
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}