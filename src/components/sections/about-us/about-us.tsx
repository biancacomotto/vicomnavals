import { rich } from "@/i18n/rich";
import { getI18n } from "@/i18n/server";
import { Instrument_Sans } from "next/font/google";
import Link from "next/link";
import FounderPhoto from "./founder-photo";

const aboutFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const eyebrow = "text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]";
const h2 = "mt-3 text-[26px] font-semibold leading-[1.15] text-[#0d2f61] md:text-[32px]";
const body = "text-[15px] leading-[1.75] text-neutral-700 md:text-[16px]";

export default async function AboutUs() {
  const { t } = await getI18n();
  const a = t.about;

  return (
    <div className={`${aboutFont.className} bg-white text-slate-900`}>
      {/* Opening */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pb-12 pt-32 md:px-10 md:pb-16 md:pt-40">
        <p className={eyebrow}>{a.eyebrow}</p>
        <h1
          className="mt-4 text-[36px] font-semibold leading-[1.1] text-[#0d2f61] md:text-[52px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          {a.title}
        </h1>
        <p className="mt-6 max-w-[760px] text-[18px] font-medium leading-relaxed text-slate-800 md:text-[21px]">
          {a.lead}
        </p>
      </section>

      {/* Founder */}
      <section className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-12 px-6 pb-16 md:grid-cols-[minmax(0,400px)_1fr] md:gap-16 md:px-10 md:pb-20">
        <FounderPhoto caption={a.founderCaption} alt={a.founderAlt} placeholder={a.founderPlaceholder} />

        <div className="max-w-[720px]">
          <p className={eyebrow}>{a.founderEyebrow}</p>
          <h2 className={h2} style={{ fontVariationSettings: "'wdth' 100" }}>
            {a.founderTitle}
          </h2>

          <div className={`mt-8 space-y-6 ${body}`}>
            <p>{rich(a.p1)}</p>
            <p>{rich(a.p2)}</p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-dotted border-[#0d2f61]/30 pt-8 md:grid-cols-4">
            {a.stats.map(([value, label]) => (
              <div key={label}>
                <dt className="text-[26px] font-semibold leading-none text-[#0d2f61] md:text-[30px]">{value}</dt>
                <dd className="mt-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Today */}
      <section className="bg-[#f1f5fb]">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 md:gap-20 md:px-10 md:py-20">
          <div>
            <p className={eyebrow}>{a.worldEyebrow}</p>
            <h2 className={h2} style={{ fontVariationSettings: "'wdth' 100" }}>
              {a.worldTitle}
            </h2>
            <p className={`mt-6 ${body}`}>{rich(a.worldText)}</p>
          </div>

          <div>
            <p className={eyebrow}>{a.generationEyebrow}</p>
            <h2 className={h2} style={{ fontVariationSettings: "'wdth' 100" }}>
              {a.generationTitle}
            </h2>
            <p className={`mt-6 ${body}`}>{a.generationText}</p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {a.services.map((service) => (
                <li key={service} className="flex items-center gap-3 text-[15px] font-medium text-[#0d2f61]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d2f61]" aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="mx-auto w-full max-w-[1120px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[24px] bg-[#0d2f61] px-8 py-10 text-white md:flex-row md:items-center md:px-12 md:py-12">
          <div className="max-w-[720px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/70">{a.commitmentEyebrow}</p>
            <h2
              className="mt-3 text-[24px] font-semibold leading-[1.2] md:text-[30px]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              {a.commitmentTitle}
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-semibold text-[#0d2f61] transition-colors hover:bg-slate-100"
            >
              {a.contactUs}
            </Link>
            <Link
              href="/products"
              className="inline-flex h-11 items-center rounded-full border border-white/40 px-6 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              {a.viewProducts}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
