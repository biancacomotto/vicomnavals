import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import PhotoPlaceholder from "./photo-placeholder";

type Props = { className?: string; caption: string; alt: string; placeholder: string };

/** Founder photo at public/about/founder.jpg, shown at its natural aspect ratio. */
export default function FounderPhoto({ className = "", caption, alt, placeholder }: Props) {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/about/founder.jpg"));

  if (!hasPhoto) {
    return (
      <PhotoPlaceholder label={placeholder} caption={caption} className={`min-h-[480px] ${className}`} />
    );
  }

  return (
    <figure className={className}>
      <Image
        src="/about/founder.jpg"
        alt={alt}
        width={1042}
        height={1386}
        priority
        className="h-auto w-full grayscale"
        sizes="(min-width: 768px) 400px, calc(100vw - 48px)"
      />
      <figcaption className="mt-3 text-[13px] leading-snug text-slate-500">{caption}</figcaption>
    </figure>
  );
}
