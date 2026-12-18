import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Плита стельова ARMSTRONG SAHARA Tegular 15 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Акустична мінеральна плита ARMSTRONG SAHARA Tegular 15 600×600×15 мм під профіль Т-15. Звукопоглинання αw 0,60, вологостійкість 95%, клас пожежної безпеки A2-s1,d0.",

  keywords: [
    "ARMSTRONG SAHARA",
    "SAHARA Tegular 15",
    "Knauf Ceiling Solutions",
    "стельова плита 600x600",
    "акустична стеля",
    "мінераловолокниста плита",
    "Armstrong Sahara",
    "підвісна стеля Т15",
  ],
  alternates: {
    canonical:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Sahara-Tegular",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "ARMSTRONG Sahara Tegular 15 | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита ARMSTRONG Sahara Tegular 15 600×600×15 мм. Звукопоглинання αw 0,60, вологостійкість до 95%.",
    url:
      "https://buddecor.com.ua/brands/knauf-products/Armstrong-Sahara-Tegular",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "https://buddecor.com.ua/images/products/knauf/Armstrong-Sahara-Tegular/Armstrong-Sahara-Tegular.jpg",
        alt: "ARMSTRONG Sahara Tegular 15",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ARMSTRONG Sahara Tegular 15 | Knauf Ceiling Solutions",
    description:
      "Акустична стельова плита Sahara Tegular 15 600×600×15 мм.",
    images: [
      "https://buddecor.com.ua/images/products/knauf/Armstrong-Sahara-Tegular/Armstrong-Sahara-Tegular.jpg",
    ],
  },
};

const specifications = [
  ["Виробник / Бренд", "ARMSTRONG (Knauf Ceiling Solutions)"],
  ["Серія", "SAHARA"],
  ["Розмір плити (Д×Ш×Т)", "600 × 600 × 15 мм"],
  ["Тип кромки", "Tegular 15 (MicroLook)"],
  ["Сумісна підвісна система", "Т-15"],
  ["Матеріал", "Тверде мінеральне волокно"],
  [
    "Поверхня та фактура",
    "Дрібнозерниста з кальцитною крихтою та мікроперфорацією",
  ],
  ["Колір", "Білий (RAL 9010)"],
  ["Коефіцієнт світловідбиття", "85–88 %"],
  ["Звукопоглинання (αw / NRC)", "αw 0,60 / NRC 0,55"],
  ["Звукоізоляція (Dn,f,w / CAC)", "34 дБ / 35 дБ"],
  ["Індекс ізоляції повітряного шуму (Rw)", "17 дБ"],
  ["Вологостійкість (RH)", "До 95 %"],
  ["Клас пожежної безпеки", "Euroclass A2-s1,d0"],
  ["Теплопровідність (λ)", "0,060 Вт/(м·К)"],
  [
    "Екологічна безпека",
    "Indoor Air Comfort GOLD, VOC A+, E1",
  ],
  ["Вага плити", "≈ 3,7–4,0 кг/м²"],
  ["Кількість в упаковці", "14 шт. (5,04 м²)"],
  [
    "Догляд та очищення",
    "Суха тканина або пилосос із м’якою насадкою",
  ],
];

export default function ArmstrongSaharaTegularPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Armstrong Sahara Tegular 15
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Акустична мінераловолокниста плита з мікроперфорацією та
              ступінчастою кромкою Tegular для сучасних комерційних,
              офісних і громадських інтер’єрів.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/knauf/Armstrong-Sahara-Tegular/Armstrong-Sahara-Tegular.jpg"
                alt="ARMSTRONG Sahara Tegular"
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
                  ARMSTRONG SAHARA Tegular 15 600×600×15 мм —
                  мінераловолокниста акустична плита з дрібнозернистою
                  фактурою та рівномірною мікроперфорацією, що забезпечує
                  ефективний баланс між звукопоглинанням та звукоізоляцією.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки кромці Tegular 15 (MicroLook) плита монтується на
                  вузьку підвісну систему Т-15, частково приховуючи
                  металевий каркас та формуючи сучасний архітектурний
                  вигляд стелі.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Мікроперфорація та мінеральна структура дають змогу
                  зменшити рівень фонового шуму, покращити розбірливість
                  мовлення та створити комфортне акустичне середовище в
                  приміщенні.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Світловідбиття до 88%, вологостійкість до 95% RH і
                  високий рівень пожежної безпеки роблять плиту
                  універсальним рішенням для більшості громадських
                  об’єктів.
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
                      Високі акустичні показники
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Звукопоглинання αw 0,60 та звукоізоляція 34 дБ
                      забезпечують комфортний акустичний простір.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Дизайн MicroLook
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Вузький профіль Т-15 та кромка Tegular створюють
                      елегантну рельєфну стелю з прихованим каркасом.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе світловідбиття
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      До 88%, що покращує освітлення та зменшує витрати
                      на електроенергію.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вологостійкість до 95%
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Зберігає стабільну геометрію навіть у приміщеннях
                      із підвищеною вологістю.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відповідає стандарту Euroclass A2-s1,d0 для
                      громадських будівель.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічна сертифікація
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Сертифікати Indoor Air Comfort GOLD, VOC A+ та
                      клас емісії E1 підтверджують безпечність матеріалу.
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
                      Open-space зони, переговорні кімнати, кабінети та зони рецепції.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Освітні заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аудиторії, школи, університети, бібліотеки та
                      лекційні зали.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торговельні приміщення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Бутики, шоуруми, торговельні зали та комерційні
                      простори сучасного формату.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      HoReCa
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Готелі, ресторани, кафе та лаунж-зони.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські установи
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Банки, адміністративні будівлі та центри надання
                      послуг.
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