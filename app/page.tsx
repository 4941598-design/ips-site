import SolutionsSection from "./components/SolutionsSection";
import ProductsSection from "./components/ProductsSection";
import StatsSection from "./components/StatsSection";
import ProjectsGallery from "./components/ProjectsGallery";

export default function HomePage() {
  return (
    <main>
      
      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundImage: "url('/images/projects/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/45" />

        <div className="relative z-10 w-full px-6">
          <div className="flex min-h-[45vh] items-center justify-center py-16 lg:py-20">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-300">
  Працюємо з 1997 року
</p>

<div className="mt-8 flex justify-center">
  <img
    src="/images/logo/ips-logo-full.jpg"
    alt="IPS"
    className="h-32 w-auto lg:h-40"
  />
</div>

              {/*<h1 className="mt-6 text-4xl font-bold leading-tight lg:text-6xl">
                Стелі.
                <br />
                Акустика.
                <br />
                Освітлення.
              </h1>*/}

              <h1 className="mx-auto mt-10 max-w-4xl text-xl font-semibold leading-9 text-slate-200 lg:text-3xl">
  Підвісні стелі, акустичні системи та освітлення для лікарень, офісів, навчальних закладів, ресторанів і торговельних центрів
</h1>

<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-200 lg:text-xl lg:leading-9">
  Проєктування, підбір матеріалів, постачання та технічний супровід по всій Україні.
</p>

<div className="mt-10">
  <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
    <a
  href="/contacts"
  className="w-full max-w-xs rounded-2xl bg-amber-500 sm:w-auto sm:min-w-[260px] sm:max-w-none px-8 py-4 text-center text-lg font-bold text-slate-900 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400"
>
  Отримати консультацію
</a>

    <a
  href="mailto:ips@buddecor.com.ua?subject=Проєкт на прорахунок IPS"
  className="w-full max-w-xs rounded-2xl border-2 sm:w-auto sm:min-w-[260px] sm:max-w-none border-white bg-white/15 px-8 py-4 text-center text-lg font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-slate-900"
>
  Надіслати проєкт
</a>
  </div>
</div>
            </div>
          </div>
        </div>
      </section>

      <StatsSection /> 
<SolutionsSection /> 
<ProductsSection />
{/* <ProjectsGallery /> */}
    </main>
  );
}