import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ресторанний бізнес | Галерея IPS",
  description:
    "Реалізовані проєкти IPS для ресторанів, кафе та закладів HoReCa. Матеріали будуть додані найближчим часом.",
};

export default function HorecaPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
            IPS GALLERY
          </p>

          <h1 className="mt-4 text-5xl font-bold text-sky-900">
            Ресторанний бізнес
          </h1>

          <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-12">
            <h2 className="text-3xl font-bold text-sky-900">
              Матеріали будуть додані найближчим часом
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              У цьому розділі будуть опубліковані фотографії реалізованих
              об'єктів, приклади використання акустичних та стельових
              систем у ресторанах, кафе, фудкортах і закладах HoReCa.
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              Слідкуйте за оновленнями галереї IPS.
            </p>

            <div className="mt-10">
              <Link
                href="/projects"
                className="rounded-xl bg-sky-900 px-6 py-4 text-white transition hover:bg-sky-800"
              >
                Повернутися до галереї
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}