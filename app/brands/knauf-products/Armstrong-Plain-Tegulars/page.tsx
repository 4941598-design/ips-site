import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита ARMSTRONG Plain Tegular 24 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита ARMSTRONG Plain Tegular 24 600×600×15 мм з гладкою білою поверхнею та ступінчастою кромкою Tegular. Вологостійкість до 95%, світловідбиття до 88%, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "ARMSTRONG Plain Tegular",
    "Plain Tegular 24",
    "Knauf Ceiling Solutions",
    "стельова плита 600x600",
    "мінераловолокниста плита",
    "Armstrong Tegular",
    "підвісна стеля Armstrong",
    "акустичні стелі",
  ],

  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Plain-Tegulars",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "ARMSTRONG Plain Tegular 24 | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Plain Tegular 24 600×600×15 мм зі ступінчастою кромкою. Вологостійкість до 95%, світловідбиття до 88%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Plain-Tegulars",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/Armstrong-Plain-Tegulars/Armstrong-Plain-Tegulars.jpg",
        alt: "ARMSTRONG Plain Tegular 24",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ARMSTRONG Plain Tegular 24 | Knauf Ceiling Solutions",
    description:
      "Стельова плита ARMSTRONG Plain Tegular 24 600×600×15 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/Armstrong-Plain-Tegulars/Armstrong-Plain-Tegulars.jpg",
    ],
  },
};
const specifications = [
  ["Виробник / Бренд", "ARMSTRONG (Knauf Ceiling Solutions)"],
  ["Серія", "Plain Tegular 24"],
  ["Розмір плити (Д×Ш)", "600 × 600 мм (595 × 595 мм фактичний)"],
  ["Товщина плити", "15 мм"],
  ["Тип кромки", "Tegular 24"],
  ["Сумісна підвісна система", "Т-24"],
  ["Матеріал основи", "Тверде мінеральне волокно"],
  ["Поверхня та фактура", "Гладка, рівна, без перфорації"],
  ["Колір", "Білий (близький до RAL 9010)"],
  ["Коефіцієнт світловідбиття", "87–88 %"],
  ["Вологостійкість (RH)", "До 95 %"],
  ["Коефіцієнт звукопоглинання (αw)", "0,15"],
  ["Індекс звукоізоляції (Dn,f,w)", "34–35 дБ"],
  ["Теплопровідність (λ)", "0,052–0,057 Вт/(м·К)"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  ["Догляд за поверхнею", "Сухе очищення або м’яка щітка"],
  ["Вага плити", "≈ 3,6–4,0 кг/м²"],
  ["Кількість в упаковці", "14 або 16 плит залежно від партії"],
];
export default function ArmstrongPlainTegularPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Armstrong Plain Tegular 24
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Мінераловолокниста стельова плита преміального класу зі
              ступінчастою кромкою Tegular та гладкою білою поверхнею.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/Armstrong-Plain-Tegulars/Armstrong-Plain-Tegulars.jpg"
                alt="ARMSTRONG Plain Tegular 24"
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
                  Стельова плита ARMSTRONG Plain Tegular 24 600×600×15 мм
                  (виробництво Knauf Ceiling Solutions) поєднує класичний
                  мінімалістичний дизайн, високу функціональність та
                  надійність для використання в сучасних комерційних,
                  офісних і громадських інтер’єрах.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Гладка біла поверхня без перфорації створює чистий та
                  акуратний вигляд стелі. Завдяки ступінчастій кромці
                  Tegular плита частково приховує підвісний профіль,
                  утворюючи глибший рельєф та виразні тіньові лінії між
                  окремими модулями.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Тверде мінеральне волокно забезпечує довговічність,
                  стабільність геометрії та стійкість до провисання навіть
                  за підвищеної вологості повітря до 95%.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Високий коефіцієнт світловідбиття до 88% покращує
                  освітленість приміщення, підвищує ефективність роботи
                  освітлювальних приладів та допомагає створити комфортне
                  робоче середовище.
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
                      Ступінчаста кромка Tegular
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Частково приховує каркас підвісної системи та створює
                      сучасний архітектурний вигляд стелі.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Гладка біла поверхня
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Формує естетичний та професійний вигляд інтер’єру без
                      зайвих візуальних елементів.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 88%, що дає змогу підвищити ефективність природного
                      та штучного освітлення.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вологостійкість до 95% RH
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Зберігає геометрію та зовнішній вигляд навіть за
                      складних умов експлуатації.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає класу Euroclass A2-s1,d0 та підходить для
                      більшості громадських будівель.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Простота обслуговування
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Плити легко демонтуються для доступу до інженерних
                      комунікацій у міжстельовому просторі.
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
                      Кабінети, переговорні кімнати, конференц-зали та
                      зони рецепції.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні та виставкові простори
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Шоуруми, бутики, автосалони, торговельні галереї та
                      виставкові комплекси.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      HoReCa
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Готелі, ресторани, кафе, лобі та лаунж-зони.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Навчальні та адміністративні установи
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Школи, університети, бібліотеки, банки та державні
                      установи.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Медичні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Клініки, діагностичні центри, стоматології та
                      адміністративні приміщення лікарень.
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