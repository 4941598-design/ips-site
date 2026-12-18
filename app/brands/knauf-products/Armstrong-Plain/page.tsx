import Image from "next/image";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Стельова плита ARMSTRONG Plain Board 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита ARMSTRONG Plain Board 600×600×15 мм з гладкою білою поверхнею. Вологостійкість до 95%, світловідбиття до 88%, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "ARMSTRONG Plain Board",
    "Knauf Ceiling Solutions",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "підвісна стеля Armstrong",
    "Armstrong Plain",
    "стельові плити",
    "акустичні стелі",
  ],

  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Plain",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "ARMSTRONG Plain Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Plain Board 600×600×15 мм. Гладка біла поверхня, вологостійкість до 95%, світловідбиття до 88%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Plain",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg",
        alt: "ARMSTRONG Plain Board",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ARMSTRONG Plain Board | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Plain Board 600×600×15 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "ARMSTRONG (Knauf Ceiling Solutions)"],
  ["Серія", "Plain"],
  ["Розмір плити (Д×Ш)", "600 × 600 мм"],
  ["Товщина плити", "15 мм"],
  ["Тип кромки", "Board (пряма кромка)"],
  ["Сумісна підвісна система", "Т-24, Т-15"],
  ["Матеріал основи", "Тверде мінеральне волокно"],
  ["Поверхня та фактура", "Гладка, рівна, без перфорації"],
  ["Колір", "Білий (близький до RAL 9010)"],
  ["Коефіцієнт світловідбиття", "87–88 %"],
  ["Вологостійкість (RH)", "До 95 %"],
  ["Коефіцієнт звукопоглинання (αw / NRC)", "0,20"],
  ["Індекс звукоізоляції (Dn,f,w)", "34–37 дБ"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0 (КМ1: Г1, В1, Д1, Т1)"],
  ["Клас емісії формальдегіду", "E1"],
  ["Можливість очищення", "Сухе чищення та вологе протирання"],
  ["Вага плити", "~ 3,8 – 4,6 кг/м²"],
  [
    "Кількість в упаковці",
    "14 шт. (5,04 м²) або 16 шт. (5,76 м²)",
  ],
];

export default function ArmstrongPlainPage() {
  return (
    <main className="bg-white">
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
            KNAUF CEILING SOLUTIONS
          </p>

          <h1 className="mt-3 text-5xl font-bold text-sky-900">
            Armstrong Plain Board
          </h1>

          <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
            Мінераловолокниста акустична плита для модульних підвісних стель.
          </p>
        </div>

        <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
          <div>
            <Image
              src="/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg"
              alt="ARMSTRONG Plain Board"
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
                Стельова плита ARMSTRONG Plain Board 600×600×15 мм
                (виробництво Knauf Ceiling Solutions) — це сучасне рішення
                для облаштування модульних підвісних стель у громадських,
                комерційних та адміністративних приміщеннях.
              </p>

              <p className="mb-4 text-lg leading-8 text-slate-700">
                Панель виготовлена з твердого біорозчинного мінерального
                волокна з додаванням кальцитної крихти, що надає їй
                підвищеної механічної міцності, стійкості до прогину та
                довговічності.
              </p>

              <p className="text-lg leading-8 text-slate-700">
                Абсолютно гладка матова поверхня білого кольору
                (відтінок RAL 9010) без перфорації створює лаконічний,
                естетичний вигляд стелі та забезпечує високий коефіцієнт
                світловідбиття (87–88%). Це дає змогу максимально
                ефективно використовувати природне та непряме освітлення,
                знижуючи витрати на електроенергію та підвищуючи
                візуальний комфорт у приміщенні.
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
                    Високе світловідбиття
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    До 88%, що зменшує потребу в додатковому штучному
                    освітленні та візуально розширює простір.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Вологостійкість до 95% RH
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Плита зберігає стабільну геометрію навіть у приміщеннях
                    з підвищеною вологістю повітря.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Пожежна безпека
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Відповідає класу Euroclass A2-s1,d0 та не підтримує
                    горіння.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Акустичний комфорт
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Поєднання звукопоглинання та звукоізоляції допомагає
                    знизити рівень фонового шуму.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Простий монтаж
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Сумісність із підвісними системами Т-24 та Т-15.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Екологічність
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Безпечна сировина та клас емісії формальдегіду E1.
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
                    Офісні та бізнес-центри
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Робочі кабінети, переговорні кімнати, конференц-зали,
                    коридори та зони рецепції.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Торговельні та виставкові простори
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Магазини, супермаркети, бутики, шоуруми, виставкові
                    зали та галереї.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Освітні та адміністративні заклади
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Школи, університети, аудиторії, бібліотеки,
                    державні установи та банки.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    HoReCa
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Готелі, кафе, ресторани, холи та громадські зони.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                    Медичні приміщення
                  </h3>

                  <p className="text-lg leading-8 text-slate-700">
                    Поліклініки, лабораторії, діагностичні центри та аптеки.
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