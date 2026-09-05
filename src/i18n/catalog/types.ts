export type CategoryTranslation = { title: string; subtitle?: string; description: string };
export type ProductTranslation = { name: string; summary: string };
export type CatalogTranslation = {
  categories: Record<string, CategoryTranslation>;
  products: Record<string, ProductTranslation>;
};
