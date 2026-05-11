import Clients from "@/components/sections/clients/clients";
import Footer from "@/components/sections/footer/footer";
import Products from "@/components/sections/products/products";
import Welcome from "@/components/sections/welcome/welcome";

export default function Home() {
  return (
    <main className="w-full">
      <Welcome />
      <Clients />
      <Products />
      <Footer />
    </main>
  );
}
