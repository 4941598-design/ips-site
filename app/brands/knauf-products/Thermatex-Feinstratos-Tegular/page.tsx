import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита KCS AMF Thermatex Feinstratos Tegular 15 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Мінеральна підвісна стельова плита KCS AMF Thermatex Feinstratos Tegular 15 600×600×15 мм з дрібнозернистою поверхнею під профіль Т-15. Вологостійкість 95%, звукоізоляція 34 дБ, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "Thermatex Feinstratos Tegular",
    "AMF Thermatex Feinstratos",
    "Knauf Ceiling Solutions",
    "Tegular 15",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "Thermatex Feinstratos",
    "підвісна стеля Т15",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/Thermatex-Feinstratos-Tegular",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "THERMATEX Feinstratos Tegular 15 | Knauf Ceiling Solutions",
    description:
      "Мінеральна стельова плита THERMATEX Feinstratos Tegular 15 600×600×15 мм. Дрібнозерниста поверхня, вологостійкість до 95%, звукоізоляція 34 дБ.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/Thermatex-Feinstratos-Tegular",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/Thermatex-Feinstratos-Tegular/Thermatex-Feinstratos-Tegular.jpg",
        alt: "THERMATEX Feinstratos Tegular 15",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "THERMATEX Feinstratos Tegular 15 | Knauf Ceiling Solutions",
    description:
      "Стельова плита Feinstratos Tegular 15 600×600×15 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/Thermatex-Feinstratos-Tegular/Thermatex-Feinstratos-Tegular.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "Knauf Ceiling Solutions (KCS / AMF, Німеччина)"],
  ["Серія", "AMF THERMATEX® Feinstratos"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 15 мм"],
  ["Тип кромки", "Tegular 15 / VT 15"],
  ["Сумісна підвісна система", "Т-15"],
  [
    "Матеріал основи",
    "Біорозчинне мінеральне волокно, перліт, глина, крохмаль",
  ],
  [
    "Поверхня та фактура",
    "Дрібнозерниста («піщана»), без перфорації",
  ],
  ["Колір", "Білий (RAL 9010)"],
  ["Звукопоглинання (αw / NRC)", "0,20 / 0,20"],
  ["Клас звукопоглинання", "E"],
  ["Звукоізоляція (Dn,f,w)", "34 дБ"],
  ["CAC", "35 дБ"],
  ["Індекс ізоляції повітряного шуму (Rw)", "18 дБ"],
  ["Світловідбиття", "85 %"],
  ["Вологостійкість (RH)", "До 95 %"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  [
    "Екологічні стандарти",
    "Indoor Air Comfort GOLD, E1, A+, RAL",
  ],
  ["Вага плити", "≈ 3,8–4,5 кг/м²"],
  ["Кількість в упаковці", "14 шт. / 5,04 м²"],
];

export default function ThermatexFeinstratosTegularPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              THERMATEX Feinstratos Tegular 15
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Німецька мінеральна стельова плита з дрібнозернистою
              поверхнею та кромкою Tegular 15 для дизайнерських
              підвісних систем Т-15.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/Thermatex-Feinstratos-Tegular/Thermatex-Feinstratos-Tegular.jpg"
                alt="THERMATEX Feinstratos Tegular"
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
                  KCS AMF THERMATEX Feinstratos Tegular 15 —
                  високоякісна мінеральна стельова плита німецького
                  виробництва з делікатною дрібнозернистою поверхнею та
                  ступінчастою кромкою для вузьких підвісних систем Т-15.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки кромці Tegular 15 плита опускається нижче рівня
                  профілю та створює сучасний касетний рельєф із виразними
                  тіньовими швами, які приховують каркас і надають стелі
                  преміального зовнішнього вигляду.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Щільна структура мінерального волокна ефективно підвищує
                  звукоізоляцію між приміщеннями та зберігає стабільність
                  навіть за підвищеної вологості повітря.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Світловідбиття 85%, вологостійкість до 95% RH та
                  відповідність сучасним екологічним стандартам роблять
                  плиту надійним рішенням для офісних і громадських
                  просторів.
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
                      Дизайн Tegular 15
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Кромка Tegular приховує каркас та створює сучасний
                      архітектурний вигляд стелі.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Однорідна фактура
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Дрібнозерниста біла поверхня виглядає стримано,
                      акуратно та професійно.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Підвищена звукоізоляція
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Показник Dn,f,w 34 дБ забезпечує ефективне
                      блокування шуму між приміщеннями.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вологостійкість до 95%
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Плита не провисає та зберігає геометрію навіть за складних умов експлуатації.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Матова поверхня ефективно розсіює денне та штучне
                      освітлення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічна безпека
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Сертифікація Indoor Air Comfort GOLD та клас
                      емісії A+.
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
                      Офіси та бізнес-центри
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Кабінети, переговорні кімнати, коридори та зони рецепції.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні приміщення
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Бутики, шоуруми, супермаркети та торговельні центри.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні та адміністративні заклади
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Школи, університети, бібліотеки, банки та державні установи.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      HoReCa
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Готелі, ресторани, лобі та зони очікування.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Технічні приміщення
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Лабораторії, диспетчерські та сухі виробничі зони.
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