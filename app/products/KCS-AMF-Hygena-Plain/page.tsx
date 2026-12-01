import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Сторінка в розробці",
};

export default function Page() {
  return (
    <main className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="text-4xl font-bold text-sky-900">
          Сторінка продукту знаходиться в розробці
        </h1>

        <p className="mt-4 text-lg text-slate-700">
          Контент буде додано найближчим часом.
        </p>
      </div>
    </main>
  );
}