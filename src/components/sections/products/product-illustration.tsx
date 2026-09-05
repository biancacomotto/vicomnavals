import type { ProductIcon } from "@/app/products/catalog-data";

const paths: Record<ProductIcon, React.ReactNode> = {
  gear: (
    <>
      <circle cx="32" cy="32" r="9" />
      <path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M15 49l4-4M45 19l4-4" />
      <circle cx="32" cy="32" r="18" />
    </>
  ),
  bolt: <path d="M36 6 16 36h14l-2 22 20-30H34l2-22Z" />,
  panel: (
    <>
      <rect x="10" y="10" width="44" height="44" rx="2" />
      <path d="M10 24h44M10 40h44M26 10v44M42 10v44" />
    </>
  ),
  shield: (
    <>
      <path d="M32 6 10 14v16c0 14 9 24 22 28 13-4 22-14 22-28V14L32 6Z" />
      <path d="m22 32 7 7 13-14" />
    </>
  ),
  kitchen: (
    <>
      <rect x="8" y="20" width="48" height="36" rx="2" />
      <path d="M8 32h48M20 8v8M32 8v8M44 8v8" />
      <circle cx="20" cy="26" r="3" />
      <circle cx="32" cy="26" r="3" />
      <circle cx="44" cy="26" r="3" />
    </>
  ),
  pump: (
    <>
      <circle cx="28" cy="36" r="14" />
      <circle cx="28" cy="36" r="5" />
      <path d="M42 36h14M50 30v12M28 22V10h20" />
    </>
  ),
  valve: (
    <>
      <path d="M6 40h20l-4 8h-8l-8-8Zm52 0H38l4 8h8l8-8Z" />
      <rect x="22" y="34" width="20" height="14" rx="2" />
      <path d="M32 34V16M20 16h24" />
    </>
  ),
  cable: (
    <>
      <path d="M8 44c8 0 8-24 16-24s8 24 16 24 8-24 16-24" />
      <path d="M8 34c8 0 8-24 16-24s8 24 16 24 8-24 16-24" opacity=".5" />
    </>
  ),
  helmet: (
    <>
      <path d="M12 40a20 20 0 0 1 40 0" />
      <path d="M6 40h52M26 20v14M38 20v14" />
      <path d="M14 40v6h36v-6" />
    </>
  ),
  extinguisher: (
    <>
      <rect x="22" y="20" width="20" height="36" rx="8" />
      <path d="M28 20v-6h8v6M32 14V8M32 8h12M22 32h20" />
    </>
  ),
  washer: (
    <>
      <rect x="10" y="8" width="44" height="48" rx="3" />
      <circle cx="32" cy="36" r="12" />
      <circle cx="32" cy="36" r="6" />
      <path d="M10 18h44M40 13h8" />
    </>
  ),
  bed: (
    <>
      <path d="M8 56V16M56 56V16M8 30h48M8 46h48" />
      <rect x="14" y="20" width="14" height="8" rx="2" />
      <rect x="14" y="36" width="14" height="8" rx="2" />
    </>
  ),
  engine: (
    <>
      <rect x="14" y="22" width="36" height="24" rx="3" />
      <path d="M22 22v-8h20v8M8 30h6M50 30h6M20 46v8h24v-8M28 30h8v8h-8z" />
    </>
  ),
  anchor: (
    <>
      <circle cx="32" cy="12" r="5" />
      <path d="M32 17v40M20 26h24" />
      <path d="M10 38c2 12 12 19 22 19s20-7 22-19l-6 4M10 38l6 4" />
    </>
  ),
  crane: (
    <>
      <path d="M10 56h44M18 56V20l30-8M18 26l24-6M48 12v12M48 24v10" />
      <path d="M44 38h8l-4 6-4-6Z" />
      <rect x="12" y="46" width="14" height="10" rx="1" />
    </>
  ),
  rope: (
    <>
      <path d="M14 10c10 0 10 10 0 10s-10 10 0 10 10 10 0 10-10 10 0 10 10 4 0 4" />
      <path d="M50 10c-10 0-10 10 0 10s10 10 0 10-10 10 0 10 10 10 0 10-10 4 0 4" />
      <path d="M22 32h20" />
    </>
  ),
  plate: (
    <>
      <path d="M8 44 24 28h32L40 44H8Z" />
      <path d="M8 44v6h32v-6M40 50l16-16v-6" />
      <path d="M14 20l16-10h26" opacity=".5" />
    </>
  ),
  pipe: (
    <>
      <path d="M8 24h24a10 10 0 0 1 10 10v22" />
      <path d="M8 36h24" />
      <path d="M30 36v20" />
      <path d="M6 20v20M36 52h12M36 58h12" />
    </>
  ),
  lifebuoy: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="10" />
      <path d="M32 10v12M32 42v12M10 32h12M42 32h12" />
    </>
  ),
  atex: (
    <>
      <path d="M32 8 6 54h52L32 8Z" />
      <path d="M32 26v14M32 46v2" />
    </>
  ),
  fan: (
    <>
      <circle cx="32" cy="32" r="4" />
      <path d="M32 28c0-12 6-18 14-18-2 8-6 12-14 18ZM36 32c12 0 18 6 18 14-8-2-12-6-18-14ZM32 36c0 12-6 18-14 18 2-8 6-12 14-18ZM28 32c-12 0-18-6-18-14 8 2 12 6 18 14Z" />
    </>
  ),
  battery: (
    <>
      <rect x="8" y="20" width="44" height="24" rx="3" />
      <path d="M52 28h4v8h-4M14 26v12M20 26v12M26 26v12" />
    </>
  ),
  monitor: (
    <>
      <rect x="8" y="12" width="48" height="32" rx="3" />
      <path d="M24 54h16M32 44v10M14 34l8-8 6 6 8-12 6 6 8-6" />
    </>
  ),
  drop: (
    <>
      <path d="M32 8c10 14 18 22 18 32a18 18 0 0 1-36 0c0-10 8-18 18-32Z" />
      <path d="M22 40a10 10 0 0 0 10 10" />
    </>
  ),
  flame: (
    <>
      <path d="M32 6c2 10 12 14 12 28a12 12 0 0 1-24 0c0-6 4-10 4-10s0 6 4 6c0-8 2-16 4-24Z" />
      <path d="M12 56h40" />
    </>
  ),
  weld: (
    <>
      <path d="M8 44l20-20 8 8-20 20H8v-8Z" />
      <path d="M32 20l8-8 8 8-8 8" />
      <path d="M48 6v6M54 12h6M50 20l4 4" />
    </>
  ),
};

export default function ProductIllustration({ icon }: { icon: ProductIcon }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full text-[#0d2f61]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[icon]}
    </svg>
  );
}
