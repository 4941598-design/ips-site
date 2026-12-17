import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT Fortis – підвісна система Т-профілів | IPS",

  description:
    "KRAFT Fortis – підсилена підвісна система Т-профілів для модульних стель. Підвищена несуча здатність, надійність та професійні рішення для комерційних об’єктів.",

  keywords: [
    "KRAFT Fortis",
    "Т-профіль",
    "підвісна система",
    "каркас для стелі",
    "підвісні стелі",
    "металеві стелі",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-fortis",
  },

  openGraph: {
    title: "KRAFT Fortis – підвісна система Т-профілів | IPS",
    description:
      "KRAFT Fortis — посилена підвісна система Т-профілів для модульних стель. Підвищена несуча здатність, надійність та професійні рішення для комерційних об’єктів.",
    url: "/brands/kraft-products/kraft-fortis",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/fortis/fortis.jpg",
        alt: "KRAFT Fortis – посилена підвісна система Т-профілів",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT Fortis – підвісна система Т-профілів | IPS",
    description:
      "Посилена підвісна система KRAFT Fortis для модульних стель із підвищеною несучою здатністю.",
    images: [
      "/images/products/kraft/fortis/fortis.jpg",
    ],
  },
};
export default function KraftFortisPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Fortis
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Посилена підвісна система з Т-профілю для модульних стель із
              підвищеною несучою здатністю та професійним рівнем надійності.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/fortis/fortis.jpg"
                alt="KRAFT Fortis"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT Fortis — це посилена професійна підвісна система на
                  основі Т-подібного профілю, розроблена для монтажу
                  модульних підвісних стель усіх типів
                  (мінераловолокнистих, гіпсових, металевих касетних,
                  сітчастих KRAFT Mesh, касетного грильято GLK, скляних і
                  дерев’яних панелей).
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Завдяки потовщеній оцинкованій сталі, додатковим ребрам
                  жорсткості та надійній замковій системі каркас витримує
                  підвищені навантаження та зберігає бездоганну геометрію
                  стелі протягом усього терміну експлуатації.
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Лінійка представлена у двох варіантах видимої ширини
                  полиці — класичному Т-24 (24 мм) та витонченому
                  дизайнерському Т-15 (15 мм). Усі профілі оснащені
                  пожежним компенсатором і повністю уніфіковані за замками
                  з іншими системами KRAFT та світильниками KRAFT LED.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Матеріал профілю:</strong> високоякісна
                    оцинкована сталь із захисним полімерним покриттям
                    (додаткове тиснення та ребра жорсткості).
                  </li>

                  <li>
                    <strong>Варіанти ширини видимої частини:</strong>
                    Т-24 (24 мм) та Т-15 (15 мм).
                  </li>

                  <li>
                    <strong>Типорозміри профілів:</strong> основний —
                    24(15) × 38 × 3600 мм; поперечний —
                    24(15) × 25 × 1200 мм; поздовжній —
                    24(15) × 25 × 600 мм.
                  </li>

                  <li>
                    <strong>Максимальне навантаження:</strong>
                    до 12 кг/м².
                  </li>

                  <li>
                    <strong>Формат комірок каркаса:</strong>
                    стандартні модулі 600×600 мм або 600×1200 мм.
                  </li>

                  <li>
                    <strong>Колірна гама:</strong> білий
                    (RAL 9003 / 9016), чорний (RAL 9005),
                    сірий металік (RAL 9006), графіт (RAL 7024),
                    коричневий (RAL 8017), будь-який колір RAL або
                    текстура дерева KRAFT Wood.
                  </li>

                  <li>
                    <strong>Вологостійкість:</strong> 100% RH.
                  </li>

                  <li>
                    <strong>Клас пожежної безпеки:</strong>
                    НГ / Євроклас A1.
                  </li>

                  <li>
                    <strong>Сертифікація:</strong>
                    відповідність українським будівельним нормам та
                    європейським деклараціям CE.
                  </li>
                </ul>
              </section>

              <section>
                <img
                  src="/images/products/kraft/fortis/fortis-1.jpg"
                  alt="Технічні характеристики KRAFT Fortis"
                  className="w-full rounded-3xl shadow-xl"
                />
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги системи KRAFT Fortis
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Підвищена несуча здатність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Посилена конструкція з додатковими ребрами
                      жорсткості витримує до 12 кг/м², що дає змогу
                      безпечно використовувати важкі акустичні,
                      гіпсові, скляні чи металеві плити.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежний компенсатор
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Спеціальний виріз на основному профілі компенсує
                      теплове розширення металу під час пожежі,
                      запобігаючи обвалу каркаса та зберігаючи шлях
                      евакуації.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Багаторазовий монтаж без пошкоджень
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Цільновирубний замок забезпечує чітку фіксацію з
                      характерним клацанням і дає змогу демонтувати та
                      повторно збирати каркас без деформації замкових
                      з’єднань.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Два формати естетики (Т-24 та Т-15)
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Класичний Т-24 підходить для універсальних рішень,
                      а тонкий Т-15 створює мінімалістичний вигляд та є
                      базою для касетного грильято GLK-15.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Повна сумісність з освітленням KRAFT LED
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Світильники серії KRAFT T-Led та G-Led
                      встановлюються безпосередньо в каркас без потреби
                      в додаткових окремих підвісах.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Уніфікація з іншими лінійками KRAFT
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Однакова конструкція замків дає змогу комбінувати
                      посилені основні профілі Fortis із базовими
                      профілями Nova в межах одного об’єкта.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-6 text-4xl font-bold text-sky-900">
                  Базова комплектація підвісної системи KRAFT Fortis
                </h2>
                <section>
  <h2 className="mb-6 text-4xl font-bold text-sky-900">
    Порівняння KRAFT Fortis та KRAFT Nova
  </h2>

  <p className="mb-8 text-lg leading-8 text-slate-700">
    Детальне порівняння технічних параметрів, несучої здатності та сфер
    застосування двох лінійок Т-профілю KRAFT для швидкого та точного
    підбору підвісної системи під вимоги проєкту.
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
            Призначення
          </td>
          <td className="border border-slate-300 p-4">
            Посилена система для високих навантажень і відповідальних
            об’єктів.
          </td>
          <td className="border border-slate-300 p-4">
            Базова система для стандартних легких стель.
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
            Максимальне навантаження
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
            Колірна гама
          </td>
          <td className="border border-slate-300 p-4">
            RAL + текстури дерева KRAFT Wood.
          </td>
          <td className="border border-slate-300 p-4">
            Базові кольори RAL або фарбування за RAL.
          </td>
        </tr>

        <tr>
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

        <tr className="bg-slate-50">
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

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Рекомендовані об’єкти
          </td>
          <td className="border border-slate-300 p-4">
            ТРЦ, медичні заклади, аеропорти, бізнес‑центри,
            важкі та вологостійкі стелі.
          </td>
          <td className="border border-slate-300 p-4">
            Офіси, магазини, навчальні та адміністративні будівлі.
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
      <strong>Обирайте KRAFT Fortis</strong>, якщо використовуються
      важкі мінеральні, гіпсові або металеві плити, касети грильято GLK,
      лінійні світильники KRAFT T‑Led або необхідний профіль Т‑15.
    </p>

    <p className="text-lg leading-8 text-slate-700">
      <strong>Обирайте KRAFT Nova</strong>, якщо потрібне економічне
      рішення для стандартних легких стельових плит без значного
      навантаження на каркас.
    </p>
  </div>
