export type FishCategory = "all" | "sea-fish" | "shellfish" | "steaks" | "specials";

export type CutOption = {
  id: "whole" | "cleaned" | "curry" | "fillet";
  label: string;
  /** Multiplier applied to base price per kg */
  priceMultiplier: number;
  /** Net edible yield ratio relative to gross weight */
  yieldRatio: number;
  prepNote: string;
};

export interface FishItem {
  id: string;
  name: string;
  localName: string;
  category: Exclude<FishCategory, "all">;
  badge?: string;
  origin: string;
  caughtAt: string;
  basePricePer500g: number;
  stockLeftKg: number;
  description: string;
  flavorNotes: string[];
  accentColor: string;
  image: string;
  availableCuts: CutOption["id"][];
}

export const SHOP_CONFIG = {
  brandName: "Harbor & Tide",
  tagline: "Day-boat coastal seafood, cut to order.",
  portLocation: "Kochi Harbor",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  whatsappNumber: "919876543210",
  email: "orders@harborandtide.in",
  deliveryWindow: "7:00 AM – 10:00 AM & 4:00 PM – 7:00 PM",
} as const;

export const CUT_OPTIONS: Record<CutOption["id"], CutOption> = {
  whole: {
    id: "whole",
    label: "Whole Uncut",
    priceMultiplier: 1.0,
    yieldRatio: 1.0,
    prepNote: "Scaled & rinsed, head and tail intact",
  },
  cleaned: {
    id: "cleaned",
    label: "Cleaned & Gutted",
    priceMultiplier: 1.08,
    yieldRatio: 0.82,
    prepNote: "Gills & gut removed, ready for whole roast",
  },
  curry: {
    id: "curry",
    label: "Curry Cut",
    priceMultiplier: 1.14,
    yieldRatio: 0.78,
    prepNote: "Even bone-in steaks & medallions",
  },
  fillet: {
    id: "fillet",
    label: "Boneless Fillet",
    priceMultiplier: 1.35,
    yieldRatio: 0.58,
    prepNote: "Skin-on or skinless, pin-boned by hand",
  },
};

export const CATEGORIES: { id: FishCategory; label: string }[] = [
  { id: "all", label: "All Catch" },
  { id: "sea-fish", label: "Sea Fish" },
  { id: "shellfish", label: "Shellfish" },
  { id: "steaks", label: "Steaks & Fillets" },
  { id: "specials", label: "Day-Boat Specials" },
];

