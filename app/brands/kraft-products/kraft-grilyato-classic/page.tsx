import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT Grilyato Classic – класичні стелі грильято | IPS",

  description:
    "KRAFT Grilyato Classic — металеві решітчасті підвісні стелі для торговельних центрів, офісів і громадських просторів. Різні розміри комірок, кольори RAL і сучасний дизайн.",

  keywords: [
    "KRAFT Grilyato Classic",
    "класичне грильято",
    "стеля грильято",
    "решітчаста стеля",
    "металеві підвісні стелі",
    "KRAFT Україна",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-grilyato-classic",
  },

  openGraph: {
    title: "KRAFT Grilyato Classic – класичні стелі грильято | IPS",
    description:
      "KRAFT Grilyato Classic — металеві решітчасті підвісні стелі для торговельних центрів, офісів і громадських просторів. Різні розміри комірок, кольори RAL і сучасний дизайн.",
    url: "/brands/kraft-products/kraft-grilyato-classic",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/grilyato-classic/grilyato-classic.jpg",
        alt: "KRAFT Grilyato Classic – класична решітчаста стеля грильято",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT Grilyato Classic – класичні стелі грильято | IPS",
    description:
      "Класичні металеві стелі грильято KRAFT Grilyato Classic для торговельних центрів, офісів і громадських просторів.",
    images: [
      "/images/products/kraft/grilyato-classic/grilyato-classic.jpg",
    ],
  },
};
export default function KraftGrilyatoClassicPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Класичне грильято
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Сучасна решітчаста стеля відкритого типу для комерційних,
              громадських та промислових об’єктів із високими вимогами
              до пожежної безпеки, вентиляції та довговічності. 
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/grilyato-classic/grilyato-classic.jpg"
                alt="KRAFT Класичне грильято"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT Класичне грильято — це сучасна підвісна
                  решітчаста стеля відкритого типу, яка формується з
                  U-подібних алюмінієвих або сталевих профілів
                  (напрямних і решіток «тато» та «мама»). 
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки монолітній комірчастій структурі система
                  створює ефект безперервної геометричної поверхні без
                  видимих стиків між модулями та надає інтер’єру
                  візуальної глибини. 
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Стеля розроблена для торговельно-розважальних центрів,
                  супермаркетів, бізнес-центрів, автосалонів,
                  вокзалів, аеропортів, ресторанів та інших об’єктів із
                  високою прохідністю. 
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Матеріал профілю:</strong> алюміній або
                    оцинкована сталь з полімерним покриттям
                    (0,32–0,4 мм). 
                  </li>

                  <li>
                    <strong>Розміри комірки:</strong>
                    50×50, 60×60, 75×75, 86×86,
                    100×100, 120×120, 150×150,
                    200×200 мм. 
                  </li>

                  <li>
                    <strong>Ширина бази профілю:</strong>
                    10 або 15 мм. 
                  </li>

                  <li>
                    <strong>Висота профілю:</strong>
                    30, 40, 45 або 50 мм. 
                  </li>

                  <li>
                    <strong>Розмір базового модуля:</strong>
                    600×600 мм. 
                  </li>

                  <li>
                    <strong>Колірна гама:</strong>
                    RAL 9003, 9005, 9006, 7024, 8017,
                    будь-який колір RAL або текстура дерева. 
                  </li>

                  <li>
                    <strong>Клас пожежної безпеки:</strong>
                    НГ / Євроклас A1. 
                  </li>

                  <li>
                    <strong>Вологостійкість:</strong>
                    до 100% RH. 
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги системи
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Монолітний вигляд без стиків
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Несучі напрямні мають такий самий переріз і колір,
                      як решітка, тому каркас візуально повністю
                      зливається зі стелею. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Комірчаста конструкція не перешкоджає роботі
                      спринклерних систем та сприяє ефективному
                      димовидаленню. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вільна циркуляція повітря
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відкрита структура забезпечує природну вентиляцію
                      застельового простору. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Зручний доступ до комунікацій
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Будь-яку касету 600×600 мм можна вийняти без
                      інструментів для обслуговування мереж. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Акустичний комфорт
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Решітчаста геометрія розсіює звукові хвилі та
                      знижує рівень реверберації. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Сумісність з KRAFT LED
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      У систему інтегруються модульні, точкові та
                      підвісні світильники для грильято. 
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-6 text-4xl font-bold text-sky-900">
                  Базова комплектація системи
                </h2>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-sky-900 text-white">
                        <th className="border border-slate-300 p-4 text-left">
                          Елемент
                        </th>
                        <th className="border border-slate-300 p-4 text-left">
                          Призначення
                        </th>
                        <th className="border border-slate-300 p-4 text-left">
                          Розміри
                        </th>
                      </tr>
                    </thead>

                    <tbody className="text-slate-700">
                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Напрямна PG-2400
                        </td>
                        <td className="border border-slate-300 p-4">
                          Основний несучий профіль
                        </td>
                        <td className="border border-slate-300 p-4">
                          2400 × 10(15) × 30/40/45/50 мм
                        </td>
                      </tr>

                      <tr className="bg-slate-50">
                        <td className="border border-slate-300 p-4 font-semibold">
                          Напрямна PG-1200
                        </td>
                        <td className="border border-slate-300 p-4">
                          Поперечний профіль
                        </td>
                        <td className="border border-slate-300 p-4">
                          1200 × 10(15) × 30/40/45/50 мм
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Напрямна PG-600
                        </td>
                        <td className="border border-slate-300 p-4">
                          Формування комірки 600×600
                        </td>
                        <td className="border border-slate-300 p-4">
                          600 × 10(15) × 30/40/45/50 мм
                        </td>
                      </tr>

                      <tr className="bg-slate-50">
                        <td className="border border-slate-300 p-4 font-semibold">
                          Профіль «Тато» / «Мама»
                        </td>
                        <td className="border border-slate-300 p-4">
                          Формування решітки
                        </td>
                        <td className="border border-slate-300 p-4">
                          600 × 10(15) × 30/40/45/50 мм
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Підвіс «метелик»
                        </td>
                        <td className="border border-slate-300 p-4">
                          Регулювання рівня стелі
                        </td>
                        <td className="border border-slate-300 p-4">
                          250 / 500 / 1000 мм
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Сфери застосування
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні та розважальні об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      ТРЦ, супермаркети, бутики, автосалони,
                      виставкові павільйони та кінотеатри. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Транспортна інфраструктура
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аеропорти, вокзали, станції метро та переходи. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Бізнес та громадський сектор
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Бізнес-центри, ресторани, готелі,
                      медичні та навчальні заклади. 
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