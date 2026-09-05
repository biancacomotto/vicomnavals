import Contact from "@/components/sections/contact/contact";
import Footer from "@/components/sections/footer/footer";

export const metadata = {
  title: "Contact | Vicom Navals",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Contact />
      <Footer />
    </main>
  );
}
