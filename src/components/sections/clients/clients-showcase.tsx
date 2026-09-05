import type { Client } from "@/app/clients/clients-data";
import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";

const font = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default async function ClientsShowcase({ clients }: { clients: Client[] }) {
  const { t } = await getI18n();
  const c = t.clients;
  const items = c.items as Record<string, { sector: string; location: string; description: string } | undefined>;
  return (
    <div className={`${font.className} bg-white text-slate-900`}>
      {/* Opening */}
      <section className="mx-auto w-full max-w-[1400px] px-6 pb-6 pt-36 md:px-10 md:pb-8 md:pt-44">
        <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">{c.eyebrow}</p>
        <h1
          className="mt-5 max-w-[900px] text-[40px] font-semibold leading-[1.05] text-[#0d2f61] md:text-[64px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          {c.title}
        </h1>
        <p className="mt-6 max-w-[720px] text-[18px] leading-relaxed text-slate-600 md:text-[21px]">
          {c.lead}
        </p>
      </section>

      {/* Client list */}
      <section className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {clients.map((client, index) => {
            const text = items[client.slug];
            return (
            <article
              key={client.slug}
              id={client.slug}
              className="flex flex-col gap-6 rounded-[22px] border border-[#0d2f61]/10 p-7 scroll-mt-32 md:p-9"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex h-20 w-44 items-center">
                  <Image
                    src={client.logo}
                    alt=""
                    width={client.width}
                    height={client.height}
                    className="max-h-16 w-auto max-w-full object-contain"
                  />
                </div>
                <span className="text-[12px] font-mono text-slate-400">{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div>
                <h2 className="text-[24px] font-semibold leading-tight text-[#0d2f61]">{client.name}</h2>
                <p className="mt-1 text-[12px] font-medium uppercase tracking-wide text-[#0d2f61]/60">
                  {text?.sector ?? client.sector} · {text?.location ?? client.location}
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-slate-600">{text?.description ?? client.description}</p>
              </div>
            </article>
            );
          })}

          {/* CTA card fills the last grid cell */}
          <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#0d2f61] p-7 text-white md:p-9">
            <div>
              <p className="text-[24px] font-semibold leading-tight">{c.ctaTitle}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">
                {c.ctaText}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:santiago@vicomtrading.com"
                className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-semibold text-[#0d2f61] transition-colors hover:bg-slate-100"
              >
                {c.contactUs}
              </a>
              <Link
                href="/products"
                className="inline-flex h-11 items-center rounded-full border border-white/40 px-6 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {c.viewProducts}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
