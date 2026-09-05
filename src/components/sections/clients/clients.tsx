import { clients } from "@/app/clients/clients-data";
import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";

const font = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export default async function Clients() {
  const { t } = await getI18n();
  return (
    <section id="clients" className={`${font.className} border-b border-dotted border-[#0d2f61]/25 bg-white`} aria-labelledby="clients-heading">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-6 py-12 md:px-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="clients-heading" className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0d2f61]">
            {t.home.clientsHeading}
          </h2>
          <Link href="/clients" className="text-[14px] font-medium text-[#0d2f61] hover:underline">
            {t.home.seeAllClients}
          </Link>
        </div>

        <ul className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:grid-cols-5 md:gap-10">
          {clients.map((client) => (
            <li key={client.slug} className="flex h-16 items-center justify-center">
              <Image
                src={client.logo}
                alt={client.name}
                width={client.width}
                height={client.height}
                className="max-h-14 w-auto max-w-[170px] object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
