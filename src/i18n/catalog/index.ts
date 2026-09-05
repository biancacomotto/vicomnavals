import { productCategories, type ProductCategory } from "@/app/products/catalog-data";
import type { Locale } from "../config";
import es from "./es";
import pt from "./pt";
import type { CatalogTranslation } from "./types";

const translations: Partial<Record<Locale, CatalogTranslation>> = { es, pt };

/** Returns the catalog with titles, descriptions and product names in the given language. English is the base. */
export function getLocalizedCategories(locale: Locale): ProductCategory[] {
  const translation = translations[locale];
  if (!translation) return productCategories;

  return productCategories.map((category) => {
    const categoryText = translation.categories[category.slug];
    return {
      ...category,
      ...(categoryText ?? {}),
      products: category.products.map((product) => ({
        ...product,
        ...(translation.products[product.slug] ?? {}),
      })),
    };
  });
}

export function getLocalizedCategory(locale: Locale, slug: string) {
  return getLocalizedCategories(locale).find((category) => category.slug === slug);
}
