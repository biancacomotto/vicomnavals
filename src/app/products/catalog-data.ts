export type ProductIcon =
  | "gear" | "bolt" | "panel" | "shield" | "kitchen" | "pump" | "valve" | "cable" | "helmet"
  | "extinguisher" | "washer" | "bed" | "engine" | "anchor" | "crane" | "rope" | "plate" | "pipe"
  | "lifebuoy" | "atex" | "fan" | "battery" | "monitor" | "drop" | "flame" | "weld";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  code: string;
  summary: string;
  icon: ProductIcon;
  /** Path under public/ to the catalog PDF. Only products with a catalog get the download button. */
  pdf?: string;
  /** Product photo under public/. Falls back to a line icon when missing. */
  image?: string;
};

export type ProductCategory = {
  slug: string;
  title: string;
  /** Original Spanish name of the category. */
  subtitle?: string;
  description: string;
  image: string;
  products: Product[];
};

// Catalog PDFs in public/catalog. Several products can share one catalog.
const PDF = {
  anchorsChains: "/catalog/anchors-chains.pdf",
  deckMachinery: "/catalog/deck-machinery.pdf",
  jrc: "/catalog/jrc-navigation-communication.pdf",
  industrialFans: "/catalog/industrial-fans.pdf",
  communication: "/catalog/communication-systems.pdf",
  publicAddress: "/catalog/public-address-system.pdf",
  ropes: "/catalog/ropes.pdf",
  pilotChair: "/catalog/pilot-chair-spl-03.pdf",
  quickClosingValves: "/catalog/quick-closing-valves.pdf",
  billytex: "/catalog/billytex-sl600-deck-floor.pdf",
  hvac: "/catalog/hvac-ventilation-dampers.pdf",
  panels: "/catalog/panels-bathrooms-doors-insulation.pdf",
  cbm80: "/catalog/cbm-80-ceramic-weld-backing.pdf",
  dtp: "/catalog/dtp-series-ceramic-weld-backing.pdf",
  cbmG22: "/catalog/cbm-g22-saw-weld-backing.pdf",
} as const;

type Line = [slug: string, name: string, summary: string, icon: ProductIcon, pdf?: string];

// Products that already have a photo in public/products/<category>/<slug>.png
const productImages: Record<string, string[]> = {
  outfitting: [
    "accommodation",
    "panels-doors-modular-bathrooms",
    "thermal-acoustic-insulation",
    "billytex-sl600-deck-floor",
    "marine-furniture",
    "pilot-chair-spl-03",
    "sanitary-potable-water",
    "deck-equipment",
    "signage-onboard-safety",
    "ventilation-hvac",
    "industrial-fans",
  ],
};

function lines(prefix: string, brand: string, items: Line[], categorySlug?: string): Product[] {
  return items.map(([slug, name, summary, icon, pdf], index) => ({
    slug,
    name,
    brand,
    code: `VC-${prefix}-${String((index + 1) * 10).padStart(3, "0")}`,
    summary,
    icon,
    pdf,
    image:
      categorySlug && productImages[categorySlug]?.includes(slug)
        ? `/products/${categorySlug}/${slug}.png`
        : undefined,
  }));
}

