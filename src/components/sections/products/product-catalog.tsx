"use client";

import type { ProductCategory } from "@/app/products/catalog-data";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/context";
import ProductCard from "./product-card";

type Props = {
  categories: ProductCategory[];
  /** Products shown per category row on the index page. */
  preview?: number;
};

export default function ProductCatalog({ categories, preview = 3 }: Props) {
  const { t } = useI18n();
  const [selected, setSelected] = useState("all");
  const [sorted, setSorted] = useState(false);

  const rows = useMemo(() => {
    const filtered =
      selected === "all" ? categories : categories.filter((c) => c.slug === selected);
    return sorted
      ? [...filtered].sort((a, b) => a.title.localeCompare(b.title))
      : filtered;
  }, [categories, selected, sorted]);

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dotted border-[#0d2f61]/25 pb-4 text-[12px]">
        <label className="flex items-center gap-2 text-slate-600">
          <span>{t.products.category}</span>
          <span className="relative">
            <select
              value={selected}
              onChange={(event) => setSelected(event.target.value)}
              className="appearance-none rounded-md border border-transparent bg-transparent py-1 pl-1 pr-6 font-semibold text-[#0d2f61] hover:border-[#0d2f61]/20 focus:border-[#0d2f61]/40 focus:outline-none"
            >
              <option value="all">{t.products.allCategories}</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.title}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#0d2f61]"
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSorted((value) => !value)}
            aria-pressed={sorted}
            className={`rounded-md border px-2 py-1 font-semibold transition-colors ${
              sorted
                ? "border-[#0d2f61] bg-[#0d2f61] text-white"
                : "border-[#0d2f61]/20 text-[#0d2f61] hover:bg-[#0d2f61]/5"
            }`}
          >
            {t.products.sortAZ}
          </button>
          <span className="rounded-md bg-[#0d2f61] p-1.5 text-white" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="8" height="8" rx="1" />
              <rect x="13" y="3" width="8" height="8" rx="1" />
              <rect x="3" y="13" width="8" height="8" rx="1" />
              <rect x="13" y="13" width="8" height="8" rx="1" />
            </svg>
          </span>
        </div>
      </div>

      {/* Category rows */}
      {rows.map((category) => {
        const items = category.products.slice(0, preview);
        const remaining = category.products.length - items.length;

        return (
          <section
            key={category.slug}
            id={category.slug}
            className="grid grid-cols-1 gap-8 border-b border-dotted border-[#0d2f61]/20 py-12 last:border-b-0 md:grid-cols-[minmax(0,260px)_1fr] md:gap-12 md:py-16"
          >
            <div className="flex flex-col">
              <h2 className="text-[24px] font-semibold leading-tight text-[#0d2f61] md:text-[26px]">
                {category.title}
              </h2>
              {category.subtitle && (
                <p className="mt-1 text-[12px] font-medium uppercase tracking-wide text-[#0d2f61]/60">
                  {category.subtitle}
                </p>
              )}
              <p className="mt-4 text-[12px] leading-relaxed text-slate-600">
                {category.description}
              </p>

              <Link
                href={`/products/${category.slug}`}
                className="group mt-8 inline-flex items-center gap-3 text-[12px] font-medium text-slate-700 hover:text-[#0d2f61] md:mt-auto"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0d2f61]/30 text-[#0d2f61] transition-colors group-hover:border-[#0d2f61] group-hover:bg-[#0d2f61] group-hover:text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
                {t.products.viewAll}
                {remaining > 0 && (
                  <span className="text-slate-400">(+{remaining} {t.products.more})</span>
                )}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
