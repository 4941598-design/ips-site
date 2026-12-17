import type { Metadata } from "next";
import BrandProductButtons from "../../components/BrandProductButtons";

export const metadata: Metadata = {
  title: "Rockfon – акустичні стелі та рішення з кам’яної вати | IPS",

  description:
    "Rockfon — міжнародний виробник акустичних стельових систем із кам’яної вати. Рішення для офісів, лікарень, навчальних закладів та громадських просторів.",

  keywords: [
    "Rockfon",
    "акустичні стелі",
    "Rockfon Україна",
    "стелі з кам’яної вати",
    "акустичні рішення",
    "підвісні стелі Rockfon",
  ],

  alternates: {
    canonical: "/brands/rockfon",
  },
};
export default function RockfonPage() {
  return (
    <main className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-5xl font-bold text-sky-900 lg:text-6xl">
          ROCKFON
        </h1>

        <div className="mt-10 flex justify-center">
          <img
            src="/images/brands/rockfon logo.png"
            alt="Rockfon"
            className="h-24 w-auto lg:h-32"
          />
        </div>

        <h2 className="mt-16 text-3xl font-bold text-slate-900">
          ROCKFON: бренд акустичних стельових систем
        </h2>

        <p className="mt-10 text-lg leading-8 text-slate-700">
          <strong>Rockfon</strong> — міжнародний бренд акустичних стельових і
          стінових рішень, що входить до складу групи ROCKWOOL.
          Спеціалізується на виробництві акустичних панелей із кам’яної вати
          для комерційних, громадських, освітніх, медичних та житлових
          приміщень.
        </p>

        <BrandProductButtons brand="rockfon" />

        <p className="mt-6 text-lg leading-8 text-slate-700">
          Rockfon має данське походження та пов’язаний з історією розвитку
          технологій виробництва кам’яної вати компанії ROCKWOOL. Бренд
          розвиває напрям акустичних рішень, поєднуючи функціональність,
          дизайн і довговічність матеріалів.
        </p>

        <h2 className="mt-16 text-3xl font-bold text-slate-900">
          Принципи виготовлення
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-700">
          Основний матеріал — кам’яна вата, отримана шляхом плавлення
          гірських порід.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          Волокниста структура матеріалу забезпечує ефективне поглинання
          звукових хвиль.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          Поверхня панелей покривається спеціальним декоративним покриттям,
          яке формує зовнішній вигляд і експлуатаційні характеристики.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          Виробництво орієнтоване на стабільність геометрії, якість поверхні
          та акустичні властивості готової продукції.
        </p>

        <h2 className="mt-16 text-3xl font-bold text-slate-900">
          Основні властивості та переваги
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-700">
          <strong>Високе звукопоглинання</strong> — пориста структура кам’яної
          вати ефективно поглинає звукові хвилі та зменшує реверберацію.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Пожежна безпека</strong> — кам’яна вата є негорючим
          матеріалом.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Вологостійкість</strong> — плити зберігають форму та
          геометричну стабільність навіть за високої відносної вологості.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Довговічність</strong> — матеріал стійкий до провисання та
          деформації.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Гігієнічність</strong> — стійкість до розвитку плісняви та
          грибка.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Світловідбиття</strong> — білі поверхні сприяють рівномірному
          розподілу світла в приміщенні.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-700">
          <strong>Дизайн</strong> — широкий вибір фактур, кольорів, форм і
          конструктивних рішень.
        </p>

        <h2 className="mt-16 text-3xl font-bold text-slate-900">
          Головна особливість Rockfon
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-700">
          Поєднання акустичних характеристик кам’яної вати, пожежної безпеки,
          вологостійкості та архітектурної гнучкості в одному стельовому
          рішенні.
        </p>
      </div>
    </main>
  );
}