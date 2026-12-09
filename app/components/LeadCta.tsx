import { CONTACTS, LEAD_ANCHOR } from "../lib/contacts";

type Props = {
  title: string;
  text: string;
  sample?: boolean;
};

export default function LeadCta({ title, text, sample = false }: Props) {
  return (
    <section className="bg-slate-50 px-6 py-12 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 rounded-3xl bg-sky-900 px-6 py-10 text-center text-white shadow-xl sm:px-10 lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold lg:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-7 text-sky-100 lg:text-lg">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
          <a
            href={LEAD_ANCHOR}
            className="rounded-xl bg-amber-500 px-6 py-4 text-center text-lg font-bold text-slate-900 transition-colors hover:bg-amber-400"
          >
            Отримати прорахунок
          </a>
          {sample ? (
            <a
              href={`mailto:${CONTACTS.email}?subject=Замовлення зразка`}
              className="rounded-xl border-2 border-white/70 px-6 py-4 text-center text-lg font-bold text-white transition-colors hover:bg-white hover:text-sky-900"
            >
              Замовити зразок
            </a>
          ) : (
            <a
              href={CONTACTS.phoneHref}
              className="whitespace-nowrap rounded-xl border-2 border-white/70 px-6 py-4 text-center text-lg font-bold text-white transition-colors hover:bg-white hover:text-sky-900"
            >
              {CONTACTS.phoneDisplay}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
