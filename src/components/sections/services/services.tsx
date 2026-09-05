import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";

const font = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export default async function Services() {
  const { t } = await getI18n();
  return (
    <section className={`${font.className} bg-white`}>
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16 md:px-10 md:py-24">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">{t.home.whatWeDo}</p>
          <h2
            className="mt-3 text-[30px] font-semibold leading-[1.1] text-[#0d2f61] md:text-[42px]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            {t.home.servicesTitle}
          </h2>
          <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-slate-600 md:text-[17px]">
            {t.home.servicesText}
          </p>


          <Link
            href="/products"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#0d2f61] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#163f7d]"
          >
            {t.home.viewProducts}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="grid w-full max-w-[520px] grid-cols-[3fr_2fr] grid-rows-2 gap-3 md:h-[400px] md:justify-self-end">
          <div className="relative row-span-2 min-h-[240px] overflow-hidden rounded-[16px]">
            <Image src="/Homeimagen/Barconaval1.png" alt="" fill className="object-cover" sizes="(min-width: 768px) 310px, 60vw" />
          </div>
          <div className="relative min-h-[110px] overflow-hidden rounded-[16px]">
            <Image src="/Homeimagen/cablesdecor.png" alt="" fill className="object-cover" sizes="(min-width: 768px) 200px, 40vw" />
          </div>
          <div className="relative min-h-[110px] overflow-hidden rounded-[16px]">
            <Image src="/Homeimagen/placasdecor.png" alt="" fill className="object-cover" sizes="(min-width: 768px) 200px, 40vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
