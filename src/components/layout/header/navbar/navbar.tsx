import AboutUsNavItem from "./items/about-us";
import ClientsNavItem from "./items/clients";
import ContactNavItem from "./items/contact";
import HomeNavItem from "./items/home";
import ProductsNavItem from "./items/products";

export default function Navbar() {
  return (
    <nav
      className="hidden -translate-y-3 gap-8 text-sm md:flex md:-translate-y-4 lg:-translate-y-5"
      aria-label="Principal"
    >
      <HomeNavItem />
      <AboutUsNavItem />
      <ProductsNavItem />
      <ClientsNavItem />
      <ContactNavItem />
    </nav>
  );
}
