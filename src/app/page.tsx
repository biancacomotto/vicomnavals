import Clients from "@/components/sections/clients/clients";
import Footer from "@/components/sections/footer/footer";
import Products from "@/components/sections/products/products";
import Welcome from "@/components/sections/welcome/welcome";

export default function Home() {
  const isSiteRefreshing = process.env.NEXT_PUBLIC_SITE_STATUS === "refreshing";

  if (isSiteRefreshing) {
    return (
      <main className="relative w-full min-h-screen overflow-hidden bg-slate-950 text-white px-6 py-16 flex items-center justify-center">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

        <section className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl p-8 md:p-12 text-center shadow-2xl shadow-cyan-950/60">
          <p className="inline-flex items-center rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-1 text-xs md:text-sm uppercase tracking-[0.16em] text-cyan-100">
            Actualizacion en curso
          </p>

          <h1 className="mt-6 text-4xl md:text-6xl font-semibold leading-tight text-balance">
            Estamos renovando
            <span className="block text-cyan-200">Vicom Navals</span>
          </h1>

          <p className="mt-5 text-base md:text-xl leading-relaxed text-slate-200/90 max-w-2xl mx-auto">
            Estamos actualizando el sitio para ofrecer una experiencia mas
            clara, rapida y moderna. Muy pronto vamos a estar nuevamente
            online.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="mailto:santiago@vicomtrading.com"
              className="w-full sm:w-auto rounded-full bg-cyan-300 text-slate-950 px-6 py-3 font-semibold hover:bg-cyan-200 transition-colors"
            >
              Contacto por email
            </a>
            <a
              href="https://wa.me/971564933456"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto rounded-full border border-white/35 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Escribir por WhatsApp
            </a>
          </div>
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
