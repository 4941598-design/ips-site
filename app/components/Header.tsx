"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACTS, LEAD_ANCHOR, NAV_LINKS } from "../lib/contacts";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:py-3">
        <Link href="/" className="shrink-0 justify-self-start">
          <img
            src="/images/logo/ips-logo-footer.jpg"
            alt="IPS — на головну"
            className="h-12 w-auto lg:h-14"
          />
        </Link>

        {/* Desktop menu — по центру */}
        <nav aria-label="Головне меню" className="hidden items-center justify-center gap-4 text-base font-medium lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap py-2 transition-colors hover:text-sky-700 ${
                  active ? "text-sky-800 underline decoration-amber-500 decoration-2 underline-offset-8" : "text-slate-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop: телефон + CTA */}
        <div className="hidden items-center justify-self-end gap-4 lg:flex">
          <a
            href={CONTACTS.phoneHref}
            aria-label={`Подзвонити ${CONTACTS.phoneDisplay}`}
            title={CONTACTS.phoneDisplay}
            className="flex h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-full font-semibold text-sky-900 hover:bg-slate-100 hover:text-sky-700"
          >
            <PhoneIcon />
          </a>
          <a
            href={LEAD_ANCHOR}
            className="whitespace-nowrap rounded-xl bg-amber-500 px-4 py-3 font-bold text-slate-900 transition-colors hover:bg-amber-400"
          >
            Консультація
          </a>
        </div>

        {/* Mobile: дзвінок + бургер */}
        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={CONTACTS.phoneHref}
            aria-label={`Подзвонити ${CONTACTS.phoneDisplay}`}
            className="flex h-11 w-11 items-center justify-center rounded-full text-sky-900 hover:bg-slate-100"
          >
            <PhoneIcon className="h-6 w-6" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center text-3xl"
            aria-label={menuOpen ? "Закрити меню" : "Меню"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Мобільне меню" className="flex flex-col px-6 py-4 text-lg">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-3 ${active ? "font-semibold text-sky-800" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={LEAD_ANCHOR}
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-xl bg-amber-500 px-5 py-3 text-center font-bold text-slate-900"
            >
              Отримати консультацію
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
