import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT Nova – підвісна система Т-профілів Т-24 | IPS",

  description:
    "KRAFT Nova — економічна підвісна система Т-профілів Т-24 для модульних стель. Надійний каркас для офісів, магазинів, навчальних і комерційних приміщень.",

  keywords: [
    "KRAFT Nova",
    "Т-профіль Т-24",
    "підвісна система KRAFT",
    "каркас для підвісної стелі",
    "підвісні стелі",
    "KRAFT Україна",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-nova",
  },

  openGraph: {
    title: "KRAFT Nova – підвісна система Т-профілів Т-24 | IPS",
    description:
      "KRAFT Nova — економічна підвісна система Т-профілів Т-24 для модульних стель. Надійний каркас для офісів, магазинів, навчальних і комерційних приміщень.",
    url: "/brands/kraft-products/kraft-nova",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/nova/nova.jpg",
        alt: "KRAFT Nova – підвісна система Т-профілів Т-24",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT Nova – підвісна система Т-профілів Т-24 | IPS",
    description:
      "Економічна підвісна система KRAFT Nova Т-24 для модульних стель та комерційних приміщень.",
    images: [
      "/images/products/kraft/nova/nova.jpg",
    ],
  },
};
export default function KraftNovaPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Nova
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Економічна та надійна підвісна система з Т-профілю Т-24 для
              модульних підвісних стель із високою точністю геометрії,
              пожежною безпекою та повною сумісністю із сучасними
              стельовими плитами та освітленням.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/nova/nova.jpg"
                alt="KRAFT Nova"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT Nova — це економічна та надійна підвісна система
                  відкритого типу з шириною видимої полиці 24 мм (Т-24),
                  розроблена для монтажу стандартних касетних та
                  мінераловолокнистих плит.
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Серія поєднує доступну вартість, високу точність
                  геометрії профілів і повну сумісність із сучасними
                  стельовими панелями.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Система оптимально підходить для облаштування об’єктів
                  великої площі зі стандартними навантаженнями на
                  стельовий каркас: офісних центрів, торговельних залів,
                  навчальних та адміністративних установ, складських,
                  виробничих і підсобних приміщень.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Ширина видимої полиці:</strong>
                    {" "}
                    24 мм (стандарт Т-24).
                  </li>

                  <li>
                    <strong>Матеріал профілю:</strong>
                    {" "}
                    високоякісна оцинкована сталь
                    (товщина металу корпусу — 0,23 мм,
                    декоративної накладки — 0,15 мм).
                  </li>

                  <li>
                    <strong>Основний профіль:</strong>
                    {" "}
                    3600×24×25 мм.
                  </li>

                  <li>
                    <strong>Поперечний профіль:</strong>
                    {" "}
                    1200×24×25 мм.
                  </li>

                  <li>
                    <strong>Поздовжній профіль:</strong>
                    {" "}
                    600×24×25 мм.
                  </li>

                  <li>
                    <strong>Максимальне навантаження:</strong>
                    {" "}
                    до 4,5 кг/м².
                  </li>

                  <li>
                    <strong>Тип замкового з’єднання:</strong>
                    {" "}
                    сталевий замок-защіпка.
                  </li>

                  <li>
                    <strong>Пожежний компенсатор:</strong>
                    {" "}
                    спеціальний термічний виріз на основному профілі.
                  </li>

                  <li>
                    <strong>Колірна гама:</strong>
                    {" "}
                    білий RAL 9003, сріблястий RAL 9006,
                    чорний RAL 9005, графіт RAL 7024
                    або будь-який колір за шкалою RAL.
                  </li>

                  <li>
                    <strong>Клас пожежної безпеки:</strong>
                    {" "}
                    НГ / Євроклас A1.
                  </li>

                  <li>
                    <strong>Сертифікація:</strong>
                    {" "}
                    EN 13964 (CE) та відповідність будівельним нормам України.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги системи KRAFT Nova
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Оптимальне співвідношення ціни та якості
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Найдоступніше рішення в лінійці Т-профілів KRAFT,
                      яке дає змогу суттєво оптимізувати бюджет проєкту.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Швидкий монтаж
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Стандартні модулі 600×600 мм та 600×1200 мм
                      забезпечують швидке складання каркаса навіть
                      на великих об’єктах.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Негорюча оцинкована сталь та вбудований
                      пожежний компенсатор утримують конструкцію
                      в разі різкого підвищення температури.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Доступ до комунікацій
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Плити легко демонтуються для доступу до вентиляції,
                      освітлення та інженерних мереж.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Сумісність з KRAFT LED
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Система сумісна зі світильниками KRAFT T‑Led
                      та растровими LED‑панелями 600×600 мм.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Тривалий термін служби
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Цинкування та полімерне покриття захищають
                      каркас від корозії та зберігають зовнішній вигляд
                      протягом багатьох років.
                    </p>
                    <section>
  <h2 className="mb-6 text-4xl font-bold text-sky-900">
    Базова комплектація системи
  </h2>

  <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-sky-900 text-white">
          <th className="border border-slate-300 p-4 text-left">
            Елемент системи
          </th>
          <th className="border border-slate-300 p-4 text-left">
            Призначення та характеристики
          </th>
        </tr>
      </thead>

      <tbody className="text-slate-700">
        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Основний профіль KRAFT Nova 3600
          </td>
          <td className="border border-slate-300 p-4">
            Несучий Т-профіль довжиною 3600 мм
            (висота 25 мм, полиця 24 мм) з пожежним
            компенсатором та отворами для кріплення підвісів.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Поперечний профіль KRAFT Nova 1200
          </td>
          <td className="border border-slate-300 p-4">
            З’єднувальний Т-профіль довжиною 1200 мм
            із замками для формування несучої сітки.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Поздовжній профіль KRAFT Nova 600
          </td>
          <td className="border border-slate-300 p-4">
            Проміжний Т-профіль довжиною 600 мм для
            формування квадратних комірок 600×600 мм.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Пристінний L-кутник
          </td>
          <td className="border border-slate-300 p-4">
            Периметральний декоративно-опорний профіль
            для фіксації країв стелі по периметру приміщення.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Регульований підвіс
          </td>
          <td className="border border-slate-300 p-4">
            Комплект зі спиці-петлі, спиці-гачка та
            пружинного затискача («метелик») для кріплення
            каркаса до перекриття та точного вирівнювання.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
