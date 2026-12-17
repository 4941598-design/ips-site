import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT Mesh – металеві сітчасті підвісні стелі | IPS",

  description:
    "KRAFT Mesh — металеві сітчасті підвісні стелі з просічно-витяжної сітки для офісів, торговельних центрів і громадських просторів. Сучасний дизайн, міцність та акустичні рішення.",

  keywords: [
    "KRAFT Mesh",
    "сітчасті підвісні стелі",
    "просічно-витяжна сітка",
    "металеві сітчасті стелі",
    "акустичні стелі",
    "KRAFT Україна",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-mesh",
  },

  openGraph: {
    title: "KRAFT Mesh – металеві сітчасті підвісні стелі | IPS",
    description:
      "KRAFT Mesh — металеві сітчасті підвісні стелі з просічно-витяжної сітки для офісів, торговельних центрів і громадських просторів. Сучасний дизайн, міцність та акустичні рішення.",
    url: "/brands/kraft-products/kraft-mesh",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/mesh/mesh.jpg",
        alt: "KRAFT Mesh – металеві сітчасті підвісні стелі",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT Mesh – металеві сітчасті підвісні стелі | IPS",
    description:
      "Металеві сітчасті стелі KRAFT Mesh із просічно-витяжної сітки для сучасних комерційних просторів.",
    images: [
      "/images/products/kraft/mesh/mesh.jpg",
    ],
  },
};
export default function KraftMeshPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              Mesh
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Сітчаста підвісна стеля з панелей із просічно-витяжної сітки,
              яка поєднує індустріальну естетику, високу міцність,
              вільну циркуляцію повітря та сучасний дизайн.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/mesh/mesh.jpg"
                alt="Підвісна стеля KRAFT Mesh"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT Mesh — сучасна металева стельова система на основі
                  панелей із просічно-витяжної сітки (ПВС), виготовленої з
                  цільного листа оцинкованої сталі без зварних швів. Завдяки
                  ромбоподібній структурі комірок та характерному ефекту
                  «хвилі» панелі поєднують високу механічну міцність,
                  легкість, візуальну прозорість та виразну індустріальну
                  естетику. 
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Система використовується для суцільних та острівних
                  підвісних стель, облицювання стін і фасадів, створення
                  декоративних перегородок та огороджень. Вона добре
                  підходить для офісів, торговельних центрів,
                  бізнес-просторів, ресторанів, автосалонів, вокзалів та
                  громадських об’єктів. 
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Матеріал панелей:</strong> оцинкована сталь без
                    зварних швів.
                  </li>

                  <li>
                    <strong>Товщина металу:</strong> 1,0 мм.
                  </li>

                  <li>
                    <strong>Товщина полімерного покриття:</strong> 60–80 мкм.
                  </li>

                  <li>
                    <strong>Розміри панелей:</strong> 600×600 мм,
                    600×1200 мм.
                  </li>

                  <li>
                    <strong>Розміри комірок:</strong> 16×8 мм, 30×13 мм,
                    42×14 мм, 60×20 мм.
                  </li>

                  <li>
                    <strong>Монтажні системи:</strong> Lay-On, Lay-In,
                    Clip-In, Hook Lock, Mesh Cloud.
                  </li>

                  <li>
                    <strong>Акустична опція:</strong> SOUNDTEX®,
                    αw = 0,75, NRC = 0,80.
                  </li>

                  <li>
                    <strong>Колір:</strong> будь-який колір за шкалою RAL.
                  </li>

                  <li>
                    <strong>Вологостійкість:</strong> до 95% RH.
                  </li>

                  <li>
                    <strong>Клас пожежної безпеки:</strong>
                    НГ / Євроклас A2-s1,d0.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги системи KRAFT Mesh
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Виразний 3D-ефект
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Залежно від кута огляду та напрямку хвилі комірок
                      стеля виглядає або як суцільна фактурна поверхня,
                      або як легка напівпрозора конструкція.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Висока міцність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Технологія просікання та витягування цільного листа
                      сталі забезпечує стійкість до механічних навантажень
                      і деформацій.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Вільна циркуляція повітря
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Відкрита структура сітки не перешкоджає роботі
                      вентиляції, кондиціонування та систем пожежогасіння.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Покращена акустика
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Використання полотна SOUNDTEX® допомагає суттєво
                      знизити рівень шуму та реверберації.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Зручний доступ до комунікацій
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Панелі легко демонтуються без спеціального
                      інструменту для швидкого обслуговування мереж.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Гнучкість дизайну
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Сумісна зі світильниками KRAFT LED та трековими
                      системами освітлення.
                      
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
                      Бізнес-центри, банки, переговорні кімнати,
                      конференц-зали та коворкінги.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Ритейл та HoReCa
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      ТРЦ, шоуруми, автосалони, ресторани, фудкорти,
                      бари та фітнес-клуби.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські об’єкти
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Аеропорти, вокзали, виставкові центри, навчальні
                      заклади та інфраструктурні об’єкти.
                      
                    </p>
                  </div>
                </div>
              </section>
         <section>
  <h2 className="mb-6 text-4xl font-bold text-sky-900">
    Варіанти виконання та монтажні системи KRAFT Mesh
  </h2>

  <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="bg-sky-900 text-white">
          <th className="border border-slate-300 p-4 text-lg">
            Варіант / Система
          </th>
          <th className="border border-slate-300 p-4 text-lg">
            Тип підвісної системи
          </th>
          <th className="border border-slate-300 p-4 text-lg">
            Конструктивні особливості
          </th>
          <th className="border border-slate-300 p-4 text-lg">
            Візуальний ефект та переваги
          </th>
        </tr>
      </thead>

      <tbody className="text-slate-700">
        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Lay-On (Т-24)
          </td>
          <td className="border border-slate-300 p-4">
            Відкритий каркас із Т-профілю шириною 24 мм.
          </td>
          <td className="border border-slate-300 p-4">
            Прямокутна або квадратна касета без загину кромки
            вкладається зверху на полицю Т-профілю.
          </td>
          <td className="border border-slate-300 p-4">
            Максимально швидкий монтаж та демонтаж, класичний поділ
            стелі на секції, економічне рішення.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Lay-In (Т-15 / Т-24)
          </td>
          <td className="border border-slate-300 p-4">
            Видимий або напівприхований каркас із Т-профілю
            15 мм або 24 мм.
          </td>
          <td className="border border-slate-300 p-4">
            Панель має спеціальну сходинку та опускається нижче
            рівня профілю.
          </td>
          <td className="border border-slate-300 p-4">
            Менш помітний каркас і виразний об’ємний рельєф панелей.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Clip-In
          </td>
          <td className="border border-slate-300 p-4">
            Повністю прихована система на стрингері
            (Omega-профіль).
          </td>
          <td className="border border-slate-300 p-4">
            Панелі защіпуються в несучий профіль знизу.
          </td>
          <td className="border border-slate-300 p-4">
            Монолітна поверхня без видимих профілів та надійна
            фіксація панелей.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Hook Lock
          </td>
          <td className="border border-slate-300 p-4">
            Напівприхований каркас із гачковими зачепами.
          </td>
          <td className="border border-slate-300 p-4">
            Панелі навішуються на несучий профіль.
          </td>
          <td className="border border-slate-300 p-4">
            Стабільна геометрія великих панелей та зручний доступ до
            комунікацій.
          </td>
        </tr>

        <tr>
          <td className="border border-slate-300 p-4 font-semibold">
            Mesh Cloud
          </td>
          <td className="border border-slate-300 p-4">
            Автономний підвіс на регульованих тросах.
          </td>
          <td className="border border-slate-300 p-4">
            Модулі підвішуються окремими острівними елементами над
            потрібними зонами.
          </td>
          <td className="border border-slate-300 p-4">
            Ефектне зонування простору без суцільного перекриття
            стелі.
          </td>
        </tr>

        <tr className="bg-slate-50">
          <td className="border border-slate-300 p-4 font-semibold">
            Акустичне наповнення
          </td>
          <td className="border border-slate-300 p-4">
            Сумісне з усіма системами Mesh.
          </td>
          <td className="border border-slate-300 p-4">
            Неткане акустичне полотно SOUNDTEX® або мінераловатний
            мат.
          </td>
          <td className="border border-slate-300 p-4">
            Поглинання шуму, усунення луни та додаткове приховування
            інженерних комунікацій.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

              <section>
                <img
                  src="/images/products/kraft/mesh/mesh-Cell.webp"
                  alt="mesh-Cell"
                  className="w-full rounded-3xl shadow-xl"
                />
                <p className="mt-4 text-center text-xl font-semibold text-sky-900">
                  mesh-Cell
                </p>
              </section>

              <section>
                <img
                  src="/images/products/kraft/mesh/mesh16×8.webp"
                  alt="16×8"
                  className="w-full rounded-3xl shadow-xl"
                />
                <p className="mt-4 text-center text-xl font-semibold text-sky-900">
                  16×8
                </p>
              </section>

              <section>
                <img
                  src="/images/products/kraft/mesh/mesh 30×13.webp"
                  alt="30×13"
                  className="w-full rounded-3xl shadow-xl"
                />
                <p className="mt-4 text-center text-xl font-semibold text-sky-900">
                  30×13
                </p>
              </section>

              <section>
                <img
                  src="/images/products/kraft/mesh/mesh 42×14.webp"
                  alt="42×14"
                  className="w-full rounded-3xl shadow-xl"
                />
                <p className="mt-4 text-center text-xl font-semibold text-sky-900">
                  42×14
                </p>
              </section>

              <section>
                <img
                  src="/images/products/kraft/mesh/mesh 60×20.webp"
                  alt="60×20"
                  className="w-full rounded-3xl shadow-xl"
                />
                <p className="mt-4 text-center text-xl font-semibold text-sky-900">
                  60×20
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}