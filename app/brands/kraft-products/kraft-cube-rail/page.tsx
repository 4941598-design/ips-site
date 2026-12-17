import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT Cube Rail – кубоподібна рейкова стеля | IPS",

  description:
    "KRAFT Cube Rail — дизайнерська металева стеля з кубоподібних рейок для офісів, ресторанів, торговельних центрів і громадських просторів. Різні розміри, кольори RAL та декори дерева.",

  keywords: [
    "KRAFT Cube Rail",
    "кубоподібна рейка",
    "кубоподібна стеля",
    "металева рейкова стеля",
    "дизайнерські підвісні стелі",
    "KRAFT Україна",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-cube-rail",
  },

  openGraph: {
    title: "KRAFT Cube Rail – кубоподібна рейкова стеля | IPS",
    description:
      "KRAFT Cube Rail — дизайнерська металева стеля з кубоподібних рейок для офісів, ресторанів, торговельних центрів і громадських просторів. Різні розміри, кольори RAL та декори дерева.",
    url: "/brands/kraft-products/kraft-cube-rail",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/cube-rail/cube.jpg",
        alt: "KRAFT Cube Rail – кубоподібна металева рейкова стеля",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT Cube Rail – кубоподібна рейкова стеля | IPS",
    description:
      "Дизайнерські кубоподібні рейкові стелі KRAFT Cube Rail для офісів, ресторанів і комерційних просторів.",
    images: [
      "/images/products/kraft/cube-rail/cube.jpg",
    ],
  },
};
export default function KraftCubeRailPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Кубоподібна рейка
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Дизайнерська рейкова стеля з металевих П-подібних профілів
              для сучасних комерційних, громадських та житлових просторів.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/cube-rail/cube.jpg"
                alt="KRAFT Кубоподібна рейка"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT Кубоподібна рейка — це сучасна дизайнерська
                  рейкова стеля, що складається з декоративних металевих
                  П-подібних профілів прямокутного або квадратного перерізу, закріплених на несучій траверсі.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Система дає змогу візуально коригувати геометрію
                  приміщення, створювати об’ємні рельєфні ефекти та
                  монтувати рейки не тільки на стелю, а й на стіни або
                  фасади будівель.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Конструкція підходить для торговельно-розважальних
                  центрів, офісів, ресторанів, автосалонів, медичних
                  клінік, басейнів, аеропортів та інших об’єктів з
                  високими вимогами до дизайну, акустичного комфорту та
                  пожежної безпеки.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Матеріал рейки:</strong> оцинкована сталь з
                    полімерним покриттям товщиною 0,45–0,5 мм.
                  </li>

                  <li>
                    <strong>Ширина рейки:</strong> 35 мм або 88 мм.
                  </li>

                  <li>
                    <strong>Висота рейки:</strong> від 35 до 105 мм.
                  </li>

                  <li>
                    <strong>Довжина рейки:</strong> до 6000 мм.
                  </li>

                  <li>
                    <strong>Тип монтажу:</strong> на жорстку або гнучку
                    траверсу чи індивідуальні кріплення.
                  </li>

                  <li>
                    <strong>Колірна гама:</strong> стандартні кольори
                    RAL, будь-який колір за шкалою RAL, декори дерева та
                    металу.
                  </li>

                  <li>
                    <strong>Клас пожежної безпеки:</strong> НГ /
                    Євроклас A1.
                  </li>

                  <li>
                    <strong>Вологостійкість:</strong> до 100% RH.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Безмежні дизайнерські можливості
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Комбінування рейок різної висоти, ширини, кольору
                      та кроку встановлення дає змогу реалізовувати
                      унікальні архітектурні рішення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Гнучкість геометрії монтажу
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Система може монтуватися за криволінійними траєкторіями та під різними кутами.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Зручний доступ до комунікацій
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Рейки легко демонтуються для обслуговування
                      інженерних систем у міжстельовому просторі.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека та вентиляція
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відкрита конструкція не перешкоджає роботі
                      вентиляції, димовидалення та пожежогасіння.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Сумісність з освітленням
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Можлива інтеграція лінійних, точкових і підвісних
                      світильників.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Довговічність та простий догляд
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Полімерне покриття захищає метал від корозії,
                      вигорання та забруднень.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Сфери застосування
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Комерційні та громадські простори
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Торговельні центри, супермаркети, бізнес-центри,
                      коворкінги, банки та конференц-зали.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      HoReCa та ритейл
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Ресторани, кафе, готелі, шоуруми, фітнес-клуби та
                      торговельні приміщення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Транспортна та соціальна інфраструктура
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аеропорти, вокзали, медичні центри, навчальні
                      заклади, басейни та вхідні групи.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}