import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";

const welcomeFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export default async function Welcome() {
  const { t } = await getI18n();
  return (
    <section className={`${welcomeFont.className} relative w-full overflow-hidden bg-[#0d2f61] text-white`}>
      <Image
        src="/WelcomePhoto2.png"
        alt=""
        fill
        className="object-cover object-[30%_40%]"
        sizes="100vw"
        quality={100}
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062046]/85 via-[#0d2f61]/55 to-[#0d2f61]/25" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#062046]/80 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[min(86vh,880px)] w-full max-w-[1400px] flex-col justify-end px-6 pb-10 pt-40 md:px-10 md:pb-14">
        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white/75 md:text-[13px]">
          {t.home.eyebrow}
        </p>
        <h1
          className="mt-4 max-w-[820px] text-[44px] font-bold leading-[0.98] md:text-[76px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          VICOM
          <span className="block text-[26px] font-semibold leading-tight text-white/90 md:text-[40px]">
            {t.home.tagline}
          </span>
        </h1>

        <div className="mt-8">
          <Link
            href="/about-us"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[#0d2f61] transition-colors hover:bg-slate-100"
          >
            {t.home.aboutCta}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
          {t.home.stats.map(([value, label]) => (
            <div key={label}>
              <dt className="text-[28px] font-semibold leading-none md:text-[34px]">{value}</dt>
              <dd className="mt-2 text-[11px] font-medium uppercase tracking-wide text-white/70 md:text-[12px]">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
