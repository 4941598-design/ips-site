import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Медичні заклади | Реалізовані проєкти IPS",
  description:
    "Галерея реалізованих проєктів IPS для лікарень, медичних центрів та клінік. Підвісні стелі, акустичні рішення та освітлення.",
};

const images = [
  {
    src: "/images/projects/medical/medical_01.jpg",
    alt: "Підвісна стеля у медичному центрі",
  },
  {
    src: "/images/projects/medical/medical_02.jpg",
    alt: "Інтер'єр лікарні з акустичними стелями",
  },
  {
    src: "/images/projects/medical/medical_03.jpg",
    alt: "Сучасний медичний центр IPS",
  },
  {
    src: "/images/projects/medical/medical_04.jpg",
    alt: "Стельова система в медичному закладі",
  },
];

export default function MedicalProjectsPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              IPS GALLERY
            </p>

            <h1 className="mt-4 text-5xl font-bold text-sky-900">
              Медичні заклади
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-600">
              Реалізовані проєкти для лікарень, приватних клінік,
              медичних центрів та закладів охорони здоров'я із
              використанням акустичних та стельових систем IPS.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {images.map((image) => (
              <div
                key={image.src}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
              >
                <img
  src={image.src}
  alt={image.alt}
  className="h-[450px] w-full object-cover transition duration-500 hover:scale-105"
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