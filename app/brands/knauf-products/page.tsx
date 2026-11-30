import Link from "next/link";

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
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-sky-900 mb-4">
        Knauf CEILING Solutions
      </h1>

      <p className="text-slate-600 text-lg mb-12">
        Каталог стельових рішень AMF та Armstrong.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link
            key={product.name}
            href={product.href}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all"
          >
            <h2 className="text-xl font-semibold text-sky-900">
              {product.name}
            </h2>
          </Link>
        ))}
      </div>
    </main>
  );
}