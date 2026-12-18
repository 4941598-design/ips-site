import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Плита стельова ARMSTRONG Retail Board 600×1200×12 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита ARMSTRONG Retail 600×1200×12 мм з кромкою Board. Вологостійкість до 90% RH, світловідбиття до 87%, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "ARMSTRONG Retail",
    "Retail Board",
    "Knauf Ceiling Solutions",
    "стельова плита 1200x600",
    "мінераловолокниста плита",
    "підвісна стеля Armstrong",
    "Armstrong Retail",
    "акустичні стелі",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Retail",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "ARMSTRONG Retail Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Retail Board 600×1200×12 мм. Вологостійкість до 90%, світловідбиття до 87%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Retail",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/Armstrong-Retail/Armstrong-Retail.jpg",
        alt: "ARMSTRONG Retail Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ARMSTRONG Retail Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Retail Board 600×1200×12 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/Armstrong-Retail/Armstrong-Retail.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "ARMSTRONG / Knauf Ceiling Solutions (Німеччина)"],
  ["Серія", "Retail"],
  ["Розмір плити (Д×Ш×Т)", "1200 × 600 × 12 мм"],
  ["Тип кромки", "Board (пряма рівна кромка)"],
  ["Сумісна підвісна система", "Т-24"],
  ["Матеріал основи", "Тверде мінеральне волокно"],
  ["Поверхня та фактура", "Гладка, без перфорації"],
  ["Колір", "Білий (близький до RAL 9010)"],
  ["Коефіцієнт світловідбиття", "85–87 %"],
  ["Вологостійкість (RH)", "До 90 %"],
  ["Коефіцієнт звукопоглинання (αw / NRC)", "0,15–0,20"],
  ["Звукоізоляція (Dnfw)", "35 дБ"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0 / КМ1"],
  ["Екологічні стандарти", "Blue Angel, клас емісії E1"],
  ["Очищення поверхні", "Суха щітка або пилосос"],
  ["Вага плити", "≈ 2,5–3,1 кг/м²"],
  ["Кількість в упаковці", "12 шт. (8,64 м²)"],
];

export default function ArmstrongRetailPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Armstrong Retail Board
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Універсальна мінераловолокниста плита великого формату для
              комерційних, адміністративних та громадських інтер’єрів.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/Armstrong-Retail/Armstrong-Retail.jpg"
                alt="ARMSTRONG Retail Board"
                width={800}
                height={800}
                className="w-full rounded-3xl shadow-xl"
                priority
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Стельова плита ARMSTRONG Retail Board 600×1200×12 мм —
                  практичне та економічно ефективне рішення для облаштування
                  великих площ підвісних стель у торговельних, офісних та
                  громадських приміщеннях.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Формат 1200×600 мм дає змогу прискорити монтаж стелі,
                  скоротити кількість плит та надати інтер’єру сучасну
                  геометрію порівняно зі стандартними квадратними
                  модулями.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Гладка біла поверхня без перфорації забезпечує високий
                  рівень світловідбиття до 87%, що покращує освітлення
                  приміщення та знижує витрати на електроенергію.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Кромка Board забезпечує швидке встановлення на підвісні
                  системи Т-24 та зручний доступ до інженерних комунікацій
                  у міжстельовому просторі.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <div className="overflow-x-auto rounded-3xl border border-slate-200">
                  <table className="w-full break-words">
                    <tbody>
                      {specifications.map(([label, value]) => (
                        <tr
                          key={label}
                          className="border-b border-slate-200"
                        >
                          <td className="w-1/3 bg-slate-50 p-3 font-medium sm:p-4">
                            {label}
                          </td>
                          <td className="p-3 sm:p-4">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Прискорений монтаж
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Формат 600×1200 мм скорочує кількість плит і пришвидшує
                      монтаж на великих об’єктах.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      До 87%, що покращує розподіл світла та зменшує потребу
                      в додатковому освітленні.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вологостійкість до 90% RH
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Стабільність геометрії навіть у приміщеннях з
                      підвищеною вологістю.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає стандарту Euroclass A2-s1,d0 та класу КМ1.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічність
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Сертифікація Blue Angel та клас емісії формальдегіду E1.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Простота обслуговування
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Легке очищення та швидкий доступ до інженерних систем.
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
                      Торговельні та виставкові площі
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Супермаркети, торговельні центри, шоуруми, магазини та
                      виставкові павільйони.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Офісні будівлі
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Open-space офіси, кабінети, переговорні кімнати,
                      коридори та зони рецепції.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні заклади
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Школи, університети, лабораторії та бібліотеки.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські об’єкти
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Вокзали, аеропорти, адміністративні центри та зали
                      очікування.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Складські та технічні приміщення
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Логістичні комплекси, склади та виробничі приміщення з
                      відносною вологістю до 90%.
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