export const FISH_CATALOG: FishItem[] = [
  {
    id: "silver-pomfret",
    name: "Wild Silver Pomfret",
    localName: "Avoli · Medium-Large",
    category: "specials",
    badge: "Boat #04 · 5:20 AM",
    origin: "Munambam Deep",
    caughtAt: "5:20 AM",
    basePricePer500g: 680,
    stockLeftKg: 6.5,
    description:
      "Delicate, buttery white flesh with a single central bone. Ideal for pan-searing whole or classic coastal fry.",
    flavorNotes: ["Buttery", "Mild Sweet", "Single Bone"],
    accentColor: "#0EA5E9",
    image: "/fish/silver-pomfret.jpg",
    availableCuts: ["whole", "cleaned", "curry", "fillet"],
  },
  {
    id: "king-seer",
    name: "King Seer (Surmai)",
    localName: "Neymeen · Line Caught",
    category: "steaks",
    badge: "Line Caught · 4:50 AM",
    origin: "Vypeen Shelf",
    caughtAt: "4:50 AM",
    basePricePer500g: 590,
    stockLeftKg: 11.0,
    description:
      "Firm, meaty steaks that hold their shape in coconut curries, tawa sears, or charcoal grills.",
    flavorNotes: ["Firm Texture", "Rich", "Grill Ready"],
    accentColor: "#059669",
    image: "/fish/king-seer.jpg",
    availableCuts: ["cleaned", "curry", "fillet"],
  },
  {
    id: "tiger-prawns",
    name: "Jumbo Tiger Prawns",
    localName: "Kara Chemmeen · 16/20 Count",
    category: "shellfish",
    badge: "Live Ice · 5:45 AM",
    origin: "Chellanam Coast",
    caughtAt: "5:45 AM",
    basePricePer500g: 540,
    stockLeftKg: 8.0,
    description:
      "Crisp snap and natural sweetness. Deveined on crushed ice just before dispatch.",
    flavorNotes: ["Crisp Snap", "Sweet", "Deveined"],
    accentColor: "#D97706",
    image: "/fish/tiger-prawns.jpg",
    availableCuts: ["whole", "cleaned"],
  },
  {
    id: "red-snapper",
    name: "Coral Red Snapper",
    localName: "Chemballi · Reef Line",
    category: "sea-fish",
    badge: "Reef Catch · 5:10 AM",
    origin: "Alappuzha Bank",
    caughtAt: "5:10 AM",
    basePricePer500g: 460,
    stockLeftKg: 9.5,
    description:
      "Clean, flaky fillets with subtle nutty sweetness. Excels in citrus bakes, moilee, or crispy skin pan-roasts.",
    flavorNotes: ["Flaky", "Clean Finish", "Crispy Skin"],
    accentColor: "#E11D48",
    image: "/fish/red-snapper.jpg",
    availableCuts: ["whole", "cleaned", "curry", "fillet"],
  },
  {
    id: "indian-mackerel",
    name: "Silver Indian Mackerel",
    localName: "Ayila · Morning Haul",
    category: "sea-fish",
    badge: "Morning Haul · 6:05 AM",
    origin: "Fort Kochi Pier",
    caughtAt: "6:05 AM",
    basePricePer500g: 220,
    stockLeftKg: 14.5,
    description:
      "High in natural omega-3 oils with bold coastal character. Scored and cleaned for masala fry or tangy curry.",
    flavorNotes: ["Omega-Rich", "Bold", "Daily Staple"],
    accentColor: "#2563EB",
    image: "/fish/indian-mackerel.jpg",
    availableCuts: ["whole", "cleaned", "curry"],
  },
  {
    id: "mud-crab",
    name: "Blue Swimmer & Mud Crab",
    localName: "Nandu · Tied Live",
    category: "shellfish",
    badge: "Limited · 4 Crates",
    origin: "Backwater Mouth",
    caughtAt: "6:15 AM",
    basePricePer500g: 620,
    stockLeftKg: 4.0,
    description:
      "Sweet, succulent claw and body meat. Cleaned, cracked, and packed in chilled kelp-lined crates.",
    flavorNotes: ["Sweet Claw", "Succulent", "Cracked"],
    accentColor: "#0D9488",
    image: "/fish/mud-crab.jpg",
    availableCuts: ["whole", "cleaned"],
  },
];

export const COLD_CHAIN_STEPS = [
  {
    step: "01",
    title: "Day-Boat Landing",
    time: "4:30 AM – 6:15 AM",
    detail:
      "Small-boat fishermen land hook-and-line catch directly at the harbor pier—zero multi-day trawler storage.",
  },
  {
    step: "02",
    title: "0°C Ice-Slurry Shock",
    time: "Within 12 Mins",
    detail:
      "Every fish is submerged in food-grade flake-ice slurry immediately on the dock to lock in firm texture and zero fishy odor.",
  },
  {
    step: "03",
    title: "Hand-Cut to Order",
    time: "On Confirmation",
    detail:
      "We never pre-cut. Your fish is scaled, gutted, or filleted only after you pick your cut and weight.",
  },
  {
    step: "04",
    title: "Insulated Doorstep Drop",
    time: "Morning & Evening",
    detail:
      "Vacuum-sealed in leak-proof pouches inside chilled crates, delivered straight to your kitchen.",
  },
];