export const productCategories: ProductCategory[] = [
  {
    slug: "outfitting",
    title: "Outfitting",
    subtitle: "Alistamiento / Outfitting general",
    description:
      "Everything that equips the vessel beyond hull and main machinery: accommodation, insulation, furniture, sanitary systems, deck fittings and on-board safety signage.",
    image: "/Homeimagen/Barconaval1.png",
    products: lines("OF", "Vicom Outfitting", [
      ["accommodation", "Complete Accommodation", "Turnkey habitability packages: cabins, mess rooms and wet units.", "bed"],
      ["panels-doors-modular-bathrooms", "Panels, Doors & Modular Bathrooms", "Fire-rated wall and ceiling panels, marine doors and prefabricated wet units.", "panel", PDF.panels],
      ["thermal-acoustic-insulation", "Thermal & Acoustic Insulation", "Mineral wool and composite insulation for hull, decks and bulkheads.", "panel", PDF.panels],
      ["billytex-sl600-deck-floor", "Billytex SL-600 Deck Floor", "Ultra-lightweight self-leveling deck underlayment, IMO FTP 2010, CE/USCG/DNV/ABS.", "plate", PDF.billytex],
      ["marine-furniture", "Marine Furniture", "Cabin, galley and mess furniture built to marine standards.", "kitchen"],
      ["pilot-chair-spl-03", "Pilot Chair SPL-03", "Deck mounting bridge pilot chair, fixed type, 360° swivel and up/down column.", "bed", PDF.pilotChair],
      ["sanitary-potable-water", "Sanitary & Potable Water Systems", "Modular bathrooms, vacuum toilets and potable water treatment.", "drop", PDF.panels],
      ["deck-equipment", "Deck Equipment", "Ladders, handrails, fenders and access equipment.", "gear"],
      ["signage-onboard-safety", "Signage & On-board Safety", "IMO photoluminescent signage and safety markings.", "shield"],
      ["ventilation-hvac", "Air Conditioning, Ventilation & Dampers", "Marine HVAC units, ducting, fire dampers and climate control.", "fan", PDF.hvac],
      ["industrial-fans", "Industrial Fans", "Axial and centrifugal fans for engine rooms, cargo holds and industrial plants.", "fan", PDF.industrialFans],
    ], "outfitting"),
  },
  {
    slug: "machinery-propulsion",
    title: "Machinery & Propulsion",
    subtitle: "Máquinas / Propulsión",
    description:
      "Main and auxiliary machinery for the engine room: engines, generators, pumps, compressors, transmission and hydraulic systems.",
    image: "/Homeimagen/Barconaval1.png",
    products: lines("MP", "Vicom Power", [
      ["main-engines", "Main Engines", "Medium and high speed marine diesel engines and spares.", "engine"],
      ["generators", "Generators", "Marine generator sets and alternators for ship service power.", "bolt"],
      ["pumps", "Pumps", "Bilge, fire, ballast and fuel pumps in bronze and stainless steel.", "pump"],
      ["compressors", "Compressors", "Starting air and service air compressors with receivers.", "gear"],
      ["reduction-gears-shafts-propellers", "Reduction Gears, Shafts & Propellers", "Gearboxes, shaft lines, bearings and fixed pitch propellers.", "gear"],
      ["hydraulic-systems", "Hydraulic Systems", "Power packs, cylinders, hoses and hydraulic controls.", "pipe"],
    ]),
  },
  {
    slug: "electrical",
    title: "Electrical",
    subtitle: "Eléctricos y electricidad",
    description:
      "Power distribution, cabling, lighting, automation, monitoring and communication systems for naval, industrial and energy installations.",
    image: "/FerryHero2.png",
    products: lines("EL", "Vicom Electric", [
      ["switchboards", "Switchboards", "Main and emergency switchboards, distribution panels and MCCs.", "bolt"],
      ["marine-cables", "Marine Cables", "Halogen-free power, control and instrumentation cables.", "cable"],
      ["marine-lighting", "Marine Lighting", "LED interior, deck and navigation lighting, IP66/IP67.", "bolt"],
      ["navigation-communication-jrc", "Navigation & Radio Electronics (JRC)", "Radars, ECDIS, GMDSS, AIS and satellite communication from JRC.", "monitor", PDF.jrc],
      ["communication-systems", "Internal Communication Systems", "Telephone, intercom and talk-back systems for ships and platforms.", "monitor", PDF.communication],
      ["public-address-system", "Public Address System", "PA/GA amplifiers, loudspeakers and general alarm integration.", "monitor", PDF.publicAddress],
      ["automation-plc", "Automation / PLC", "PLC based control systems, HMIs and remote I/O.", "monitor"],
      ["instrumentation", "Instrumentation", "Sensors, transmitters and gauges for machinery monitoring.", "monitor"],
      ["alarm-monitoring", "Alarm & Monitoring Systems", "Engine room alarm, monitoring and extension alarm systems.", "monitor"],
      ["ups-batteries", "UPS / Batteries", "Marine UPS units and battery banks with chargers.", "battery"],
    ]),
  },
  {
    slug: "deck-machinery",
    title: "Deck Machinery",
    subtitle: "Armamento / Cubierta (equipos pesados)",
    description:
      "Heavy deck equipment for mooring, anchoring and cargo handling: winches, cranes, capstans, anchors and chains.",
    image: "/FerryHero.png",
    products: lines("DM", "Vicom Deck", [
      ["winches", "Winches", "Mooring, towing and anchor winches, hydraulic or electric.", "gear", PDF.deckMachinery],
      ["cranes-davits", "Cranes & Davits", "Deck cranes, provision cranes and rescue boat davits.", "crane", PDF.deckMachinery],
      ["capstans", "Capstans", "Vertical warping capstans for mooring operations.", "gear", PDF.deckMachinery],
      ["anchors-chains", "Anchors & Chains", "HHP anchors and class-approved stud link chain.", "anchor", PDF.anchorsChains],
      ["bollards-cleats", "Bollards & Cleats", "Cast steel bollards, cleats and fairleads.", "anchor", PDF.deckMachinery],
      ["mooring-anchoring-systems", "Mooring & Anchoring Systems", "Complete mooring arrangements, chain stoppers and rollers.", "anchor", PDF.deckMachinery],
    ]),
  },
  {
    slug: "structure-naval-steel",
    title: "Structure & Naval Steel",
    subtitle: "Estructura / Acero naval",
    description:
      "Certified shipbuilding steel, structural profiles, machined parts, welding consumables and surface treatment.",
    image: "/Homeimagen/placasdecor.png",
    products: lines("ST", "Vicom Steel", [
      ["shipbuilding-plates", "Shipbuilding Plates", "Class-certified Grade A/AH36 plates in standard sizes.", "plate"],
      ["structural-profiles", "Structural Profiles", "Bulb flats, angles and channels for hull structure.", "plate"],
      ["stiffeners-frames", "Stiffeners & Frames", "Prefabricated frames, brackets and reinforcement pieces.", "plate"],
      ["cut-machined-parts", "Cut & Machined Parts", "CNC cut plates and machined components to drawing.", "gear"],
      ["cbm-80-ceramic-weld-backing", "CBM-80 Ceramic Weld Backing", "Ceramic backing tapes for one-side welding, CBM-80 series.", "weld", PDF.cbm80],
      ["dtp-ceramic-weld-backing", "DTP Series Ceramic Tabs", "Ceramic run-on / run-off tab pieces for start and end of weld seams.", "weld", PDF.dtp],
      ["cbm-g22-saw-weld-backing", "CBM-G22 SAW Weld Backing", "Ceramic backing for submerged arc welding up to 25 t plate, single pass.", "weld", PDF.cbmG22],
      ["welding-consumables", "Welding & Consumables", "Electrodes, wire, gases and welding accessories.", "weld"],
      ["surface-treatment", "Surface Treatment", "Blasting, marine coatings and cathodic protection.", "shield"],
    ]),
  },
  {
    slug: "valves-fluid-systems",
    title: "Valves & Fluid Systems",
    subtitle: "Válvulas y sistemas de fluidos",
    description:
      "Valves, piping, flanges and process fittings for marine and Oil & Gas fluid systems.",
    image: "/Homeimagen/cablesdecor.png",
    products: lines("VF", "Vicom Flow", [
      ["valves", "Valves", "Ball, gate, butterfly and check valves in marine grades.", "valve"],
      ["quick-closing-valves", "Quick Closing Valves", "Remote operated quick closing valves for fuel and lube oil tanks.", "valve", PDF.quickClosingValves],
      ["flanges-fittings", "Flanges & Fittings", "Forged flanges, elbows, tees and reducers, ANSI/DIN/JIS.", "pipe"],
      ["piping", "Piping", "Carbon, stainless and CuNi pipe for ship systems.", "pipe"],
      ["gaskets-seals", "Gaskets & Seals", "Spiral wound, PTFE and rubber gaskets and mechanical seals.", "gear"],
      ["manifolds", "Manifolds", "Fabricated valve manifolds and distribution blocks.", "valve"],
      ["process-instrumentation", "Process Instrumentation", "Pressure, flow and level instruments for fluid lines.", "monitor"],
    ]),
  },
  {
    slug: "ropes-mooring-rigging",
    title: "Ropes, Mooring & Rigging",
    subtitle: "Cabos / Amarre / Maniobra",
    description:
      "Synthetic ropes, slings, wire rope and lifting gear for mooring and deck handling.",
    image: "/Homeimagen/cablesdecor.png",
    products: lines("RM", "Vicom Rigging", [
      ["ropes", "Ropes", "PP, polyester and mixed mooring ropes, 8 and 12 strand.", "rope", PDF.ropes],
      ["slings", "Slings", "Webbing and round slings, certified for lifting.", "rope"],
      ["wire-rope-strops", "Wire Rope & Strops", "Galvanized wire rope, strops and terminations.", "rope"],
      ["nets-mooring-accessories", "Nets & Mooring Accessories", "Cargo nets, fenders and mooring accessories.", "anchor"],
      ["lifting-equipment", "Lifting Equipment", "Shackles, hooks, chain blocks and lifting points.", "crane"],
    ]),
  },
  {
    slug: "safety-lifesaving",
    title: "Safety & Lifesaving",
    subtitle: "Seguridad / Salvamento",
    description:
      "SOLAS lifesaving appliances, fire-fighting systems, detection and radio safety equipment.",
    image: "/FerryHero.png",
    products: lines("SL", "Vicom Safety", [
      ["liferafts", "Liferafts", "Throw-over and davit-launched liferafts with servicing.", "lifebuoy"],
      ["lifejackets", "Lifejackets", "SOLAS lifejackets, immersion suits and lifebuoys.", "lifebuoy"],
      ["fire-extinguishers", "Fire Extinguishers", "Portable and wheeled CO2, foam and powder extinguishers.", "extinguisher"],
      ["fire-fighting-systems", "Fire-Fighting Systems", "Fixed CO2, water mist and foam systems, hydrants and hoses.", "flame"],
      ["epirb-radio-safety", "EPIRB / Radio Safety", "EPIRBs, SARTs and GMDSS portable radios.", "monitor", PDF.jrc],
      ["gas-fire-detectors", "Gas & Fire Detectors", "Fixed and portable gas detection and fire detection systems.", "flame"],
    ]),
  },
  {
    slug: "oil-gas",
    title: "Oil & Gas",
    subtitle: "Oil & Gas específico",
    description:
      "Equipment for classified areas and offshore operations: ATEX equipment, process skids, separation and loading systems.",
    image: "/FerryHero2.png",
    products: lines("OG", "Vicom Energy", [
      ["atex-equipment", "ATEX / Classified Area Equipment", "Ex-rated lighting, junction boxes, motors and instruments.", "atex"],
      ["process-skids", "Process Skids", "Packaged pumping, metering and chemical injection skids.", "gear"],
      ["separators-filters", "Separators & Filters", "Oil/water separators, strainers and filtration units.", "drop"],
      ["advanced-process-instrumentation", "Advanced Process Instrumentation", "Multiphase meters, analyzers and control valves.", "monitor"],
      ["offshore-systems", "Offshore Systems", "Hose reels, loading arms and transfer systems.", "pipe"],
    ]),
  },
];

export function getCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}
