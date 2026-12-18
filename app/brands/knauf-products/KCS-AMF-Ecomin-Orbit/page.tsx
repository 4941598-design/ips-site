import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита KCS AMF ECOMIN Orbit Board 600×600×13 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита KCS AMF ECOMIN Orbit Board 600×600×13 мм з дрібнозернистою білою поверхнею для підвісних стель Т-24/Т-15. Пожежна безпека A2-s1,d0, світловідбиття 85%.",

  keywords: [
    "KCS AMF ECOMIN Orbit",
    "ECOMIN Orbit",
    "Knauf Ceiling Solutions",
    "AMF Orbit",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "підвісна стеля AMF",
    "Orbit Board",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Ecomin-Orbit",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "KCS AMF ECOMIN Orbit Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита KCS AMF ECOMIN Orbit Board 600×600×13 мм. Дрібнозерниста біла поверхня, світловідбиття до 85%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Ecomin-Orbit",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Ecomin-Orbit/KCS-AMF-Ecomin-Orbit.jpg",
        alt: "KCS AMF ECOMIN Orbit Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "KCS AMF ECOMIN Orbit Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита ECOMIN Orbit Board 600×600×13 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Ecomin-Orbit/KCS-AMF-Ecomin-Orbit.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "Knauf Ceiling Solutions (KCS) / AMF"],
  ["Серія", "ECOMIN Orbit"],
  ["Тип кромки", "Board (SK)"],
  ["Сумісна підвісна система", "Т-24 / Т-15"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 13 мм"],
  [
    "Матеріал основи",
    "Біорозчинне мінеральне волокно з перлітом, глиною та крохмалем",
  ],
  [
    "Поверхня та фактура",
    "Дрібнозерниста, шорстка («піщана»), без перфорації",
  ],
  ["Колір", "Білий (RAL 9010)"],
  ["Коефіцієнт світловідбиття", "≈ 85 %"],
  ["Коефіцієнт звукопоглинання (αw)", "0,20"],
  ["Клас звукопоглинання", "E"],
  ["Звукоізоляція (Dn,f,w)", "34 дБ"],
  ["Вологостійкість (RH)", "До 70 %"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  [
    "Екологічні сертифікати",
    "Indoor Air Comfort GOLD, Blue Angel, A+",
  ],
  ["Орієнтовна вага", "≈ 3,5–3,7 кг/м²"],
  ["Кількість в упаковці", "16 шт. (5,76 м²)"],
];

export default function KcsAmfEcominOrbitPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KCS AMF ECOMIN Orbit Board
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Економічна мінераловолокниста стельова плита з дрібнозернистою
              білою поверхнею без перфорації для комерційних,
              адміністративних та громадських приміщень.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/KCS-AMF-Ecomin-Orbit/KCS-AMF-Ecomin-Orbit.jpg"
                alt="KCS AMF ECOMIN Orbit Board"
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
                  KCS AMF ECOMIN Orbit Board 600×600×13 мм — практична та
                  економічна мінераловолокниста стельова плита з
                  дрібнозернистою білою поверхнею без перфорації.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Фактура «піщана» робить плиту візуальним та технічним
                  аналогом популярних рішень для офісних і громадських
                  інтер’єрів, забезпечуючи акуратний сучасний вигляд стелі.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки прямій кромці Board плита швидко монтується на
                  стандартні підвісні системи Т-24 та Т-15 і забезпечує
                  легкий доступ до інженерних комунікацій.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Високий рівень світловідбиття, пожежна безпека та
                  екологічна сертифікація роблять модель універсальним
                  рішенням для щоденної експлуатації.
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
                      Універсальний дизайн
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Дрібнозерниста біла поверхня гармонійно поєднується з
                      сучасними та класичними інтер’єрами.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 85%, що покращує освітленість приміщення та
                      допомагає зменшити витрати на освітлення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає стандарту Euroclass A2-s1,d0 та вимогам
                      громадських об’єктів.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Базова звукоізоляція
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Знижує передачу шуму між приміщеннями та зменшує
                      відлуння.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Сертифікати Indoor Air Comfort GOLD, Blue Angel та
                      клас повітря A+.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Простий монтаж
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Пряма кромка Board забезпечує швидке встановлення та
                      демонтаж плит.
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
                      Торговельні об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Магазини, супермаркети, бутики, торговельні галереї та
                      виставкові зали.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Офісні будівлі
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Кабінети, open-space простори, приймальні, холи та
                      коридори.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Школи, аудиторії, бібліотеки та муніципальні установи.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Технічні приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Сухі склади, майстерні, сервісні та допоміжні зони.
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