"use client";

import { useActionState } from "react";
import { usePathname } from "next/navigation";
import { submitLead, type LeadState } from "../actions/lead";
import { CONTACTS, OBJECT_TYPES } from "../lib/contacts";

const initialState: LeadState = { status: "idle" };

const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/30";

export default function LeadForm({ dark = false }: { dark?: boolean }) {
  const [state, formAction, pending] = useActionState(submitLead, initialState);
  const pathname = usePathname() ?? "";
  const v = state.values ?? {};
  const label = `mb-1.5 block text-sm font-semibold ${dark ? "text-slate-200" : "text-slate-700"}`;

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl bg-emerald-50 p-8 text-center text-emerald-900">
        <p className="text-2xl font-bold">Дякуємо! Заявку отримано.</p>
        <p className="mt-2 text-base">
          Ми зв&apos;яжемося з вами найближчим часом. Терміново? Телефонуйте:{" "}
          <a href={CONTACTS.phoneHref} className="font-semibold underline">
            {CONTACTS.phoneDisplay}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form key={JSON.stringify(v)} action={formAction} noValidate className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="source" value={pathname} />
      <div className="hidden" aria-hidden="true">
        <label>
          Сайт <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="lead-name" className={label}>Ім&apos;я *</label>
        <input id="lead-name" name="name" defaultValue={v.name} autoComplete="name" required className={field} aria-invalid={!!state.errors?.name} aria-describedby={state.errors?.name ? "lead-name-err" : undefined} />
        {state.errors?.name && <p id="lead-name-err" className="mt-1 text-sm text-red-600">{state.errors.name}</p>}
      </div>

      <div>
        <label htmlFor="lead-phone" className={label}>Телефон *</label>
        <input id="lead-phone" name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" required placeholder="+380" className={field} aria-invalid={!!state.errors?.phone} aria-describedby={state.errors?.phone ? "lead-phone-err" : undefined} />
        {state.errors?.phone && <p id="lead-phone-err" className="mt-1 text-sm text-red-600">{state.errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="lead-type" className={label}>Тип об&apos;єкта</label>
        <select id="lead-type" name="objectType" defaultValue={v.objectType ?? ""} className={field}>
          <option value="">Оберіть</option>
          {OBJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="lead-area" className={label}>Площа, м²</label>
        <input id="lead-area" name="area" defaultValue={v.area} inputMode="numeric" placeholder="Напр. 250" className={field} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="lead-comment" className={label}>Коментар</label>
        <textarea id="lead-comment" name="comment" defaultValue={v.comment} rows={3} placeholder="Що потрібно: акустика, гігієнічні стелі, освітлення…" className={field} />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 whitespace-nowrap rounded-xl bg-amber-500 px-8 py-4 text-lg font-bold text-slate-900 transition-colors hover:bg-amber-400 disabled:opacity-60"
        >
          {pending ? "Надсилаємо…" : "Отримати прорахунок"}
        </button>
        <p className={`text-sm ${dark ? "text-slate-300" : "text-slate-500"}`}>
          Проєкт (PDF/DWG) можна надіслати на{" "}
          <a href={`mailto:${CONTACTS.email}?subject=Проєкт на прорахунок IPS`} className="font-semibold underline">
            {CONTACTS.email}
          </a>
        </p>
      </div>
    </form>
  );
}
