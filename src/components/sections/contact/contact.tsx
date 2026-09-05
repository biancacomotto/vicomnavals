import { Instrument_Sans } from "next/font/google";
import { getI18n } from "@/i18n/server";
import ContactForm from "./contact-form";

const font = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const channels = [
  {
    key: "email" as const,
    value: "santiago@vicomtrading.com",
    href: "mailto:santiago@vicomtrading.com",
    icon: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  },
  {
    key: "whatsapp" as const,
    value: "+54 11 5765 3632",
    href: "https://wa.me/541157653632",
    external: true,
    icon: (
      <>
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8.4 19L4 20Z" />
        <path d="M9.5 9.5c0 3 2 5 5 5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2-1 1.5Z" />
      </>
    ),
  },
];

export default async function Contact() {
  const { t } = await getI18n();
  const c = t.contact;
  return (
    <div className={`${font.className} bg-white text-slate-900`}>
      <section className="mx-auto w-full max-w-[1120px] px-6 pb-12 pt-32 md:px-10 md:pb-16 md:pt-40">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">{c.eyebrow}</p>
        <h1
          className="mt-4 text-[36px] font-semibold leading-[1.1] text-[#0d2f61] md:text-[52px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          {c.title}
        </h1>
        <p className="mt-6 max-w-[700px] text-[16px] leading-relaxed text-slate-600 md:text-[18px]">
          {c.lead}
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-12 px-6 pb-20 md:grid-cols-[minmax(0,360px)_1fr] md:gap-16 md:px-10 md:pb-24">
        <aside className="space-y-10">
          <ul className="space-y-3">
            {channels.map((channel) => (
              <li key={channel.key}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-[#0d2f61]/10 bg-[#f1f5fb] p-4 transition-colors hover:border-[#0d2f61]/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d2f61] text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {channel.icon}
                    </svg>
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#0d2f61]/60">{c[channel.key]}</span>
                    <span className="block text-[15px] font-semibold text-[#0d2f61] group-hover:underline">{channel.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">{c.offices}</p>
            <ul className="mt-4 divide-y divide-dotted divide-[#0d2f61]/25">
              {c.officeItems.map((office) => (
                <li key={office.city} className="py-3">
                  <p className="text-[15px] font-semibold text-slate-900">
                    {office.city} <span className="font-normal text-slate-400">· {office.country}</span>
                  </p>
                  <p className="text-[13px] text-slate-500">{office.role}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">{c.company}</p>
            <p className="mt-3 text-[15px] font-semibold text-slate-900">VICOM LLC - TRADING CO.</p>
            <p className="text-[13px] text-slate-500">{c.companyTagline}</p>
          </div>
        </aside>

        <div className="rounded-[24px] border border-[#0d2f61]/10 p-6 md:p-10">
          <h2 className="text-[22px] font-semibold text-[#0d2f61]">{c.form.title}</h2>
          <p className="mt-1 text-[14px] text-slate-500">{c.form.hint}</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
