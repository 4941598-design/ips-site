import LeadForm from "../components/LeadForm";
import { CONTACTS } from "../lib/contacts";

export default function ContactsPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
            IPS
          </p>

          <h1 className="mt-3 text-5xl font-bold lg:text-6xl">
            Контакти
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Готові відповісти на ваші запитання та допомогти з підбором рішень для вашого проєкту.
          </p>
        </div>
      </section>



      {/* Контактна інформація */}
      <section className="px-6 py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-sky-900">Зв&apos;яжіться з нами</h2>
            <a href={CONTACTS.phoneHref} className="flex flex-col gap-1 rounded-2xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:gap-4 transition-colors hover:border-sky-300 hover:bg-sky-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:w-20 sm:text-sm">Телефон</span>
              <span className="text-lg font-bold text-sky-900">{CONTACTS.phoneDisplay}</span>
            </a>
            <a href={`mailto:${CONTACTS.email}`} className="flex flex-col gap-1 rounded-2xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:gap-4 transition-colors hover:border-sky-300 hover:bg-sky-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:w-20 sm:text-sm">Email</span>
              <span className="break-words text-lg font-bold text-sky-900">{CONTACTS.email}</span>
            </a>
            <div className="flex flex-col gap-1 rounded-2xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 sm:w-20 sm:text-sm">Адреса</span>
              <span className="text-lg font-bold text-sky-900">{CONTACTS.city}</span>
            </div>
          </div>

          <div id="zayavka" className="scroll-mt-28 rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <h2 className="text-2xl font-bold text-sky-900">Отримати прорахунок</h2>
            <p className="mt-2 mb-6 text-slate-600">
              Залиште контакти — підберемо систему під ваш об&apos;єкт і надішлемо комерційну пропозицію.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}