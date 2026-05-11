import Clients from "@/components/sections/clients/clients";
import Footer from "@/components/sections/footer/footer";
import Products from "@/components/sections/products/products";
import Welcome from "@/components/sections/welcome/welcome";

export default function Home() {
  const isSiteRefreshing = process.env.NEXT_PUBLIC_SITE_STATUS === "refreshing";

  if (isSiteRefreshing) {
    return (
      <main className="w-full min-h-screen flex items-center justify-center px-6">
        <section className="max-w-2xl text-center space-y-4">
          <p className="text-sm tracking-[0.2em] uppercase text-slate-500">
            Vicom Navals
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-900">
            Estamos renovando nuestro sitio web
          </h1>
          <p className="text-base md:text-lg text-slate-600">
            Estamos actualizando la experiencia para mostrar mejor nuestros
            servicios. Volvemos muy pronto.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="w-full">
      <Welcome />
      <Clients />
      <Products />
      <Footer />
    </main>
  );
}
