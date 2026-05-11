import { Instrument_Sans } from "next/font/google";
import Image from "next/image";

const clientsTitleFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export default function Clients() {
  return (
    <section
      className="border-t border-neutral-200 bg-white px-[47px] py-10 md:py-11"
      aria-labelledby="clients-heading"
    >
      <div className="mx-auto w-full max-w-[1480px]">
        <h2
          id="clients-heading"
          className={`${clientsTitleFont.className} -mt-6 text-center text-[18px] font-medium tracking-tight text-neutral-800`}
        > 
          Trusted by Leading Clients
        </h2>
        <div className="relative mt-8 h-[90px] w-full md:mt-9" aria-label="Logos de clientes">
          <div className="absolute left-0 top-[6px] h-[78px] w-[162px]">
            <Image
              src="/Clientes/SPIAstilleros.png"
              alt="SPI Astilleros"
              width={162}
              height={78}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="absolute left-[300px] top-[16px] h-[60px] w-[216px]">
            <Image
              src="/Clientes/ASTIVIK.png"
              alt="ASTIVIK"
              width={216}
              height={60}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="absolute left-[650px] top-[10px] h-[70px] w-[132px]">
            <Image
              src="/Clientes/CIE.png"
              alt="CIE"
              width={132}
              height={70}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="absolute left-[850px] top-[6px] h-[78px] w-[238px]">
            <Image
              src="/Clientes/ASMAR.png"
              alt="ASMAR"
              width={238}
              height={78}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="absolute left-[1150px] top-[10px] h-[72px] w-[224px]">
            <Image
              src="/Clientes/GuardanFeeder.png"
              alt="Guardan Feeder"
              width={224}
              height={72}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
