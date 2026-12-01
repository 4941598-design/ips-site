import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Освітні установи | Галерея IPS",
  description:
    "Реалізовані проєкти IPS для медичних закладів. Фотографії та приклади виконаних робіт будуть додані найближчим часом.",
};

export default function MedicalProjectsPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
            IPS GALLERY
          </p>

          <h1 className="mt-4 text-5xl font-bold text-sky-900">
            Освітні установи
          </h1>

          <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-12">
            <p className="text-2xl font-semibold text-slate-800">
              Матеріали будуть додані найближчим часом
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              У цьому розділі будуть опубліковані фотографії реалізованих
              об'єктів, приклади використання стельових і акустичних систем,
              а також інформація про застосовані рішення IPS.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              Слідкуйте за оновленнями галереї.
            </p>

            <div className="mt-10">
              <Link
                href="/projects"
                className="rounded-xl bg-sky-900 px-6 py-4 text-white transition hover:bg-sky-800"
              >
                Повернутись до галереї
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}