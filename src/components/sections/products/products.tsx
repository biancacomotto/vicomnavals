"use client";

import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const productsFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export default function Products() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative min-h-[102vh] w-full overflow-hidden bg-white"
    >
      <div className="sticky top-0 flex min-h-screen items-center">
        <div
          className={`${productsFont.className} mx-auto grid min-h-screen w-full max-w-[1480px] grid-cols-1 gap-12 px-8 py-14 md:translate-x-6 md:grid-cols-[minmax(0,620px)_minmax(0,640px)] md:items-center md:gap-16 md:px-12 md:py-10`}
        >
          <div
            className={`max-w-[650px] transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h2
              className="text-[41.85px] font-semibold leading-[normal] text-black"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              Industrial & Naval Products
            </h2>

            <div className="mt-8 space-y-6 text-[24px] font-medium leading-[29px] text-neutral-800">
              <p>
                We supply a wide range of high-quality products for the naval, industrial, and
                energy sectors.
              </p>
              <p>
                From mechanical components to electrical systems, our solutions are sourced from
                leading manufacturers across Asia to ensure performance and reliability.
              </p>
            </div>

            <button
              type="button"
              className="mt-16 flex h-[69px] w-[286px] items-center justify-center gap-3 rounded-[34.5px] bg-[#263658] text-[24px] font-medium leading-normal text-white transition-colors duration-300 hover:bg-[#1a2740]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              <span>All Products</span>
              <Image src="/icons/Arrow.svg" alt="" width={16} height={16} aria-hidden="true" />
            </button>
          </div>

          <div
            className={`hidden justify-self-end transition-all delay-100 duration-700 ease-out md:grid ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            aria-hidden="true"
          >
            <div className="grid h-[506px] w-[626px] grid-cols-[308px_302px] grid-rows-2 gap-[16px]">
              <div className="relative row-span-2 overflow-hidden rounded-[22px]">
                <Image
                  src="/Homeimagen/Barconaval1.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="308px"
                  priority
                />
              </div>
              <div className="relative overflow-hidden rounded-[22px]">
                <Image
                  src="/Homeimagen/cablesdecor.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="302px"
                />
              </div>
              <div className="relative overflow-hidden rounded-[22px]">
                <Image
                  src="/Homeimagen/placasdecor.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="302px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
