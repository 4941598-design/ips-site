import Link from "next/link";

export default function SolutionsSection() {
  const solutions = [
    {
      title: "Медичні заклади",
      image: "/images/solutions/medical-solution.jpg",
      link: "/projects/medical",
    },
    {
      title: "Офісні простори",
      image: "/images/solutions/office-solution.jpg",
      link: "/projects/offices",
    },
    {
      title: "Освітні установи",
      image: "/images/solutions/education-solution.jpg",
      link: "/projects/education",
    },
    {
      title: "Ресторанний бізнес",
      image: "/images/solutions/restaurant.jpg",
      link: "/projects/restaurants",
    },
    {
      title: "Торгові центри",
      image: "/images/solutions/mall.jpg",
      link: "/projects/malls",
    },
    {
      title: "Допомога архітекторам і дизайнерам",
      image: "/images/solutions/architect.jpg",
      link: "/architects",
    },
  ];
  

  return (
    <section className="bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-screen-2xl px-6">
        <h2 className="text-center text-5xl font-bold text-sky-900">
          Професійні рішення
        </h2>

        <p className="mt-4 text-center text-lg text-slate-600">
          Для комерційних, медичних та громадських просторів
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution) => (
            <Link
              key={solution.title}
              href={solution.link}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={solution.image}
                alt={solution.title}
                className="h-44 w-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-all duration-300 hover:bg-black/20">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  {solution.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <section className="pt-20 pb-10 bg-white">
  <div className="mx-auto mt-16 flex justify-center">
  <div className="mx-auto max-w-3xl text-center">
    <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold text-sky-900">
      Стельові системи та акустичні рішення
    </h2>

    <p className="mx-auto mt-6 max-w-4xl text-center text-lg leading-8 text-slate-700">
      IPS спеціалізується на постачанні стельових систем, 
      акустичних рішень та архітектурного освітлення для офісів, 
      лікарень, навчальних закладів, ресторанів і торговельних центрів. 
      У каталозі представлені рішення Rockfon, KRAFT, Knauf Ceiling Solutions 
      та Heradesign для сучасних комерційних, медичних і громадських просторів.
    </p>

    

  </div>
  </div>
</section>
      </div>
    </section>
  );
}