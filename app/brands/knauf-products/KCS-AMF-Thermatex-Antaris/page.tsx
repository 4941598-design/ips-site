import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Плита стельова KCS AMF Antaris C Board 600×600×13 мм | Knauf Ceiling Solutions",

  description:
    "Акустична стельова плита KCS AMF THERMATEX Antaris C Board 600×600×13 мм. Гладка біла флісова поверхня, звукопоглинання αw 0,70, вологостійкість 90%, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "THERMATEX Antaris",
    "Antaris C Board",
    "KCS AMF Antaris",
    "Knauf Ceiling Solutions",
    "акустична стеля",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "Antaris C",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Thermatex-Antaris",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "KCS AMF THERMATEX Antaris C Board | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита THERMATEX Antaris C Board 600×600×13 мм. Гладка флісова поверхня, звукопоглинання до αw 0,70.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Thermatex-Antaris",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Thermatex-Antaris/KCS-AMF-Thermatex-Antaris.jpg",
        alt: "KCS AMF THERMATEX Antaris C Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "KCS AMF THERMATEX Antaris C Board | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита Antaris C Board 600×600×13 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Thermatex-Antaris/KCS-AMF-Thermatex-Antaris.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "AMF / Knauf Ceiling Solutions (Німеччина)"],
  ["Серія", "THERMATEX® Antaris C"],
  ["Формат плити", "600 × 600 мм"],
  ["Товщина", "13 мм"],
  ["Тип кромки", "Board (SK)"],
  ["Сумісна підвісна система", "Т-24 / Т-15"],
  [
    "Матеріал основи",
    "Біорозчинне мінеральне волокно",
  ],
  ["Покриття поверхні", "Гладкий білий акустичний фліс"],
  ["Колір", "Білий (RAL 9010)"],
  ["Звукопоглинання (αw)", "0,65–0,70"],
  ["NRC", "0,70"],
  ["Звукоізоляція (Dn,f,w)", "29–30 дБ"],
  ["Ізоляція повітряного шуму (Rw)", "18 дБ"],
  ["Світловідбиття", "86 %"],
  ["Вологостійкість (RH)", "До 90 %"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  ["Клас чистих приміщень", "ISO 5"],
  ["Екологічні сертифікати", "Indoor Air Comfort GOLD, Blue Angel"],
  ["Вага плити", "≈ 3,0 кг/м²"],
  ["Кількість в упаковці", "16 шт. (5,76 м²)"],
];

export default function KcsAmfThermatexAntarisPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KCS AMF THERMATEX Antaris C Board
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Акустична мінераловолокниста плита нового покоління з
              гладкою флісовою поверхнею для сучасних офісних,
              комерційних та громадських інтер’єрів.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/KCS-AMF-Thermatex-Antaris/KCS-AMF-Thermatex-Antaris.jpg"
                alt="KCS AMF THERMATEX Antaris C Board"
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
                  KCS AMF THERMATEX Antaris C Board 600×600×13 мм —
                  сучасна акустична стельова плита з біорозчинного
                  мінерального волокна, створена для приміщень із
                  підвищеними вимогами до акустичного комфорту та дизайну.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Лицьова сторона покрита білим ламінованим акустичним
                  флісом, який формує монолітну гладку поверхню без
                  перфорації та забезпечує високий рівень звукопоглинання.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Панель ефективно знижує рівень фонового шуму та
                  покращує розбірливість мовлення у відкритих офісах,
                  навчальних аудиторіях і комерційних приміщеннях.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Високий рівень світловідбиття, екологічна сертифікація
                  та сумісність із системами Т-24 і Т-15 роблять модель
                  універсальним рішенням для сучасних інтер’єрів.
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
                      Високий акустичний комфорт
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Звукопоглинання до αw 0,70 значно знижує рівень
                      відлуння та покращує акустику приміщення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Гладка флісова поверхня
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Формує сучасний стриманий зовнішній вигляд без
                      зернистості та перфорації.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 86%, що покращує освітленість і допомагає
                      оптимізувати витрати на освітлення.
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
                      Чистота повітря
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Сертифікація Indoor Air Comfort GOLD, Blue Angel,
                      A+ та ISO 5.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Просте обслуговування
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Легка знімна конструкція забезпечує швидкий доступ
                      до інженерних мереж.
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
                      Бізнес-центри та офіси
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Open-space простори, переговорні кімнати,
                      конференц-зали та коридори.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Супермаркети, бутики, шоуруми та торговельні галереї.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аудиторії, бібліотеки, навчальні центри та лабораторії.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Адміністративні установи
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Банки, ЦНАПи, державні установи та приймальні.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Медичні та чисті приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аптеки, діагностичні центри, кабінети лікарів та
                      приміщення з вимогами ISO 5.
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