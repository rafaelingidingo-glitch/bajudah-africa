import minerals from "@/data/minerals.json";

export type MineralGalleryItem = {
  image: string;
  alt: string;
  label: string;
};

export type MineralSeed = {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  gallery: MineralGalleryItem[];
  specs: { label: string; value: string }[];
  published: boolean;
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
};

export const COMPANY = {
  name: "BAJUDAH AFRICA",
  tagline: "East African Minerals. Global Markets.",
  description:
    "BAJUDAH AFRICA sources minerals from independent miners and traders across East Africa and connects supply with international buyers.",
  phone: "+254 780 738 477",
  phoneRaw: "254780738477",
  email: "info@bajudahafrica.com",
  address: {
    line1: "Lenana Road",
    line2: "Hurlingham Estate",
    city: "Nairobi",
    country: "Kenya",
    full: "Lenana Road, Hurlingham Estate, Nairobi, Kenya",
  },
  tanzania: {
    phone: "+255 774 172 469",
    phoneRaw: "255774172469",
    address: {
      line1: "Plot No. 164",
      line2: "Mbez Beach, Masana",
      city: "Dar es Salaam",
      country: "Tanzania",
      full: "Plot No. 164, Mbez Beach, Masana, Dar es Salaam, Tanzania",
    },
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/minerals", label: "Minerals" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const MINERALS_SEED: MineralSeed[] = minerals as MineralSeed[];

export const QUOTE_MINERAL_OPTIONS = [
  { value: "gold", label: "Gold" },
  { value: "copper-cathode", label: "Copper Cathode" },
  { value: "copper-concentrate", label: "Copper Concentrate" },
  { value: "copper-wire-scrap", label: "Copper Wire Scrap" },
  { value: "tanzanite", label: "Tanzanite" },
  { value: "diamond", label: "Diamond" },
  { value: "ruby", label: "Ruby" },
  { value: "multiple", label: "Multiple minerals / general enquiry" },
] as const;

export const QUANTITY_UNITS = [
  { value: "kg", label: "Kilograms (kg)" },
  { value: "tonnes", label: "Tonnes" },
  { value: "carats", label: "Carats" },
  { value: "grams", label: "Grams" },
  { value: "other", label: "Other" },
] as const;

export const HOW_WE_WORK = [
  {
    index: "01",
    title: "Source",
    description:
      "We work with independent miners and traders across East Africa.",
  },
  {
    index: "02",
    title: "Connect",
    description:
      "We present available mineral information to interested buyers.",
  },
  {
    index: "03",
    title: "Enquire",
    description:
      "Buyers submit their mineral and quantity requirements.",
  },
  {
    index: "04",
    title: "Coordinate",
    description:
      "The company follows up to discuss the enquiry and next steps.",
  },
];

export const WHY_POINTS = [
  {
    index: "01",
    title: "Regional sourcing",
    description:
      "We source minerals from independent miners and traders across East Africa.",
  },
  {
    index: "02",
    title: "Buyer-led enquiries",
    description:
      "Buyers tell us which mineral and quantity they need, and we follow up on the enquiry.",
  },
  {
    index: "03",
    title: "Quote-based process",
    description:
      "Pricing and current availability are discussed privately for each buyer.",
  },
  {
    index: "04",
    title: "Nairobi base",
    description:
      "Our office is on Lenana Road, Hurlingham Estate, Nairobi, Kenya, connecting regional supply with international buyers.",
  },
];

export const ABOUT_PRINCIPLES = [
  {
    index: "01",
    title: "Clarity",
    description:
      "We share clear mineral information and confirm details with each buyer directly.",
  },
  {
    index: "02",
    title: "Direct communication",
    description:
      "Enquiries go to our team, and we follow up to discuss requirements and next steps.",
  },
  {
    index: "03",
    title: "Private quotation",
    description:
      "Commercial details are handled privately through the quotation process, never on a public price list.",
  },
];

export function quoteHref(slug?: string) {
  if (slug) {
    return `/contact?type=quote&mineral=${encodeURIComponent(slug)}#quote`;
  }
  return `/contact?type=quote#quote`;
}

export function mineralNameFromSlug(slug: string) {
  const match = MINERALS_SEED.find((m) => m.slug === slug);
  return match?.name ?? null;
}
