"use client";

import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/context";
import { useEffect, useState } from "react";
import LanguageSwitcher from "./language-switcher";

const headerFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const linkKeys = [
  { href: "/", key: "home" },
  { href: "/about-us", key: "about" },
  { href: "/products", key: "products" },
  { href: "/clients", key: "clients" },
  { href: "/contact", key: "contact" },
] as const;

// Routes that open with a dark hero image; the logo is white there until the page scrolls.
const darkHeroRoutes = ["/", "/products"];

function hasDarkHero(pathname: string) {
  return darkHeroRoutes.some((route) =>
    route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`),
  );
}

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const links = linkKeys.map((link) => ({ href: link.href, label: t.nav[link.key] }));
  const [scrolled, setScrolled] = useState(false);

  // Logo is white over the dark hero and switches to blue once the hero scrolls away.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${headerFont.className} fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-5`}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between">
        <Link href="/" className="flex h-14 items-center md:h-16" aria-label="VICOM home">
          <Image
            src={scrolled || !hasDarkHero(pathname) ? "/LogoVicomAzul.svg" : "/LogoVicom.svg"}
            alt="VICOM"
            width={160}
            height={45}
            className="h-9 w-auto transition-opacity duration-300 md:h-10"
            priority
          />
        </Link>

        <div className="hidden items-center gap-3 md:flex">
        <nav
          className="flex items-center gap-7 rounded-full border border-[#0d2f61]/10 bg-white/95 px-8 py-2 shadow-[0_10px_40px_-12px_rgba(13,47,97,0.35)] backdrop-blur-md md:flex"
          aria-label="Principal"
        >
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  active ? "text-[#0d2f61]" : "text-slate-600 hover:text-[#0d2f61]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#0d2f61] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>
        <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 md:hidden">
        <LanguageSwitcher />
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0d2f61]/10 bg-white/95 text-[#0d2f61] shadow-[0_10px_40px_-12px_rgba(13,47,97,0.35)] backdrop-blur-md"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="mx-auto mt-2 w-full max-w-[1400px] rounded-3xl border border-[#0d2f61]/10 bg-white p-3 shadow-xl md:hidden"
          aria-label="Principal"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-4 py-3 text-[15px] font-medium ${
                isActive(pathname, link.href)
                  ? "bg-[#0d2f61]/5 text-[#0d2f61]"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
