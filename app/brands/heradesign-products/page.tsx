import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "HERADESIGN® — екологічні акустичні стелі та стінові панелі | Knauf Ceiling Solutions",

  description:
    "HERADESIGN® — преміальні акустичні стельові та стінові панелі з деревного волокна. Високе звукопоглинання, екологічність, пожежна безпека та дизайнерські рішення для сучасних просторів.",

  keywords: [
    "HERADESIGN",
    "Knauf Ceiling Solutions",
    "акустичні панелі",
    "деревоволокнисті панелі",
    "акустичні стелі",
    "стінові панелі",
    "деревне волокно",
    "архітектурна акустика",
    "HERADESIGN Україна",
  ],
};

const specifications = [
  ["Виробник / Бренд", "HERADESIGN® (Knauf Ceiling Solutions, Австрія)"],
  ["Країна виробництва", "Австрія"],
  ["Матеріал", "Деревне волокно, магнезитове в'яжуче, вода"],
  ["Основні серії", "Superfine, Fine, Macro, Micro, Plano, Alpha+"],
  ["Звукопоглинання (αw)", "від 0,55 до 1,00"],
  ["NRC", "до 1,00–1,05"],
  ["Пожежна безпека", "B-s1,d0 або A2-s1,d0"],
  ["Вологостійкість", "до 90% RH"],
  ["Удароміцність", "Клас 1A"],
  ["Термін служби", "понад 80 років"],
  ["Сертифікати", "Cradle to Cradle, PEFC, FSC, EPD"],
  ["Сумісність", "Т-24, Т-15, CD/UD системи"],
];

export default function HeradesignProductsPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KNAUF CEILING SOLUTIONS
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              HERADESIGN®
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Екологічні акустичні стелі та стінові панелі з деревного волокна
              для сучасних офісів, освітніх закладів, спортивних комплексів,
              ресторанів та громадських просторів.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <Image
                src="/images/products/heradesign/KCS-Heradesign.jpg"
                alt="HERADESIGN"
                width={900}
                height={900}
                className="w-full rounded-3xl shadow-xl"
                priority
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Про бренд HERADESIGN®
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  HERADESIGN® — преміальний австрійський бренд акустичних
                  стельових та стінових панелей із деревного волокна, що входить
                  до портфеля Knauf Ceiling Solutions. Компанія спеціалізується
                  на виробництві екологічних рішень для архітектурної акустики та
                  дизайнерського оздоблення інтер'єрів. 【1-091208\|1】
                </p>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  Панелі виробляються в Австрії з 1908 року та складаються з
                  натуральної ялини, магнезитового в'яжучого та води. Така
                  технологія забезпечує природну міцність, довговічність та
                  здатність регулювати мікроклімат приміщення. 【1-091208\|2】
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Завдяки поєднанню естетики натурального дерева, високих
                  акустичних характеристик та екологічності HERADESIGN® став
                  одним із найвідоміших брендів акустичних систем у світі. 【1-091208\|10】
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <div className="overflow-hidden rounded-3xl border border-slate-200">
                  <table className="w-full">
                    <tbody>
                      {specifications.map(([label, value]) => (
                        <tr
                          key={label}
                          className="border-b border-slate-200"
                        >
                          <td className="w-1/3 bg-slate-50 p-4 font-medium">
                            {label}
                          </td>
                          <td className="p-4">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Основні серії продукції
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Superfine та Fine
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Панелі з дрібним деревним волокном для офісів,
                      готелів, музеїв та конференц-залів. 【1-091208\|4】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Macro, Micro та Plano
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Рішення з різними фактурами та рельєфами для складних
                      дизайнерських інтер'єрів. 【1-091208\|5】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Alpha+ та A2
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Високоефективні акустичні плити з покращеним
                      звукопоглинанням та високою пожежною безпекою. 【1-091208\|6】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Baffle та Sonic Element
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Вертикальні акустичні бафли та острови для open-space
                      просторів та приміщень із відкритими комунікаціями. 【1-091208\|7】
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Переваги HERADESIGN®
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Високе звукопоглинання
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Коефіцієнт звукопоглинання до αw 1,00 забезпечує
                      відмінну акустику навіть у великих просторах. 【1-091208\|10】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Пожежна безпека
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Доступні системи з класом A2-s1,d0 для об'єктів із
                      підвищеними вимогами до пожежної безпеки. 【1-091208\|11】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Удароміцність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Панелі витримують інтенсивну експлуатацію та підходять
                      для спортивних споруд. 【1-091208\|12】
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Наявність міжнародних екологічних сертифікатів
                      підтверджує безпечність матеріалу. 【1-091208\|14】
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Сфери застосування
                </h2>

                <div className="space-y-6">
                  <p className="text-lg leading-8 text-slate-700">
                    HERADESIGN® широко використовується в офісах, навчальних
                    закладах, спортивних аренах, ресторанах, концертних залах,
                    медичних установах та громадських просторах. 【1-091208\|1】【1-091208\|18】
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}