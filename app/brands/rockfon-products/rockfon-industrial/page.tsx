import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rockfon Industrial Black – чорні акустичні стелі | IPS",

  description:
    "Rockfon Industrial Black — чорні акустичні стельові плити з кам’яної вати для офісів, комерційних і громадських просторів. Високе звукопоглинання та сучасний індустріальний дизайн.",

  keywords: [
    "Rockfon Industrial Black",
    "Rockfon Industrial",
    "чорні акустичні стелі",
    "акустичні стельові плити",
    "індустріальні стелі",
    "Rockfon Україна",
  ],

  alternates: {
    canonical: "/brands/rockfon-products/rockfon-industrial",
  },
};
export default function RockfonIndustrialBlackPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
            ROCKFON
          </p>

          <h1 className="mt-3 text-5xl font-bold lg:text-6xl">
            Rockfon Industrial Black
          </h1>

          <p className="mx-auto max-w-4xl px-6 text-center">
            Чорна акустична стельова система для відкритих просторів.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">

          <div className="grid gap-12 lg:grid-cols-2">

            <div>
              <img
                src="/images/products/rockfon/rockfon-industrial.jpg"
                alt="Rockfon Industrial Black"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-sky-900">
                Опис продукту
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Rockfon Industrial Black — акустична стельова плита
                з кам’яної вати з чорною поверхнею, що поєднує
                високі акустичні та експлуатаційні характеристики.
              </p>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Забезпечує найвищий клас звукопоглинання A
                (αw = 1,00), ефективно зменшуючи рівень шуму
                та покращуючи акустичний комфорт у приміщенні.
              </p>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Може використовуватися як самостійне стельове
                покриття або розміщуватися за іншими конструкціями
                для створення ефекту відкритої чорної стелі.
              </p>

              <h2 className="text-3xl font-bold text-sky-900">
                Основні переваги
              </h2>

              <div className="mt-6 space-y-6 text-lg leading-8 text-slate-600">

                <p>
                  <strong className="text-sky-900">αw = 1,00</strong> —
                  максимальний рівень звукопоглинання класу A.
                </p>

                <p>
                  <strong className="text-sky-900">Клас пожежної безпеки A1</strong> —
                  найвищий рівень вогнестійкості.
                </p>

                <p>
                  <strong className="text-sky-900">Вологостійкість до 100%</strong> —
                  не деформується та зберігає свої властивості.
                </p>

                <p>
                  <strong className="text-sky-900">Чорна поверхня</strong> —
                  ідеальне рішення для відкритих інженерних комунікацій
                  та сучасних інтер’єрів.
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
    </main>
  );
}