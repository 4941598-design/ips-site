"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:py-3">
        <div className="flex items-center gap-4">
          <a href="/">
            <img
              src="/images/logo/ips-logo-footer.jpg"
              alt="IPS"
              className="h-12 w-auto lg:h-16"
            />
          </a>
        </div>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-6 text-base font-medium lg:flex xl:gap-10">
          <a href="/" className="hover:text-sky-700">
            Головна
          </a>

          <a href="/about" className="hover:text-sky-700">
            Про компанію
          </a>

          <a href="/brands" className="hover:text-sky-700">
            Бренди
          </a>
<a
  href="/architects"
  className="hover:text-sky-700"
>
  Проєктантам
</a>
          

          <a href="/projects" className="hover:text-sky-700">
            Галерея
          </a>

          <a href="/contacts" className="hover:text-sky-700">
            Контакти
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center text-3xl lg:hidden"
          aria-label="Меню"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="flex flex-col px-6 py-4 text-lg">
            <a
              href="/"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Головна
            </a>

            <a
              href="/about"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Про компанію
            </a>

            <a
              href="/brands"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Бренди
            </a>
<a
  href="/architects"
  className="py-3"
  onClick={() => setMenuOpen(false)}
>
  Проєктантам
</a>
            

            <a
              href="/projects"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Галерея
            </a>

            <a
              href="/contacts"
              className="py-3"
              onClick={() => setMenuOpen(false)}
            >
              Контакти
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}