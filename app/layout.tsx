import type { Metadata } from "next";
import "./globals.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title:
    "Стельові системи, акустика та освітлення для комерційних об'єктів | IPS",

  description:
    "IPS — комплексні рішення для лікарень, офісів, навчальних закладів, ресторанів і ТРЦ. Акустичні стелі Rockfon, металеві стелі KRAFT, освітлення та супровід проєктів по Україні.",

  keywords: [
    "підвісні стелі",
    "акустичні стелі",
    "Rockfon",
    "KRAFT",
    "металеві стелі",
    "освітлення",
    "стельові системи",
    "акустика для офісів",
    "стелі для лікарень",
    "стелі для бізнес-центрів",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className="flex min-h-screen flex-col">
  <Header />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
</body>
    </html>
  );
}