"use client";

import { useI18n } from "@/i18n/context";
import { useState } from "react";

const EMAIL = "santiago@vicomtrading.com";

const field =
  "w-full rounded-xl border border-[#0d2f61]/15 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#0d2f61] focus:outline-none focus:ring-2 focus:ring-[#0d2f61]/15";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { t } = useI18n();
  const f = t.contact.form;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    const body = [
      `${f.fieldName}: ${name}`,
      `${f.fieldCompany}: ${company}`,
      `${f.fieldEmail}: ${email}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject || `${f.defaultSubject} ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#0d2f61]/70">{f.name} *</span>
        <input name="name" required autoComplete="name" className={field} placeholder={f.namePlaceholder} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#0d2f61]/70">{f.company}</span>
        <input name="company" autoComplete="organization" className={field} placeholder={f.companyPlaceholder} />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#0d2f61]/70">{f.email} *</span>
        <input name="email" type="email" required autoComplete="email" className={field} placeholder={f.emailPlaceholder} />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#0d2f61]/70">{f.subject}</span>
        <input name="subject" className={field} placeholder={f.subjectPlaceholder} />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#0d2f61]/70">{f.message} *</span>
        <textarea
          name="message"
          required
          rows={6}
          className={`${field} resize-y`}
          placeholder={f.messagePlaceholder}
        />
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-slate-500">
          {f.note} {EMAIL}.
        </p>
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#0d2f61] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#163f7d]"
        >
          {f.send}
        </button>
      </div>

      {sent && (
        <p className="rounded-xl bg-[#f1f5fb] px-4 py-3 text-[14px] text-[#0d2f61] sm:col-span-2" role="status">
          {f.sent} {EMAIL}.
        </p>
      )}
    </form>
  );
}
