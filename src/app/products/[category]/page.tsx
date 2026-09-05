import { productCategories } from "@/app/products/catalog-data";
import { getLocalizedCategories } from "@/i18n/catalog";
import { getI18n } from "@/i18n/server";
import Footer from "@/components/sections/footer/footer";
import ProductCard from "@/components/sections/products/product-card";
import ProductsHero from "@/components/sections/products/products-hero";
import { Inter } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";

const productsFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = productCategories.find((item) => item.slug === slug);
  return { title: `${category?.title ?? "Products"} | Vicom Navals` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const { locale, t } = await getI18n();
  const categories = getLocalizedCategories(locale);
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const others = categories.filter((item) => item.slug !== category.slug);

  return (
    <main className={`${productsFont.className} min-h-screen bg-white text-slate-900`}>
      <ProductsHero
        title={category.title}
        subtitle={category.subtitle ?? category.description}
        crumb={{ href: "/products", label: t.products.allProducts }}
      />

      <section className="mx-auto w-full max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,260px)_1fr] md:gap-12">
          <aside>
            <p className="text-[12px] leading-relaxed text-slate-600">{category.description}</p>
            <p className="mt-4 text-[12px] font-semibold text-[#0d2f61]">
              {category.products.length} {t.products.productsCount}
            </p>

            <nav className="mt-10 border-t border-dotted border-[#0d2f61]/25 pt-6" aria-label={t.products.otherCategories}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0d2f61]/60">
                {t.products.otherCategories}
              </p>
              <ul className="mt-3 space-y-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-[13px] font-medium text-slate-700 hover:text-[#0d2f61] hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
