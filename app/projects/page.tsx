import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 py-32 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center xl:relative xl:left-96">
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
              НАПРЯМКИ ЗАСТОСУВАННЯ
            </p>

            <h1 className="mt-3 text-5xl font-bold lg:text-6xl">
              Галерея
            </h1>

            <p className="mt-6 max-w-3xl text-center text-lg leading-8 text-slate-300">
              Реалізовані рішення для медичних, освітніх, офісних та
              громадських просторів.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-screen-2xl px-6">
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {/* Медичні заклади */}
            <Link
              href="/projects/medical"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/medical-solution.jpg"
                alt="Медичні заклади"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Медичні заклади
                </h3>
              </div>
            </Link>

            {/* Офісні простори */}
            <Link
              href="/projects/offices"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/office-solution.jpg"
                alt="Офісні простори"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Офісні простори
                </h3>
              </div>
            </Link>

            {/* Освітні установи */}
            <Link
              href="/projects/education"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/education-solution.jpg"
                alt="Освітні установи"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Освітні установи
                </h3>
              </div>
            </Link>

            {/* Ресторанний бізнес */}
            <Link
              href="/projects/horeca"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/restaurant.jpg"
                alt="Ресторанний бізнес"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Ресторанний бізнес
                </h3>
              </div>
            </Link>

            {/* Торгові центри */}
            <Link
              href="/projects/retail"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/mall.jpg"
                alt="Торгові центри"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Торгові центри
                </h3>
              </div>
            </Link>

            {/* Спортивні зали */}
            <Link
              href="/projects/sports"
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src="/images/solutions/sports.jpg"
                alt="Спортивні зали"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h3 className="px-4 text-center text-3xl font-bold text-white drop-shadow-lg">
                  Спортивні зали
                </h3>
              </div>
            </Link>

          </div>
        </div>
      </section>
    </main>
  );
}