import Clients from "@/components/sections/clients/clients";
import Footer from "@/components/sections/footer/footer";
import Services from "@/components/sections/services/services";
import Welcome from "@/components/sections/welcome/welcome";

export default function Home() {
  return (
    <main className="w-full">
      <Welcome />
      <Clients />
      <Services />
      <Footer />
    </main>
  );
}
