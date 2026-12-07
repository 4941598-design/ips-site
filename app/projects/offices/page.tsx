import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Офісні простори | Реалізовані проєкти IPS",
  description:
    "Галерея реалізованих проєктів IPS для офісів, бізнес-центрів, переговорних кімнат та корпоративних просторів.",
};

const images = [
  { src: "/images/projects/offices/offices-01.jpg", alt: "Сучасний офіс IPS 1" },
  { src: "/images/projects/offices/offices-02.jpg", alt: "Сучасний офіс IPS 2" },
  { src: "/images/projects/offices/offices_03.jpg", alt: "Переговорна кімната" },
  { src: "/images/projects/offices/offices_04.jpg", alt: "Офісний простір" },
  { src: "/images/projects/offices/office_05.jpg", alt: "Зона відпочинку офісу" },
  { src: "/images/projects/offices/office_06.jpg", alt: "Сучасний інтер'єр офісу" },
  { src: "/images/projects/offices/office_07.jpg", alt: "Open space офіс" },
  { src: "/images/projects/offices/office_08.jpg", alt: "Стельові рішення IPS" },
  { src: "/images/projects/offices/office_09.jpg", alt: "Освітлення та стеля" },
  { src: "/images/projects/offices/office_10.jpg", alt: "Офісна зона" },
  { src: "/images/projects/offices/office_11.jpg", alt: "Акустичні рішення в офісі" },
  { src: "/images/projects/offices/office_12.jpg", alt: "Сучасний корпоративний простір" },
];

export default function OfficesProjectsPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              IPS GALLERY
            </p>

            <h1 className="mt-4 text-5xl font-bold text-sky-900">
              Офісні простори
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-slate-600">
              Реалізовані проєкти для бізнес-центрів, офісів,
              переговорних кімнат та корпоративних просторів із
              використанням сучасних стельових, акустичних та
              освітлювальних рішень IPS.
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