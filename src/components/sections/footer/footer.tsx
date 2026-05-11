import { Instrument_Sans } from "next/font/google";

const footerFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function Footer() {
  return (
    <footer className={`${footerFont.className} w-full border-t border-neutral-200 bg-white`}>
      <div className="w-full bg-[#0d3a68] px-6 py-5 text-white md:px-10 md:py-6">
        <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-5 md:grid-cols-5 md:gap-6">
          <div>
            <p className="text-[18px] font-semibold leading-tight">We&apos;re always here to help you...</p>
            <p className="mt-1 text-[13px] font-medium text-white/85">Reach out through our support channels</p>
          </div>

          <div>
            <p className="text-[14px] font-semibold">Company</p>
            <p className="mt-1 text-[14px] font-medium">VICOM LLC - TRADING CO.</p>
          </div>

          <div>
            <p className="text-[14px] font-semibold">Phone</p>
            <p className="mt-1 text-[14px] font-medium">+971 56 493 3456</p>
          </div>

          <div>
            <p className="text-[14px] font-semibold">Email</p>
            <p className="mt-1 text-[14px] font-medium">santiago@vicomtrading.com</p>
          </div>

          <div>
            <p className="text-[14px] font-semibold">Website</p>
            <a href="https://vicomnavals.com" className="mt-1 inline-block text-[14px] font-medium underline">
              vicomnavals
            </a>
          </div>
        </div>

        <div className="mx-auto mt-4 w-full max-w-[1480px] border-t border-white/20 pt-3 text-center text-[12px] text-white/75">
          &copy;2026 VICOM LLC - TRADING CO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
