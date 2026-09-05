export type Client = {
  slug: string;
  name: string;
  logo: string;
  /** Intrinsic logo size, used to keep aspect ratio. */
  width: number;
  height: number;
  sector: string;
  location: string;
  description: string;
};

export const clients: Client[] = [
  {
    slug: "spi-astilleros",
    name: "SPI Astilleros",
    logo: "/Clientes/SPIAstilleros.png",
    width: 182,
    height: 88,
    sector: "Shipyard",
    location: "Argentina",
    description:
      "Shipbuilding and repair yard. We supply outfitting, mechanical and electrical components for new builds and refits.",
  },
  {
    slug: "astivik",
    name: "ASTIVIK Shipyard",
    logo: "/Clientes/ASTIVIK.png",
    width: 242,
    height: 68,
    sector: "Shipyard",
    location: "Colombia",
    description:
      "Repair and maintenance yard for merchant and offshore vessels. Ongoing supply of marine spares and safety equipment.",
  },
  {
    slug: "cie",
    name: "CIE",
    logo: "/Clientes/CIE.png",
    width: 149,
    height: 79,
    sector: "Industrial manufacturing",
    location: "Paraguay",
    description:
      "Industrial manufacturer. Electrical and mechanical components sourced for their production lines and plant maintenance.",
  },
  {
    slug: "asmar",
    name: "ASMAR",
    logo: "/Clientes/ASMAR.png",
    width: 1856,
    height: 2103,
    sector: "Naval shipyard",
    location: "Chile",
    description:
      "Navy shipyards and workshops. Certified marine panels, habitability equipment and technical supplies for naval vessels.",
  },
  {
    slug: "guaran-feeder",
    name: "Guarán Feeder",
    logo: "/Clientes/GuardanFeeder.png",
    width: 3444,
    height: 702,
    sector: "River transport",
    location: "Paraguay",
    description:
      "River feeder and logistics operator. Deck hardware, mooring equipment and consumables for the barge fleet.",
  },
];
