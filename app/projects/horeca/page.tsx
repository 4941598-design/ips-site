import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ресторанний бізнес | Реалізовані проєкти IPS",
  description:
    "Галерея реалізованих проєктів IPS для ресторанів, кафе, фудкортів та закладів HoReCa. Стельові, акустичні та освітлювальні рішення.",
};

const images = [
  {
    src: "/images/projects/horeca/horeca_01.jpg",
    alt: "Стельові рішення у ресторані",
  },
  {
    src: "/images/projects/horeca/horeca_02.jpg",
    alt: "Дизайн стелі у кафе",
  },
  {
    src: "/images/projects/horeca/horeca_03.jpg",
    alt: "Сучасний ресторанний простір",
  },
  {
    src: "/images/projects/horeca/horeca_04.jpg",
    alt: "Інтер'єр ресторану з акустичними рішеннями",
  },
  {
    src: "/images/projects/horeca/horeca_05.jpg",
    alt: "Декоративна стеля у закладі HoReCa",
  },
  {
    src: "/images/projects/horeca/horeca_06.jpg",
    alt: "Освітлення та стельова система ресторану",
  },
  {
    src: "/images/projects/horeca/horeca_07.jpg",
    alt: "Комерційний простір із сучасною стелею",
  },
];

export default function HorecaPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              IPS GALLERY
            </p>

            <h1 className="mt-4 text-5xl font-bold text-sky-900">
              Ресторанний бізнес
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-600">
              Реалізовані проєкти для ресторанів, кафе, фудкортів та
              закладів HoReCa із застосуванням сучасних підвісних стель,
              акустичних систем та архітектурного освітлення.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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