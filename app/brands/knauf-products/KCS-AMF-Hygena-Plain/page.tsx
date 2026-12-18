import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита KCS AMF Hygena Plain 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Гігієнічна стельова плита KCS AMF THERMATEX Hygena Plain 600×600×15 мм. Гладка мийна поверхня, вологостійкість до 95% RH, ISO 4/5, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "KCS AMF Hygena Plain",
    "THERMATEX Hygena",
    "гігієнічна стельова плита",
    "медична стеля",
    "Knauf Ceiling Solutions",
    "Hygena Plain",
    "стельова плита 600x600",
    "чисті приміщення",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Hygena-Plain",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "KCS AMF THERMATEX Hygena Plain | Knauf Ceiling Solutions",
    description:
      "Гігієнічна стельова плита THERMATEX Hygena Plain 600×600×15 мм. Гладка поверхня, вологостійкість до 95%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/KCS-AMF-Hygena-Plain",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Hygena-Plain/KCS-AMF-Hygena-Plain.jpg",
        alt: "KCS AMF THERMATEX Hygena Plain",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "KCS AMF THERMATEX Hygena Plain | Knauf Ceiling Solutions",
    description:
      "Гігієнічна стельова плита Hygena Plain 600×600×15 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/KCS-AMF-Hygena-Plain/KCS-AMF-Hygena-Plain.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "Knauf Ceiling Solutions (KCS / AMF)"],
  ["Серія", "THERMATEX® Hygena Plain"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 15 мм"],
  ["Тип кромки", "Board"],
  ["Сумісна підвісна система", "Т-24 / Т-15"],
  [
    "Фактура та колір поверхні",
    "Гладка, матова, без перфорації, біла (RAL 9010)",
  ],
  [
    "Матеріал основи",
    "Біорозчинне мінеральне волокно з гігієнічним покриттям",
  ],
  ["Вологостійкість (RH)", "До 95 %"],
  ["Світловідбиття", "≈ 88 %"],
  ["Звукопоглинання (αw / NRC)", "0,10 / 0,10"],
  ["Звукоізоляція (Dn,f,w)", "34 дБ"],
  ["Індекс ізоляції повітряного шуму (Rw)", "21 дБ"],
  ["Теплопровідність (λ)", "0,052–0,057 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  ["Клас чистих приміщень", "ISO 4 / ISO 5"],
  [
    "Стійкість до дезінфекції",
    "Допускає регулярну обробку дезінфектантами",
  ],
  ["Вага плити", "≈ 4,3–4,5 кг/м²"],
  ["Кількість в упаковці", "14 або 16 плит"],
];

export default function KcsAmfHygenaPlainPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KCS AMF THERMATEX Hygena Plain
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Спеціалізована гігієнічна стельова плита для медичних,
              фармацевтичних, харчових та чистих приміщень із підвищеними
              вимогами до санітарії.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/KCS-AMF-Hygena-Plain/KCS-AMF-Hygena-Plain.jpg"
                alt="KCS AMF THERMATEX Hygena Plain"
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
                  KCS AMF THERMATEX Hygena Plain — професійна гігієнічна
                  стельова плита з біорозчинного мінерального волокна,
                  розроблена для приміщень із підвищеними
                  санітарно-епідеміологічними вимогами.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Плита має ідеально гладку білу поверхню без перфорації зі
                  спеціальним антимікробним покриттям, яке пригнічує ріст
                  бактерій, грибків та цвілі.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Покриття допускає регулярне вологе прибирання та
                  обробку сертифікованими дезінфекційними засобами без
                  втрати експлуатаційних характеристик.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Сертифікація ISO 4 / ISO 5 та Indoor Air Comfort GOLD
                  дає змогу використовувати плиту в медичних установах,
                  лабораторіях, фармацевтичних виробництвах і чистих
                  приміщеннях.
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
                      Антимікробний захист
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Спеціальне покриття пригнічує розвиток бактерій,
                      грибків та плісняви.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Стійкість до миття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Допускає регулярне вологе очищення та дезінфекцію.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вологостійкість до 95%
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Не деформується та не провисає в умовах підвищеної
                      вологості.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 88%, що покращує освітленість і комфорт у
                      приміщенні.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає стандарту Euroclass A2-s1,d0 для
                      громадських та медичних об’єктів.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Чисті приміщення ISO 4/5
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Підходить для лабораторій, фармацевтичних та
                      високотехнологічних виробництв.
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
                      Заклади охорони здоров’я
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Лікарні, поліклініки, діагностичні центри,
                      стоматологічні клініки та аптеки.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Фармацевтична галузь
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Лабораторії, виробничі цехи та чисті приміщення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Харчова промисловість
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Харчоблоки, кухні ресторанів, пекарні та зони
                      пакування продукції.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні установи
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Дитячі садки, школи, лабораторії та медичні кабінети.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      СПА-зони, роздягальні, санітарні вузли та офіси з
                      підвищеними вимогами до чистоти.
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