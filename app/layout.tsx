import type { Metadata } from "next";
import "./globals.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileContactBar from "./components/MobileContactBar";

export const metadata: Metadata = {
  title:
    "Стельові системи, акустика та освітлення для комерційних об’єктів | IPS",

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
  ],

  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://buddecor.com.ua"),

alternates: {
  canonical: "/",
},

  openGraph: {
  title: "IPS | Стелі, акустика та освітлення",
  description:
    "Комплексні рішення для офісів, лікарень, навчальних закладів і комерційних просторів.",
  url: "https://buddecor.com.ua",
  siteName: "IPS",
  locale: "uk_UA",
  type: "website",
  images: [
    
  ],
},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className="flex min-h-screen flex-col pb-16 lg:pb-0">
  <Header />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
  <MobileContactBar />
</body>
    </html>
  );
}