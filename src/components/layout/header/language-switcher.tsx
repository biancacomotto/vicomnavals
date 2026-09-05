"use client";

import { setLocale } from "@/i18n/actions";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";
import { useEffect, useRef, useState, useTransition } from "react";

function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const common = `h-full w-full ${className}`;
  if (locale === "es") {
    return (
      <svg viewBox="0 0 32 32" className={common} aria-hidden="true">
        <rect width="32" height="32" fill="#c60b1e" />
        <rect y="8" width="32" height="16" fill="#ffc400" />
      </svg>
    );
  }
  if (locale === "pt") {
    return (
      <svg viewBox="0 0 32 32" className={common} aria-hidden="true">
        <rect width="32" height="32" fill="#009c3b" />
        <path d="M16 5 29 16 16 27 3 16Z" fill="#ffdf00" />
        <circle cx="16" cy="16" r="5.5" fill="#002776" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className={common} aria-hidden="true">
      <rect width="32" height="32" fill="#012169" />
      <path d="M0 0 32 32M32 0 0 32" stroke="#fff" strokeWidth="6" />
      <path d="M0 0 32 32M32 0 0 32" stroke="#c8102e" strokeWidth="2.5" />
      <path d="M16 0v32M0 16h32" stroke="#fff" strokeWidth="9" />
      <path d="M16 0v32M0 16h32" stroke="#c8102e" strokeWidth="5" />
    </svg>
  );
}

export default function LanguageSwitcher({ light = false }: { light?: boolean }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    startTransition(() => {
      void setLocale(next);
    });
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.language}: ${localeNames[locale]}`}
        className={`flex h-11 w-11 items-center justify-center rounded-full border bg-white/95 shadow-[0_10px_40px_-12px_rgba(13,47,97,0.35)] backdrop-blur-md transition-transform hover:scale-105 ${
          light ? "border-white/40" : "border-[#0d2f61]/10"
        } ${pending ? "opacity-60" : ""}`}
      >
        <span className="h-6 w-6 overflow-hidden rounded-full ring-1 ring-black/10">
          <Flag locale={locale} />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.language}
          className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[160px] overflow-hidden rounded-2xl border border-[#0d2f61]/10 bg-white p-1.5 shadow-xl"
        >
          {locales.map((item) => (
            <li key={item} role="option" aria-selected={item === locale}>
              <button
                type="button"
                onClick={() => choose(item)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                  item === locale ? "bg-[#0d2f61]/5 text-[#0d2f61]" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="h-5 w-5 overflow-hidden rounded-full ring-1 ring-black/10">
                  <Flag locale={item} />
                </span>
                {localeNames[item]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
