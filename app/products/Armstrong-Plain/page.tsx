import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Стельова плита Armstrong Plain 600×600×15 мм | Knauf Ceiling Solutions",

  description:
    "Стельова плита Armstrong Plain 600×600×15 мм з гладкою білою поверхнею. Вологостійкість до 95%, світловідбиття до 88%, пожежна безпека A2-s1,d0. Технічні характеристики та сфери застосування.",
};

export default function ArmstrongPlainPage() {
  const specifications = [
    ["Бренд", "Armstrong (Knauf Ceiling Solutions)"],
    ["Розмір", "600 × 600 мм"],
    ["Фактичний розмір", "595 × 595 мм"],
    ["Товщина", "15 мм"],
    ["Матеріал", "Тверде мінеральне волокно"],
    ["Поверхня", "Гладка без перфорації"],
    ["Колір", "Білий (RAL 9010)"],
    ["Світловідбиття", "87–88%"],
    ["Вологостійкість", "До 95% RH"],
    ["Звукопоглинання", "0,15–0,20"],
    ["Звукоізоляція", "34–37 дБ"],
    ["Теплопровідність", "0,052–0,060 Вт/(м·К)"],
    ["Пожежна безпека", "A2-s1, d0 (КМ1)"],
    ["Типи кромки", "Board / Tegular 24 / MicroLook"],
    ["Підвісні системи", "Т-24, Т-15"],
  ];

  return (
    <main className="bg-white">
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
            <Image
              src="/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg"
              alt="Armstrong Plain"
              width={1600}
              height={900}
              className="h-[450px] w-full object-cover"
              priority
            />
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <h1 className="text-5xl font-bold text-sky-900">
              Стельова плита Armstrong Plain 600×600×15 мм
            </h1>

            <div className="mt-8 space-y-6 text-lg leading-8 text-slate-700">
              <p>
                Armstrong Plain 600×600×15 мм від Knauf Ceiling Solutions —
                універсальна мінераловолокниста плита для підвісних стель,
                призначена для громадських, комерційних та адміністративних
                приміщень. Гладка біла поверхня без перфорації формує сучасний
                мінімалістичний вигляд стелі та забезпечує високий рівень
                світловідбиття.
              </p>

              <p>
                Серія Armstrong Plain поєднує естетичний зовнішній вигляд,
                довговічність та функціональність. Високий коефіцієнт
                світловідбиття сприяє рівномірному розподілу світла у
                приміщенні та допомагає зменшити витрати на освітлення. Завдяки
                гладкій поверхні плити добре вписуються як у сучасні офісні
                простори, так і в освітні, медичні або адміністративні об’єкти.
              </p>

              <p>
                Матеріал характеризується вологостійкістю до 95% RH і відповідає
                сучасним вимогам пожежної безпеки. Плити зберігають стабільну
                геометрію навіть при тривалій експлуатації та забезпечують
                зручний доступ до інженерних комунікацій у міжстельовому
                просторі.
              </p>

              <p>
                Лінійка Armstrong Plain доступна у виконанні Board, Tegular 24
                та MicroLook, що дозволяє реалізовувати як класичні підвісні
                стелі, так і сучасні дизайнерські рішення з мінімально видимим
                каркасом.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900">
            Технічні характеристики
          </h2>

          <div className="overflow-hidden rounded-3xl border border-slate-200">
            <table className="w-full">
              <tbody>
                {specifications.map(([label, value]) => (
                  <tr key={label} className="border-b border-slate-200">
                    <td className="w-1/3 bg-slate-50 p-4 font-medium">
                      {label}
                    </td>
                    <td className="p-4">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900">
            Сфери застосування
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Офісні центри",
              "Бізнес-комплекси",
              "Конференц-зали",
              "Переговорні кімнати",
              "Торговельні центри",
              "Шоуруми",
              "Готелі",
              "Ресторани",
              "Навчальні заклади",
              "Медичні установи",
              "Адміністративні будівлі",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 p-4 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10">
            <h2 className="text-3xl font-bold text-sky-900">
              Потрібна консультація?
            </h2>

            <p className="mt-4 text-slate-600">
              Допоможемо підібрати оптимальне рішення для вашого об'єкта та
              підготуємо комерційну пропозицію.
            </p>

            <a
              href="/contacts"
              className="mt-6 inline-block rounded-xl bg-sky-900 px-8 py-4 font-semibold text-white transition hover:bg-sky-800"
            >
              Отримати консультацію
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}