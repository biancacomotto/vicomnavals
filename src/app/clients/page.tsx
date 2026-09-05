import { clients } from "@/app/clients/clients-data";
import ClientsShowcase from "@/components/sections/clients/clients-showcase";
import Footer from "@/components/sections/footer/footer";

export const metadata = {
  title: "Clients | Vicom Navals",
};

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <ClientsShowcase clients={clients} />
      <Footer />
    </main>
  );
}
