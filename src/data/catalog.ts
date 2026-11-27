export interface ProductFinish {
  id: string;
  name: string;
  swatch: string;
  accentNote: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Audio" | "Lighting" | "Vinyl";
  tagline: string;
  price: number;
  badge: string;
  image: string;
  imageAlt: string;
  description: string;
  dimensions: string;
  leadTime: string;
  finishes: ProductFinish[];
  specs: ProductSpec[];
}

export interface SpaceSlide {
  id: string;
  roomName: string;
  city: string;
  architect: string;
  caption: string;
  featuredProductId: string;
  featuredProductLabel: string;
  image: string;
  imageAlt: string;
}

export const HERO_PRODUCT_ID = "monolith-01";

export const PRODUCTS: Product[] = [
  {
    id: "monolith-01",
    name: "Sōlène Monolith 01",
    category: "Audio",
    tagline: "Sculptural acoustic loudspeaker in brushed bronze & travertine",
    price: 1280,
    badge: "Flagship Edition",
    image: "/images/hero-speaker.jpg",
    imageAlt:
      "Sōlène Monolith 01 wireless speaker in brushed bronze and pale travertine limestone on an oak credenza",
    description:
      "Machined from solid Italian travertine and anodized bronze, Monolith 01 delivers room-filling 360-degree dispersion with zero visible fasteners and effortless AirPlay 2 & Lossless Wi-Fi streaming.",
    dimensions: "340 × 180 × 210 mm · 6.4 kg",
    leadTime: "Ships within 48 hours",
    finishes: [
      {
        id: "bronze-travertine",
        name: "Brushed Bronze & Travertine",
        swatch: "#9E7354",
        accentNote: "Warm satin metal over honed limestone",
      },
      {
        id: "brass-chalk",
        name: "Smoked Brass & Chalk",
        swatch: "#C6B18E",
        accentNote: "Patinated brass with pale dolomite",
      },
      {
        id: "obsidian-basalt",
        name: "Obsidian & Basalt",
        swatch: "#262422",
        accentNote: "Bead-blasted aluminum on dark basalt",
      },
    ],
    specs: [
      { label: "Amplification", value: "240W Bi-Amp Class-D" },
      { label: "Frequency", value: "34 Hz – 24 kHz" },
      { label: "Connectivity", value: "Wi-Fi 6, Optical, Line-In" },
    ],
  },
  {
    id: "lumina-orb-02",
    name: "Lumina Orb 02",
    category: "Lighting",
    tagline: "Cordless ambient lamp with spun terracotta base & opal dome",
    price: 440,
    badge: "Best Seller",
    image: "/images/product-lamp.jpg",
    imageAlt:
      "Lumina Orb 02 cordless lamp with matte terracotta base and warm glowing frosted opal glass dome on limestone",
    description:
      "A weighted spun-aluminum base grounds a hand-blown frosted opal diffuser. Touch-dim across four warm architectural Kelvin presets with up to 48 hours of untethered battery life.",
    dimensions: "220 × 220 × 265 mm · 2.1 kg",
    leadTime: "In stock · Ready to dispatch",
    finishes: [
      {
        id: "terracotta-opal",
        name: "Terracotta & Opal Glass",
        swatch: "#B85D3B",
        accentNote: "Matte mineral clay finish",
      },
      {
        id: "chalk-opal",
        name: "Warm Chalk & Opal",
        swatch: "#DFD7CA",
        accentNote: "Raw porcelain powder coat",
      },
      {
        id: "espresso-smoke",
        name: "Espresso & Smoked Glass",
        swatch: "#4A3A31",
        accentNote: "Deep roasted bronze anodizing",
      },
    ],
    specs: [
      { label: "Color Temp", value: "1800K – 2700K Dim-to-Warm" },
      { label: "Runtime", value: "48 Hours USB-C Fast Charge" },
      { label: "CRI Rating", value: "97+ Studio Accuracy" },
    ],
  },
  {
    id: "atelier-arc-h1",
    name: "Atelier Arc H1",
    category: "Audio",
    tagline: "Planar magnetic wireless headphones in champagne & bouclé",
    price: 680,
    badge: "New Release",
    image: "/images/product-headphones.jpg",
    imageAlt:
      "Atelier Arc H1 wireless headphones in champagne aluminum, sand bouclé headband, and espresso leather on a stone stand",
    description:
      "Engineered around ultra-low-distortion 50mm planar drivers, acoustic wool-bouclé ergonomics, and adaptive transparency for uninterrupted studio listening at home or in transit.",
    dimensions: "198 × 172 × 86 mm · 310 g",
    leadTime: "Ships within 48 hours",
    finishes: [
      {
        id: "champagne-espresso",
        name: "Champagne & Espresso",
        swatch: "#C4AF94",
        accentNote: "Full-grain vegetable-tanned leather",
      },
      {
        id: "pewter-charcoal",
        name: "Pewter & Charcoal",
        swatch: "#5A5854",
        accentNote: "Anodized slate with charcoal wool",
      },
    ],
    specs: [
      { label: "Transducer", value: "50mm Planar Magnetic" },
      { label: "Battery", value: "42 Hours Active ANC" },
      { label: "Codecs", value: "Lossless USB-C & aptX Adaptive" },
    ],
  },
  {
    id: "plinth-t04",
    name: "Plinth T-04",
    category: "Vinyl",
    tagline: "Precision belt-drive turntable in smoked walnut & brass",
    price: 1650,
    badge: "Atelier Numbered",
    image: "/images/product-turntable.jpg",
    imageAlt:
      "Plinth T-04 vinyl turntable with solid smoked walnut plinth, matte charcoal platter, and brushed brass tonearm",
    description:
      "Kiln-dried solid walnut absorbs micro-resonances beneath a 4.2 kg damped aluminum platter and hand-calibrated brass gimbal tonearm, pre-fitted with a moving-coil cartridge.",
    dimensions: "445 × 355 × 128 mm · 11.8 kg",
    leadTime: "Calibrated to order · 5 days",
    finishes: [
      {
        id: "walnut-brass",
        name: "Smoked Walnut & Brass",
        swatch: "#594132",
        accentNote: "Oiled American black walnut",
      },
      {
        id: "oak-aluminum",
        name: "Bleached Oak & Silver",
        swatch: "#CBB89D",
        accentNote: "Quarter-sawn white oak",
      },
    ],
    specs: [
      { label: "Drive System", value: "Optical Speed-Locked Belt" },
      { label: "Phono Stage", value: "Built-in Discrete Class-A" },
      { label: "Cartridge", value: "Ortofon MC Quintet Red" },
    ],
  },
];