</section>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-sky-900 text-white">
                        <th className="border border-slate-300 p-4 text-left font-semibold">
                          Елемент системи
                        </th>
                        <th className="border border-slate-300 p-4 text-left font-semibold">
                          Розміри та виконання
                        </th>
                        <th className="border border-slate-300 p-4 text-left font-semibold">
                          Призначення
                        </th>
                      </tr>
                    </thead>

                    <tbody className="text-slate-700">
                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Основний Т-профіль (несучий)
                        </td>
                        <td className="border border-slate-300 p-4">
                          Ширина 24 або 15 мм, висота 38 мм,
                          довжина 3600 мм
                        </td>
                        <td className="border border-slate-300 p-4">
                          Головний несучий елемент каркаса; кріпиться до
                          перекриття на підвісах і має пожежний
                          компенсатор.
                        </td>
                      </tr>

                      <tr className="bg-slate-50">
                        <td className="border border-slate-300 p-4 font-semibold">
                          Поперечний Т-профіль
                        </td>
                        <td className="border border-slate-300 p-4">
                          Ширина 24 або 15 мм, висота 25 мм,
                          довжина 1200 мм
                        </td>
                        <td className="border border-slate-300 p-4">
                          З’єднує основні профілі між собою,
                          формуючи базову решітку з кроком 600×1200 мм.
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Поздовжній Т-профіль
                        </td>
                        <td className="border border-slate-300 p-4">
                          Ширина 24 або 15 мм, висота 25 мм,
                          довжина 600 мм
                        </td>
                        <td className="border border-slate-300 p-4">
                          Ділить секцію 600×1200 мм навпіл для
                          встановлення стандартних стельових плит
                          600×600 мм.
                        </td>
                      </tr>

                      <tr className="bg-slate-50">
                        <td className="border border-slate-300 p-4 font-semibold">
                          Пристінний профіль (кутник)
                        </td>
                        <td className="border border-slate-300 p-4">
                          L-профіль (19×24 мм) або дворівневий
                          W-профіль, довжина 3000 мм
                        </td>
                        <td className="border border-slate-300 p-4">
                          Монтується по периметру стін для опори
                          крайніх плит та акуратного примикання стелі.
                        </td>
                      </tr>

                      <tr>
                        <td className="border border-slate-300 p-4 font-semibold">
                          Регульований підвіс
                        </td>
                        <td className="border border-slate-300 p-4">
                          Дріт із гаком + дріт із вушком +
                          розтискна пружина («метелик»)
                        </td>
                        <td className="border border-slate-300 p-4">
                          Підвішує основний профіль до перекриття та
                          дає змогу точно виставити рівень стелі по висоті.
                        </td>
                      </tr>
                    </tbody>
                  </table>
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
                      Бізнес-центри, коворкінги, переговорні кімнати,
                      державні установи та банки.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Торгівля та сфера послуг
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Супермаркети, торговельно-розважальні центри,
                      шоуруми, автосалони та заклади HoReCa.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Медицина та освіта
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Клініки, лабораторії, лікарні, школи та університети.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські та транспортні об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аеропорти, вокзали, конференц-зали та коридори
                      з інтенсивним рухом повітряних потоків.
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