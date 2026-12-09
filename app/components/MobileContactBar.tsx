import { CONTACTS, LEAD_ANCHOR } from "../lib/contacts";

export default function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
      <a
        href={CONTACTS.phoneHref}
        className="flex min-h-12 items-center justify-center rounded-xl border-2 border-sky-900 font-bold text-sky-900"
      >
        Подзвонити
      </a>
      <a
        href={LEAD_ANCHOR}
        className="flex min-h-12 items-center justify-center rounded-xl bg-amber-500 font-bold text-slate-900"
      >
        Залишити заявку
      </a>
    </div>
  );
}