export const SPACE_SLIDES: SpaceSlide[] = [
  {
    id: "space-copenhagen",
    roomName: "Frederiksberg Listening Salon",
    city: "Copenhagen",
    architect: "Studio Lindqvist",
    caption:
      "Morning light across limewashed plaster pairs Monolith 01 with smoked oak cabinetry for unhurried weekend vinyl sessions.",
    featuredProductId: "monolith-01",
    featuredProductLabel: "Shop Monolith 01",
    image: "/images/hero-speaker.jpg",
    imageAlt: "Monolith 01 installed on an oak credenza in a sunlit Copenhagen salon",
  },
  {
    id: "space-kyoto",
    roomName: "Nakagyo Evening Reading Room",
    city: "Kyoto",
    architect: "Takahashi Architects",
    caption:
      "Lumina Orb 02 casts a warm 1800K candlelight wash over raw limestone shelves without cluttering the room with power cords.",
    featuredProductId: "lumina-orb-02",
    featuredProductLabel: "Shop Lumina Orb 02",
    image: "/images/product-lamp.jpg",
    imageAlt: "Lumina Orb 02 glowing softly on a limestone block in a minimalist reading room",
  },
  {
    id: "space-zurich",
    roomName: "Seefeld Private Study",
    city: "Zurich",
    architect: "Keller & Vetter",
    caption:
      "Breathable sand bouclé and zero-clamp champagne yokes make Atelier Arc H1 a daily desk companion for deep studio focus.",
    featuredProductId: "atelier-arc-h1",
    featuredProductLabel: "Shop Atelier Arc H1",
    image: "/images/product-headphones.jpg",
    imageAlt: "Atelier Arc H1 headphones resting on a stone stand in a calm private study",
  },
  {
    id: "space-brooklyn",
    roomName: "Cobble Hill Loft Archive",
    city: "New York",
    architect: "Mercer Spatial",
    caption:
      "Plinth T-04 anchors the living room with a balanced analog stage engineered to isolate floor vibration in historic timber lofts.",
    featuredProductId: "plinth-t04",
    featuredProductLabel: "Shop Plinth T-04",
    image: "/images/product-turntable.jpg",
    imageAlt: "Plinth T-04 walnut turntable placed on stone beside a curated record shelf",
  },
];

export const CRAFT_PILLARS = [
  {
    index: "01",
    title: "Honed Natural Stone",
    body: "Every Monolith acoustic enclosure is CNC-milled from dense Italian travertine and sealed with breathable mineral wax to eliminate cabinet coloration.",
  },
  {
    index: "02",
    title: "Modular Repairability",
    body: "Amplifier boards, battery cells, and ear cushions unfasten with standard hex hardware—built to be serviced for decades, not discarded.",
  },
  {
    index: "03",
    title: "Zero-Plastic Packaging",
    body: "Objects arrive cradled in molded mycelium foam and unbleached linen dust bags with complimentary white-glove courier placement.",
  },
];

export const COLLECTOR_REVIEWS = [
  {
    quote:
      "The Monolith 01 disappears into our travertine hearth visually, yet fills a high-ceilinged room with effortless, uncolored warmth.",
    author: "Henrik M.",
    location: "Copenhagen · Monolith 01",
  },
  {
    quote:
      "Finally a cordless lamp that feels like a piece of gallery sculpture by day and casts genuine 1800K candlelight after dusk.",
    author: "Nadia K.",
    location: "London · Lumina Orb 02",
  },
  {
    quote:
      "The walnut plinth and brass tonearm calibration out of the box rivaled components twice its footprint. Pure tactile joy.",
    author: "David T.",
    location: "Brooklyn · Plinth T-04",
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