<section>
  <h2 className="mb-6 text-4xl font-bold text-sky-900">
    Порівняння KRAFT Nova та KRAFT Fortis
  </h2>

  <p className="mb-8 text-lg leading-8 text-slate-700">
    Детальне порівняння технічних параметрів, несучої здатності та сфер
    застосування двох лінійок Т-профілю KRAFT для швидкого та точного
    підбору підвісної стелі під вимоги проєкту.
  </p>

  <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-sky-900 text-white">
          <th className="border border-slate-300 p-4 text-left">
            Параметр
          </th>
          <th className="border border-slate-300 p-4 text-left">
            KRAFT Fortis
          </th>
          <th className="border border-slate-300 p-4 text-left">
            KRAFT Nova
          </th>
        </tr>
      </thead>

      <tbody className="text-slate-700">
        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Призначення та клас
          </td>
          <td className="border border-slate-300 p-4">
            Професійна посилена система для високих навантажень і
            відповідальних об’єктів.
          </td>
          <td className="border border-slate-300 p-4">
            Базова полегшена система для стандартних легких стель і
            великих площ.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Типи профілю
          </td>
          <td className="border border-slate-300 p-4">
            Т-24 та Т-15.
          </td>
          <td className="border border-slate-300 p-4">
            Тільки Т-24.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Максимальна несуча здатність
          </td>
          <td className="border border-slate-300 p-4">
            До 12 кг/м².
          </td>
          <td className="border border-slate-300 p-4">
            До 4,5 кг/м².
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Конструкція замка
          </td>
          <td className="border border-slate-300 p-4">
            Посилений цільновирубний замок.
          </td>
          <td className="border border-slate-300 p-4">
            Стандартний цільновирубний замок.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Пожежний компенсатор
          </td>
          <td className="border border-slate-300 p-4">
            Є.
          </td>
          <td className="border border-slate-300 p-4">
            Є.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Довжина профілів
          </td>
          <td className="border border-slate-300 p-4">
            3600 мм, 1200 мм, 600 мм.
          </td>
          <td className="border border-slate-300 p-4">
            3600 мм, 1200 мм, 600 мм.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Колірна гама
          </td>
          <td className="border border-slate-300 p-4">
            Будь-який колір RAL та KRAFT Wood.
          </td>
          <td className="border border-slate-300 p-4">
            Базові кольори RAL або фарбування за RAL.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Сумісність з освітленням
          </td>
          <td className="border border-slate-300 p-4">
            KRAFT T‑Led та LED‑панелі 600×600.
          </td>
          <td className="border border-slate-300 p-4">
            Стандартні LED‑панелі 600×600.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Ціновий сегмент
          </td>
          <td className="border border-slate-300 p-4">
            Середній / Преміум.
          </td>
          <td className="border border-slate-300 p-4">
            Економ.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Рекомендовані об’єкти
          </td>
          <td className="border border-slate-300 p-4">
            ТРЦ, медичні заклади, аеропорти, бізнес‑центри,
            приміщення з важкими плитами.
          </td>
          <td className="border border-slate-300 p-4">
            Офіси, магазини, склади, навчальні та адміністративні
            заклади зі стандартними навантаженнями.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div className="mt-8 rounded-2xl bg-slate-50 p-6">
    <h3 className="mb-4 text-2xl font-semibold text-sky-900">
      Короткий орієнтир для вибору
    </h3>

    <p className="mb-4 text-lg leading-8 text-slate-700">
      <strong>Обирайте KRAFT Fortis</strong>, якщо планується
      використання важких мінеральних, гіпсових або металевих плит,
      касетного грильято GLK чи світильників KRAFT T‑Led.
    </p>

    <p className="text-lg leading-8 text-slate-700">
      <strong>Обирайте KRAFT Nova</strong>, якщо потрібне економічно
      ефективне рішення для стандартних легких плит без додаткового
      навантаження на каркас.
    </p>
  </div>
</section>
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