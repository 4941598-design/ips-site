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
  ["Клас пожежної безпеки", "Euroclass A2-s1, d0 (КМ1: Г1, В1, Д1, Т1)"],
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
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
            <Image
              src="/images/products/knauf/Armstrong-Plain/Armstrong-Plain.jpg"
              alt="ARMSTRONG Plain Board"
              width={1600}
              height={900}
              className="h-[420px] w-full object-cover"
              priority
            />
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <h1 className="text-center text-5xl font-bold text-sky-900">
              Стельова плита ARMSTRONG (KCS) Plain Board 600×600×15 мм
            </h1>

            <p className="mt-4 text-center text-lg italic text-slate-600">
              Мінераловолокниста акустична плита для модульних підвісних стель
            </p>

            <h2 className="mt-12 mb-6 text-3xl font-bold text-sky-900">
              Опис продукту
            </h2>

            <div className="space-y-6 text-lg leading-8 text-slate-700">
              <p>
                Стельова плита ARMSTRONG Plain Board 600×600×15 мм
                (виробництво Knauf Ceiling Solutions) — це сучасне рішення
                для облаштування модульних підвісних стель у громадських,
                комерційних та адміністративних приміщеннях.
              </p>

              <p>
                Панель виготовлена з твердого біорозчинного мінерального
                волокна з додаванням кальцидної крихти, що надає їй підвищеної
                механічної міцності, стійкості до прогину та довговічності.
              </p>

              <p>
                Абсолютно гладка матова поверхня білого кольору
                (відтінок RAL 9010) без перфорації створює лаконічний,
                естетичний вигляд стелі та забезпечує високий коефіцієнт
                світловідбиття (87–88%).
              </p>

              <p>
                Це дозволяє максимально ефективно використовувати
                природне та непряме освітлення, знижуючи витрати на
                електроенергію та підвищуючи візуальний комфорт
                у приміщенні.
              </p>
            </div>

            <h2 className="mt-14 mb-6 text-3xl font-bold text-sky-900">
              Ключові переваги
            </h2>

            <ul className="list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">
              <li>
                Високе світловідбиття (до 88%) зменшує потребу в додатковому
                штучному освітленні.
              </li>
              <li>
                Вологостійкість до 95% RH забезпечує стабільність геометрії
                плити навіть у складних умовах експлуатації.
              </li>
              <li>
                Пожежна безпека відповідно до класу Euroclass A2-s1,d0 (КМ1).
              </li>
              <li>
                Акустичний комфорт завдяки поєднанню звукопоглинання та
                звукоізоляції.
              </li>
              <li>
                Простий монтаж та обслуговування на підвісних системах Т-24
                та Т-15.
              </li>
              <li>
                Екологічність і низький рівень емісії формальдегіду (клас E1).
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900">
            Технічні характеристики
          </h2>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 shadow-md">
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

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900">
            Сфери застосування
          </h2>

          <ul className="list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">
            <li>
              Офісні та бізнес-центри: робочі кабінети, переговорні кімнати,
              конференц-зали, коридори та зони рецепції.
            </li>

            <li>
              Торгові та виставкові простори: магазини, супермаркети,
              бутики, шоуруми, виставкові зали та галереї.
            </li>

            <li>
              Навчальні та адміністративні заклади: школи, університети,
              аудиторії, бібліотеки, державні установи та банки.
            </li>

            <li>
              Заклади сфери гостинності та харчування:
              готелі, холи, кафе, їдальні та ресторани.
            </li>

            <li>
              Транспортні та громадські вузли:
              зали очікування вокзалів, аеропортів та адміністративні термінали.
            </li>

            <li>
              Медичні та спеціалізовані приміщення:
              поліклініки, діагностичні кабінети, лабораторії та аптеки.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}