import HeroHeader from "@/components/layout/header/hero-header";
import { Instrument_Sans } from "next/font/google";
import Image from "next/image";

const welcomeFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const svgPaths = {
  p1b4b7100: "M1.306 0L0 1.298l5.413 5.206L0 11.71l1.306 1.298 6.719-6.504L1.306 0Z",
};

export default function Welcome() {
  return (
    <section className={`${welcomeFont.className} w-full font-bold`}>
      <div className="relative flex min-h-[66vh] w-full flex-col overflow-hidden md:min-h-[70vh]">
        <Image
          src="/WelcomePhoto2.png"
          alt=""
          fill
          className="object-cover object-[30%_40%]"
          sizes="1516px"
          quality={100}
          priority
        />
        <div className="absolute inset-0 bg-[#003b78]/26" />

        <div className="relative z-10 flex min-h-[66vh] flex-col px-8 py-6 md:min-h-[70vh] md:px-10">
          <HeroHeader />

          <p
            className="absolute left-[47px] top-[259px] text-[75.556px] leading-[normal] text-white"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            VICOM
          </p>

          <p
            className="absolute left-[61px] top-[337px] w-[768px] text-[48px] leading-[normal] text-white"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            MARINE ENGINEERING
          </p>

          <div className="absolute bottom-14 left-[47px] w-[220px]">
            <button
              type="button"
              className="border-b border-white pb-1 text-xl text-white"
            >
              About us
            </button>

            {/* Arrow */}
            <div className="absolute left-[100px] top-[10px] h-[13.01px] w-[8.03px]">
              <svg
                className="absolute inset-0 block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 8.02538 13.0077"
              >
                <path d={svgPaths.p1b4b7100} fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
