"use server";

import { CONTACTS } from "../lib/contacts";

export type LeadState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone", string>>;
  values?: Record<string, string>;
};

const str = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").trim().slice(0, max);

/*
 * Куди йдуть заявки — налаштовується змінними середовища (Vercel → Settings → Environment Variables):
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  → повідомлення в Telegram
 *   RESEND_API_KEY (+ LEAD_EMAIL_TO, LEAD_EMAIL_FROM) → лист через Resend
 * Можна обидва канали одночасно. Якщо жоден не налаштований — форма показує телефон і email.
 */
async function sendTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
  });
  return res.ok;
}

async function sendEmail(subject: string, text: string, replyHint: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM ?? "IPS сайт <onboarding@resend.dev>",
      to: [process.env.LEAD_EMAIL_TO ?? CONTACTS.email],
      subject,
      text: `${text}\n\n${replyHint}`,
    }),
  });
  return res.ok;
}

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // honeypot: боти заповнюють приховане поле
  if (str(formData.get("website"), 200)) return { status: "success" };

  const name = str(formData.get("name"), 80);
  const phone = str(formData.get("phone"), 30);
  const objectType = str(formData.get("objectType"), 60);
  const area = str(formData.get("area"), 20);
  const comment = str(formData.get("comment"), 1500);
  const source = str(formData.get("source"), 200);

  const values = { name, phone, objectType, area, comment };
  const errors: LeadState["errors"] = {};
  if (name.length < 2) errors.name = "Вкажіть ім’я";
  if (phone.replace(/\D/g, "").length < 10) errors.phone = "Вкажіть номер телефону";
  if (Object.keys(errors).length) {
    return { status: "error", errors, values, message: "Перевірте виділені поля" };
  }

  const text = [
    "Нова заявка з сайту IPS",
    `Ім’я: ${name}`,
    `Телефон: ${phone}`,
    objectType && `Тип об’єкта: ${objectType}`,
    area && `Площа: ${area} м²`,
    comment && `Коментар: ${comment}`,
    source && `Сторінка: ${source}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const results = await Promise.all([
      sendTelegram(text),
      sendEmail(`Заявка з сайту: ${name}, ${phone}`, text, `Передзвоніть клієнту: ${phone}`),
    ]);
    const configured = results.filter((r) => r !== null);
    if (configured.length && configured.some(Boolean)) {
      return { status: "success" };
    }
    if (!configured.length) console.error("[lead] Канал доставки заявок не налаштований (TELEGRAM_* або RESEND_API_KEY)");
  } catch (e) {
    console.error("[lead] Помилка відправки", e);
  }

  return {
    status: "error",
    values,
    message: `Не вдалося надіслати заявку. Зателефонуйте нам: ${CONTACTS.phoneDisplay} або напишіть на ${CONTACTS.email}`,
  };
}
