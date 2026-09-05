import AboutUs from "@/components/sections/about-us/about-us";
import Footer from "@/components/sections/footer/footer";

export const metadata = {
  title: "About us | Vicom Navals",
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <AboutUs />
      <Footer />
    </main>
  );
}
