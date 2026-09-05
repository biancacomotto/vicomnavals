"use client";

import type { Product } from "@/app/products/catalog-data";
import { useI18n } from "@/i18n/context";
import ProductIllustration from "./product-illustration";

export default function ProductCard({ product }: { product: Product }) {
  const { t } = useI18n();
  return (
    <article className="group flex h-full flex-col rounded-lg border border-[#0d2f61]/8 bg-[#f1f5fb] p-4 transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(13,47,97,0.45)]">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-slate-600">{product.brand}</span>
        <span className="font-mono text-slate-400">{product.code}</span>
      </div>

      {product.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.image}
          alt={product.name}
          width={300}
          height={160}
          className="mb-6 mt-8 h-[160px] w-full rounded-lg bg-white object-contain p-2"
        />
      ) : (
        <div className="relative mx-auto my-5 flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-white shadow-[inset_0_0_0_1px_rgba(13,47,97,0.06)]" />
          <div className="relative h-16 w-16 transition-transform duration-300 group-hover:scale-105">
            <ProductIllustration icon={product.icon} />
          </div>
        </div>
      )}

      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold leading-snug text-slate-900">{product.name}</h3>
          <p className="mt-1 text-[11px] leading-snug text-slate-500">{product.summary}</p>
        </div>

        {product.pdf ? (
          <a
            href={product.pdf}
            download
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0d2f61] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#163f7d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d2f61] focus-visible:ring-offset-2"
            aria-label={`${t.products.downloadAria} ${product.name}`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" />
            </svg>
            {t.products.pdf}
          </a>
        ) : (
          <a
            href={`mailto:santiago@vicomtrading.com?subject=${encodeURIComponent(`${t.products.askSubject}: ${product.name}`)}`}
            className="inline-flex shrink-0 items-center rounded-full border border-[#0d2f61]/30 px-3 py-1.5 text-[11px] font-semibold text-[#0d2f61] transition-colors hover:bg-[#0d2f61]/5"
            aria-label={`${t.products.askAria} ${product.name}`}
          >
            {t.products.ask}
          </a>
        )}
      </div>
    </article>
  );
}
