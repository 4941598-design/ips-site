import Link from "next/link";
import { BRAND_CATALOGS } from "../lib/catalog";

export default function BrandProductButtons({ brand }: { brand: keyof typeof BRAND_CATALOGS }) {
  const catalog = BRAND_CATALOGS[brand];
  return (
    <nav aria-label={`Продукція ${catalog.label}`} className="mt-10">
      <Link
        href={catalog.href}
        className="inline-block rounded-xl bg-amber-500 px-8 py-4 text-lg font-bold text-slate-900 shadow-md transition-colors hover:bg-amber-400"
      >
        Переглянути продукцію {catalog.label}
      </Link>

      {catalog.products.length > 0 && (
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {catalog.products.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-sky-900 transition-colors hover:border-sky-400 hover:bg-sky-50"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
