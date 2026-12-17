import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KRAFT LED – лінійні світлодіодні світильники | IPS",

  description:
    "KRAFT LED — система лінійних світлодіодних світильників для інтеграції в підвісні стелі, грильято та рейкові системи. Рішення T-Led, G-Led і K-Led для офісів та комерційних просторів.",

  keywords: [
    "KRAFT LED",
    "лінійні LED світильники",
    "світлодіодне освітлення",
    "світильники для підвісних стель",
    "KRAFT T-Led",
    "KRAFT G-Led",
    "KRAFT Україна",
  ],

  alternates: {
    canonical: "/brands/kraft-products/kraft-led",
  },

  openGraph: {
    title: "KRAFT LED – лінійні світлодіодні світильники | IPS",
    description:
      "KRAFT LED — система лінійних світлодіодних світильників для інтеграції в підвісні стелі, грильято та рейкові системи. Рішення T-Led, G-Led і K-Led для офісів та комерційних просторів.",
    url: "/brands/kraft-products/kraft-led",
    siteName: "IPS",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/images/products/kraft/led/t-led.jpg",
        alt: "KRAFT LED – лінійні світлодіодні світильники",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRAFT LED – лінійні світлодіодні світильники | IPS",
    description:
      "Лінійні світильники KRAFT LED T-Led, G-Led і K-Led для інтеграції в підвісні стелі та грильято.",
    images: [
      "/images/products/kraft/led/t-led.jpg",
    ],
  },
};
export default function KraftLedPage() {
  return (
    <main className="bg-white">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              KRAFT
            </p>

            <h1 className="mt-3 text-5xl font-bold text-sky-900">
              KRAFT LED
            </h1>

            <p className="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
              Інноваційна система лінійних світлодіодних світильників для
              інтеграції в підвісні стелі на базі Т-профілю, грильято,
              кубоподібних і рейкових систем.
            </p>
          </div>

          <div className="grid gap-12 *:min-w-0 lg:grid-cols-[500px_1fr] lg:items-start">
            <div>
              <img
                src="/images/products/kraft/led/t-led.jpg"
                alt="Система освітлення KRAFT LED"
                className="w-full rounded-3xl shadow-xl"
              />
            </div>

            <div className="space-y-10">
              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Опис продукту
                </h2>

                <p className="mb-4 text-lg leading-8 text-slate-700">
                  KRAFT LED — це інноваційна система вбудованих лінійних
                  світлодіодних світильників, розроблена спеціально для
                  інтеграції в усі види підвісних стель. Завдяки малій вазі
                  та конструкції, що використовує несучий каркас стелі як
                  радіатор тепловідведення, світильники встановлюються без
                  додаткових підвісів практично в будь-якому місці стельової
                  площини. 
                </p>

                <p className="text-lg leading-8 text-slate-700">
                  Система забезпечує рівномірне комфортне освітлення без
                  мерехтіння, високу енергоефективність та тривалий ресурс
                  експлуатації до 50 000 годин. Світильники сертифіковані
                  за українськими та європейськими стандартами та мають
                  офіційну гарантію 3 роки. 
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Модифікації KRAFT LED
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      T-Led
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Встановлюється замість стандартного Т-профілю в
                      стелях типу Armstrong, касетних системах та
                      грильято GLK. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      G-Led
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Монтується на нижню полицю профілю решітчастих та
                      рейкових стель, зокрема класичне та пірамідальне
                      грильято. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      K-Led (InterioLED)
                    </h3>
                    <p className="text-lg leading-8 text-slate-700">
                      Виконується в корпусі кубоподібної рейки та може
                      використовуватися як частина стелі або як окремий
                      підвісний світильник. 
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Технічні характеристики
                </h2>

                <ul className="space-y-3 text-lg leading-8 text-slate-700">
                  <li>
                    <strong>Номінальна потужність:</strong> 29 Вт або 58 Вт.
                  </li>

                  <li>
                    <strong>Світловий потік:</strong> 3217 лм.
                  </li>

                  <li>
                    <strong>Світлова віддача:</strong> 110 лм/Вт.
                  </li>

                  <li>
                    <strong>Колірна температура:</strong> 4700–4770 K.
                  </li>

                  <li>
                    <strong>Індекс передачі кольору:</strong> Ra &gt; 80.
                  </li>

                  <li>
                    <strong>Кут розсіювання:</strong> 120°.
                  </li>

                  <li>
                    <strong>Живлення:</strong> 200–240 В, 50–60 Гц.
                  </li>

                  <li>
                    <strong>Джерело світла:</strong> світлодіоди SMD 2835.
                  </li>

                  <li>
                    <strong>Площа освітлення:</strong> 8–10 м² одним
                    комплектом 29 Вт.
                  </li>

                  <li>
                    <strong>Ресурс роботи:</strong> до 50 000 годин.
                  </li>

                  <li>
                    <strong>Гарантія:</strong> 36 місяців.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-4xl font-bold text-sky-900">
                  Ключові переваги системи KRAFT LED
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Монтаж без додаткових підвісів
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Світильники кріпляться безпосередньо до каркаса
                      підвісної стелі без додаткових несучих елементів.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Повна інтеграція зі стелею
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Конструкція повторює геометрію профілів стельової
                      системи та стає органічною частиною дизайну.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Гнучкість проєктування
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Дає можливість створювати світлові лінії,
                      геометричні композиції та адаптувати освітлення під
                      архітектурні завдання. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Ефективне тепловідведення
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Металевий корпус та каркас стелі працюють як єдиний
                      радіатор, продовжуючи строк служби світлодіодів.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Екологічність та безпечність
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Не містять ртуті та шкідливих речовин, не потребують
                      спеціальної утилізації та складного обслуговування.
                      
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
                      Офіси та коворкінги
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Бізнес-центри, переговорні кімнати, конференц-зали
                      та open-space простори. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Ритейл та ТРЦ
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Торговельні галереї, супермаркети, шоуруми, бутики та
                      автосалони. 
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      Громадські заклади
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Медичні центри, лабораторії, банки, школи,
                      університети та адміністративні будівлі.
                      
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-2xl font-semibold text-sky-800">
                      HoReCa та транспорт
                    </h3>

                    <p className="text-lg leading-8 text-slate-700">
                      Ресторани, готелі, фітнес-центри, вокзали та
                      аеропорти. 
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