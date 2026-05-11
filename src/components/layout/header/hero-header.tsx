import Image from "next/image";
import Navbar from "./navbar/navbar";

export default function HeroHeader() {
  return (
    <div className="flex h-16 shrink-0 items-center justify-between text-white md:h-20">
      <div className="-ml-3 -mt-5 flex h-8 items-center md:-ml-6 md:-mt-2 md:h-10 lg:-ml-5 lg:-mt-3 lg:h-12">
        <Image
          src="/LogoVicom.svg"
          alt="VICOM"
          width={40}
          height={80}
          className="h-full w-auto"
          priority
        />
      </div>
      <Navbar />
    </div>
  );
}
