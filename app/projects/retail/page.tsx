import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Торговельні центри | Реалізовані проєкти IPS",
  description:
    "Галерея реалізованих проєктів IPS для торговельних центрів, магазинів та комерційних просторів.",
};

const images = [
  {
    src: "/images/projects/retail/retail_01.jpg",
    alt: "Стельова система в торговельному центрі",
  },
  {
    src: "/images/projects/retail/retail_02.jpg",
    alt: "Освітлення та стеля в комерційному просторі",
  },
  {
    src: "/images/projects/retail/retail_03.jpg",
    alt: "Дизайнерське стельове рішення для магазину",
  },
];

export default function RetailProjectsPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              IPS GALLERY
            </p>

            <h1 className="mt-4 text-5xl font-bold text-sky-900">
              Торговельні центри
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-600">
              Реалізовані проєкти для торговельних центрів, магазинів,
              шоурумів та комерційних просторів із використанням
              сучасних стельових, акустичних та освітлювальних систем IPS.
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

          
        </div>
      </section>
    </main>
  );
}