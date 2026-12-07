import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Спортивні зали | Реалізовані проєкти IPS",
  description:
    "Галерея реалізованих проєктів IPS для спортивних залів, фітнес-центрів та спортивних комплексів.",
};

const images = [
  {
    src: "/images/projects/sports/sports_01.jpg",
    alt: "Стельові та акустичні рішення у спортивній залі",
  },
];

export default function SportsProjectsPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              IPS GALLERY
            </p>

            <h1 className="mt-4 text-5xl font-bold text-sky-900">
              Спортивні зали
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-600">
              Реалізовані проєкти для спортивних залів, фітнес-центрів та
              спортивних комплексів із використанням сучасних стельових,
              акустичних та освітлювальних систем IPS.
            </p>
          </div>

          <div className="mt-16 flex justify-center">
            {images.map((image) => (
              <div
                key={image.src}
                className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-[600px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="rounded-xl bg-sky-900 px-8 py-4 text-white transition hover:bg-sky-800"
            >
              Повернутись до галереї
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}