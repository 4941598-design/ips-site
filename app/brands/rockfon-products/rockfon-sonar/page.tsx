import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rockfon Sonar – акустична стельова система | IPS",

  description:
    "Rockfon Sonar — акустична стельова система з найвищим класом звукопоглинання A. Рішення для офісів, навчальних закладів та громадських просторів.",

  keywords: [
    "Rockfon Sonar",
    "акустична стеля",
    "Rockfon Україна",
    "звукопоглинання",
    "стеля для офісу",
    "акустичні рішення",
  ],

  alternates: {
    canonical: "/brands/rockfon-products/rockfon-sonar",
  },
};
export default function RockfonSonarPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
            ROCKFON
          </p>
          

          <h1 className="mt-3 text-5xl font-bold lg:text-6xl">
            Rockfon Sonar
          </h1>

          <p className="mx-auto max-w-4xl px-6 text-center">
            Акустична стельова система для офісів, освітніх та громадських просторів.
          </p>
          
        </div>
        </section>
        <section className="py-6">
  <div className="mx-auto max-w-6xl px-6">
    <a
      href="/brands/rockfon-products"
      className="text-sky-700 hover:text-sky-900 font-medium"
    >
      ← Повернутися до каталогу
    </a>
  </div>
  
</section>


<section className="py-20">
      
  <div className="mx-auto max-w-6xl px-6">

    <div className="grid gap-12 lg:grid-cols-2">

      <div>
        <img
          src="/images/products/rockfon/rockfon-sonar.jpg"
          alt="Rockfon Sonar"
          className="w-full rounded-3xl shadow-xl"
        />
      </div>

      <div>
        <h2 className="text-3xl font-bold text-sky-900">
          Опис продукту
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Rockfon Sonar — акустична стельова плита з кам’яної вати,
          що забезпечує високий рівень звукопоглинання та комфортну
          акустику в приміщенні.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Має коефіцієнт звукопоглинання αw = 1,00, що відповідає
          найвищому класу звукопоглинання A.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Доступна для монтажу як на відкритій, так і на прихованій
          підвісній системі, що дає змогу реалізовувати різні дизайнерські рішення.
        </p>
        <h2 className="text-3xl font-bold text-sky-900">
  Основні переваги
</h2>

<div className="mt-6 space-y-6 text-lg leading-8 text-slate-600">

  <p>
    <strong className="text-sky-900">αw = 1,00</strong> —
    максимальний рівень звукопоглинання, що забезпечує
    комфортну акустику в приміщенні.
  </p>

  <p>
    <strong className="text-sky-900">Клас A</strong> —
    найвищий клас акустичного комфорту відповідно
    до міжнародних стандартів.
  </p>

  <p>
    <strong className="text-sky-900">Кам’яна вата</strong> —
    надійний, довговічний та негорючий матеріал
    з високими експлуатаційними характеристиками.
  </p>

  <p>
    <strong className="text-sky-900">Гнучкий монтаж</strong> —
    можливість встановлення на відкритій або прихованій
    підвісній системі залежно від дизайнерського рішення.
  </p>

</div>

      </div>

    </div>

  </div>
</section>
<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-6xl px-6">

    
  </div>
</section>
<section className="bg-slate-50 py-16">
  <div className="mx-auto max-w-6xl px-6">
    <h2 className="text-3xl font-bold text-sky-900">
      Інші рішення Rockfon
    </h2>

    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <a
        href="/brands/rockfon-products/rockfon-medicare"
        className="rounded-xl border p-4 hover:bg-slate-100"
      >
        Rockfon MediCare
      </a>

      <a
        href="/brands/rockfon-products/rockfon-eclipse"
        className="rounded-xl border p-4 hover:bg-slate-100"
      >
        Rockfon Eclipse
      </a>

      <a
        href="/brands/rockfon-products/rockfon-industrial"
        className="rounded-xl border p-4 hover:bg-slate-100"
      >
        Rockfon Industrial
      </a>
    </div>
  </div>
</section>
    </main>
  );
}