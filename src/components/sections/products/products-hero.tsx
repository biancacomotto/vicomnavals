import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  image?: string;
  crumb?: { href: string; label: string };
};

export default function ProductsHero({ title, subtitle, image = "/headerproducto.png", crumb }: Props) {
  return (
    <section className="relative w-full overflow-hidden bg-[#0d2f61]">
      <Image src={image} alt="" fill priority className="object-cover object-center" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d2f61]/80 via-[#0d2f61]/70 to-[#0d2f61]/85" />

      <div className="relative z-10 mx-auto flex min-h-[340px] w-full max-w-[1400px] flex-col justify-end px-6 pb-10 pt-32 md:px-10 md:pb-12">
        {crumb && (
          <Link
            href={crumb.href}
            className="mb-3 inline-flex w-fit items-center gap-2 text-[13px] font-medium text-white/80 hover:text-white"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            {crumb.label}
          </Link>
        )}
        <h1 className="text-[40px] font-bold leading-none text-white md:text-[48px]">{title}</h1>
        <p className="mt-3 max-w-2xl text-[16px] font-medium text-slate-100/90">{subtitle}</p>
      </div>
    </section>
  );
}
