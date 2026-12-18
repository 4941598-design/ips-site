import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Плита підвісної стелі KCS AMF ECOMIN Planet Board 600×600×13 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита KCS AMF ECOMIN Planet Board 600×600×13 мм. Звукопоглинання αw 0,55, світловідбиття 85%, пожежна безпека A2-s1,d0.",

  keywords: [
    "KCS AMF ECOMIN Planet",
    "ECOMIN Planet",
    "Knauf Ceiling Solutions",
    "AMF Planet",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "акустична стеля",
    "Planet Board",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Ecomin-Planet",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "KCS AMF ECOMIN Planet Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита KCS AMF ECOMIN Planet Board 600×600×13 мм. Фактурна поверхня, звукопоглинання αw 0,55.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Ecomin-Planet",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Ecomin-Planet/KCS-AMF-Ecomin-Planet.jpg",
        alt: "KCS AMF ECOMIN Planet Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "KCS AMF ECOMIN Planet Board | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита ECOMIN Planet Board 600×600×13 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Ecomin-Planet/KCS-AMF-Ecomin-Planet.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "Knauf Ceiling Solutions (KCS) / AMF (Німеччина)"],
  ["Серія", "ECOMIN Planet"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 13 мм"],
  ["Тип кромки", "Board (SK)"],
  ["Сумісна підвісна система", "Т-24 / Т-15"],
  [
    "Матеріал основи",
    "Біорозчинне мінеральне волокно, перліт, глина, крохмаль",
  ],
  [
    "Поверхня та фактура",
    "Фактурна (фісурована) з мікроперфорацією",
  ],
  ["Колір", "Білий (RAL 9010)"],
  ["Звукопоглинання (αw / NRC)", "0,55 / 0,55"],
  ["Клас звукопоглинання", "D"],
  ["Звукоізоляція (Dn,f,w)", "32 дБ"],
  ["Світловідбиття", "85 %"],
  ["Вологостійкість (RH)", "До 70 %"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0 / КМ1"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас чистоти повітря", "VOC A+, E1"],
  [
    "Догляд та очищення",
    "Суха щітка або суха серветка",
  ],
  ["Вага плити", "≈ 2,9–3,1 кг/м²"],
  ["Кількість в упаковці", "18 шт. / 6,48 м²"],
];

export default function KcsAmfEcominPlanetPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KCS AMF ECOMIN Planet Board
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Економічна мінераловолокниста стельова плита з фактурною
              поверхнею та мікроперфорацією для офісних, торговельних,
              громадських і технічних приміщень.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/KCS-AMF-Ecomin-Planet/KCS-AMF-Ecomin-Planet.jpg"
                alt="KCS AMF ECOMIN Planet Board"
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
                  KCS AMF ECOMIN Planet Board 600×600×13 мм — це практична
                  та економічно вигідна мінераловолокниста стельова плита
                  німецького виробництва, призначена для швидкого монтажу
                  підвісних стель у громадських, комерційних та виробничих
                  приміщеннях.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Біла фактурна поверхня з мікроперфорацією та характерною
                  рельєфною структурою забезпечує класичний зовнішній вигляд,
                  маскує дрібні нерівності перекриття та покращує акустичний
                  комфорт у приміщенні.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Універсальна кромка Board (SK) дає змогу швидко монтувати
                  плиту на відкриті підвісні системи Т-24 або Т-15 та
                  забезпечує зручний доступ до інженерних комунікацій.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Матеріал поєднує хороші акустичні характеристики,
                  пожежну безпеку та доступну вартість для великих об’єктів.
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
                      Ефективне звукопоглинання
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Коефіцієнт αw 0,55 зменшує відлуння та покращує
                      акустичний комфорт.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Біла поверхня відбиває до 85% світла та робить
                      приміщення світлішим.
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
                      Відповідає стандартам VOC A+ та E1 для безпечного
                      використання в громадських будівлях.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Простий монтаж
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Мала вага та кромка Board прискорюють встановлення
                      на системи Т-24 і Т-15.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Доступне рішення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Один із найкращих варіантів бюджетного сегмента для
                      великих площ.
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
                      Офісні та адміністративні будівлі
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Кабінети, open-space офіси, переговорні кімнати,
                      коридори та холи.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Магазини, супермаркети, бутики та торговельні павільйони.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Навчальні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Школи, університети, бібліотеки та навчальні центри.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Виробничі та технічні приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Диспетчерські, сухі цехи, сервісні та складські зони.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські простори
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Кафетерії, кімнати відпочинку та побутові приміщення.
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