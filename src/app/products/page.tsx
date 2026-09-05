import Footer from "@/components/sections/footer/footer";
import ProductCatalog from "@/components/sections/products/product-catalog";
import ProductsHero from "@/components/sections/products/products-hero";
import { getLocalizedCategories } from "@/i18n/catalog";
import { getI18n } from "@/i18n/server";
import { Inter } from "next/font/google";

const productsFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Products | Vicom Navals",
};

export default async function ProductsPage() {
  const { locale, t } = await getI18n();
  const categories = getLocalizedCategories(locale);
  return (
    <main className={`${productsFont.className} min-h-screen bg-white text-slate-900`}>
      <ProductsHero
        title={t.products.title}
        subtitle={t.products.subtitle}
      />

      <section className="mx-auto w-full max-w-[1400px] bg-white px-6 py-10 md:px-10 md:py-14">
        <ProductCatalog categories={categories} preview={3} />
      </section>

      <Footer />
    </main>
  );
}
