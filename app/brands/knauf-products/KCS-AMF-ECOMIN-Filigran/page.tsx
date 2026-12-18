import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита KCS AMF ECOMIN Filigran Board 600×600×13 мм | Knauf Ceiling Solutions",

  description:
    "Підвісна стельова плита KCS AMF ECOMIN Filigran Board 600×600×13 мм. Дрібна мікроперфорація, звукопоглинання αw=0,55, пожежна безпека A2-s1,d0.",

  keywords: [
    "KCS AMF ECOMIN Filigran",
    "ECOMIN Filigran",
    "Knauf Ceiling Solutions",
    "AMF Filigran",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "акустична стеля",
    "підвісна стеля AMF",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-ECOMIN-Filigran",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "KCS AMF ECOMIN Filigran Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита KCS AMF ECOMIN Filigran Board 600×600×13 мм. Мікроперфорація, звукопоглинання αw 0,55.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-ECOMIN-Filigran",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/KCS-AMF-ECOMIN-Filigran/KCS-AMF-ECOMIN-Filigran.jpg",
        alt: "KCS AMF ECOMIN Filigran Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "KCS AMF ECOMIN Filigran Board | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита ECOMIN Filigran Board 600×600×13 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/KCS-AMF-ECOMIN-Filigran/KCS-AMF-ECOMIN-Filigran.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "Knauf Ceiling Solutions (KCS / AMF, Німеччина)"],
  ["Серія", "ECOMIN Filigran"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 13 мм"],
  ["Тип кромки", "Board (пряма)"],
  ["Сумісна підвісна система", "Т-24 / Т-15"],
  [
    "Поверхня та фактура",
    "Гладка біла поверхня з дрібною мікроперфорацією",
  ],
  ["Колір", "Білий (RAL 9010)"],
  ["Звукопоглинання (αw / NRC)", "0,55 / 0,55"],
  ["Клас звукопоглинання", "D"],
  ["Звукоізоляція (Dn,f,w)", "28 дБ"],
  ["Світловідбиття", "86 %"],
  ["Вологостійкість (RH)", "До 70 %"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0 (КМ1)"],
  ["Теплопровідність (λ)", "0,052–0,057 Вт/(м·К)"],
  ["Клас чистоти повітря", "VOC A+"],
  ["Вага плити", "≈ 3,4 кг/м²"],
  ["Кількість в упаковці", "18 шт. / 6,48 м²"],
];

export default function KcsAmfEcominFiligranPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KCS AMF ECOMIN Filigran Board
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Економічна мінераловолокниста стельова плита з дрібною
              мікроперфорацією, хорошими акустичними характеристиками та
              класичним дизайном для підвісних стель.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/KCS-AMF-ECOMIN-Filigran/KCS-AMF-ECOMIN-Filigran.jpg"
                alt="KCS AMF ECOMIN Filigran Board"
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
                  KCS AMF ECOMIN Filigran Board — це практична та
                  економічна мінераловолокниста стельова плита німецького
                  виробництва Knauf Ceiling Solutions із дрібною хаотичною
                  мікроперфорацією на гладкій білій поверхні.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Плита поєднує хороші акустичні характеристики, високе
                  світловідбиття та класичний зовнішній вигляд, що робить
                  її популярним рішенням для офісних, адміністративних,
                  освітніх і торговельних об’єктів.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки дрібній мікроперфорації матеріал ефективно
                  зменшує відлуння та покращує акустичний комфорт у
                  приміщенні.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Кромка Board забезпечує швидкий монтаж на стандартні
                  відкриті підвісні системи Т-24 і Т-15 та спрощує
                  доступ до міжстельового простору.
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
                      Оптимальна акустика
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Звукопоглинання αw = 0,55 допомагає зменшити гул і
                      відлуння в приміщенні.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 86%, що покращує освітлення та сприяє економії
                      електроенергії.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає стандарту Euroclass A2-s1,d0 та класу
                      КМ1 для громадських будівель.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Простий монтаж
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Пряма кромка Board сумісна з підвісними системами
                      Т-24 та Т-15.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Виготовлена з безпечного біорозчинного
                      мінерального волокна та відповідає класу VOC A+.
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
                      Кабінети, переговорні кімнати, коридори та зони
                      очікування.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Магазини, супермаркети, торговельні галереї та
                      бутики.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Школи, університети, аудиторії, бібліотеки та
                      конференц-зали.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Технічні та складські приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Логістичні офіси, диспетчерські та допоміжні
                      приміщення.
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