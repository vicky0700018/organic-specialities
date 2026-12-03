export type Category = { id: string; name: string; description: string; image: string };
export type Product = {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  image: string;
  available: boolean;
  featured: boolean;
  price: string;
};
export type Partner = { id: string; name: string; role: string; bio: string; photo: string };
export type EnquiryStatus = "Pending" | "Contacted" | "Completed";
export type Enquiry = {
  id: string;
  date: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  type: string;
  product: string;
  message: string;
  status: EnquiryStatus;
};
export type GalleryItem = { id: string; title: string; caption: string; image: string };
export type Activity = { id: string; date: string; text: string };
export type Settings = {
  companyName: string;
  logoUrl: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  footerText: string;
  heroHeading: string;
  heroSub: string;
  heroDesc: string;
  heroImage: string;
  introText: string;
  aboutText: string;
  vision: string;
  mission: string;
  philosophy: string;
  wholesaleIntro: string;
  qualityIntro: string;
  partnersIntro: string;
  adminName: string;
  adminEmail: string;
  adminPassword: string;
};
export type SiteData = {
  settings: Settings;
  categories: Category[];
  products: Product[];
  partners: Partner[];
  enquiries: Enquiry[];
  gallery: GalleryItem[];
  activity: Activity[];
};

export const FALLBACK_IMG = "/assets/fallback.svg";

export const COMPANY = {
  llpin: "ADB-2048",
  type: "Wholesale Trading of All Organic Products",
  incorporated: "13 August 2026",
  status: "Active",
  roc: "RoC-Mumbai II",
  capital: "₹10,000",
  activity: "Wholesale trade excluding motor vehicles and motorcycles (NIC Division 46)",
};

const cat = (id: string, name: string, description: string): Category => ({
  id,
  name,
  description,
  image: `/assets/${id}.jpg`,
});

export const defaultCategories: Category[] = [
  cat("grains", "Organic Grains & Cereals", "Rice, wheat, millets, oats and other staple cereals for bulk supply."),
  cat("pulses", "Organic Pulses & Legumes", "Lentils, beans, chickpeas and a wide variety of everyday dals."),
  cat("spices", "Organic Spices & Herbs", "Whole and ground spices and dried herbs with rich natural aroma."),
  cat("vegetables", "Organic Fruits & Vegetables", "Seasonal fresh produce sourced for retail and food businesses."),
  cat("dryfruits", "Organic Dry Fruits & Nuts", "Almonds, cashews, walnuts, raisins, dates and more."),
  cat("ingredients", "Organic Food Ingredients", "Jaggery, flours, oils, sweeteners and kitchen essentials."),
  cat("natural", "Natural & Organic Products", "Honey, ghee, herbal teas and natural lifestyle products."),
  cat("other", "Other Organic Products", "Seeds, superfoods and speciality organic pantry items."),
];

const p = (id: string, name: string, categoryId: string, description: string, featured = false): Product => ({
  id,
  name: `${name} (Demo)`,
  categoryId,
  description,
  image: `/assets/${categoryId}.jpg`,
  available: true,
  featured,
  price: "",
});

export const defaultProducts: Product[] = [
  p("p1", "Organic Brown Rice", "grains", "Whole grain brown rice available for bulk wholesale orders.", true),
  p("p2", "Organic Foxtail Millet", "grains", "Traditional millet suited for health food retailers."),
  p("p3", "Organic Toor Dal", "pulses", "Everyday pigeon pea lentils for retail and distribution.", true),
  p("p4", "Organic Kabuli Chana", "pulses", "Large white chickpeas for bulk buyers and food businesses."),
  p("p5", "Organic Turmeric Powder", "spices", "Finely ground turmeric with natural colour and aroma.", true),
  p("p6", "Organic Cumin Seeds", "spices", "Whole cumin seeds for wholesale spice requirements."),
  p("p7", "Seasonal Organic Vegetables", "vegetables", "Seasonal fresh vegetable assortment on enquiry."),
  p("p8", "Organic Almonds", "dryfruits", "Premium whole almonds for bulk and gifting segments.", true),
  p("p9", "Organic Cashews", "dryfruits", "Whole cashew kernels in multiple grades on enquiry."),
  p("p10", "Organic Jaggery", "ingredients", "Natural unrefined jaggery blocks and powder."),
  p("p11", "Organic Raw Honey", "natural", "Natural honey for retail and wholesale packaging.", true),
  p("p12", "Organic Chia Seeds", "other", "Superfood seeds for health and specialty stores."),
];

export const defaultPartners: Partner[] = [
  { id: "dp1", name: "Vijay Chandrashekhar Pathak", role: "Designated Partner", bio: "Designated Partner of Organic Specialities LLP.", photo: "" },
  { id: "dp2", name: "Kapil Pal", role: "Designated Partner", bio: "Designated Partner of Organic Specialities LLP.", photo: "" },
  { id: "dp3", name: "Utkarsh Saxena", role: "Designated Partner", bio: "Designated Partner of Organic Specialities LLP.", photo: "" },
];

export const defaultGallery: GalleryItem[] = [
  { id: "g1", title: "Organic Produce", caption: "A selection of organic products", image: "/assets/hero.jpg" },
  { id: "g2", title: "Warehouse", caption: "Organised storage for bulk goods", image: "/assets/warehouse.jpg" },
  { id: "g3", title: "Packaging", caption: "Eco-conscious packaging", image: "/assets/packaging.jpg" },
  { id: "g4", title: "Sourcing", caption: "Close to the source", image: "/assets/sourcing.jpg" },
  { id: "g5", title: "Spices", caption: "Aromatic organic spices", image: "/assets/spices.jpg" },
  { id: "g6", title: "Dry Fruits", caption: "Nuts and dry fruits", image: "/assets/dryfruits.jpg" },
];

export const defaultSettings: Settings = {
  companyName: "Organic Specialities LLP",
  logoUrl: "",
  address:
    "Shop No. 03, Plot No. 184, Sector 13, Kharghar Haware Tiara, Kharghar, Panvel, Raigarh, Maharashtra",
  phone: "",
  email: "",
  whatsapp: "",
  instagram: "",
  footerText:
    "A wholesale trading business connecting businesses with a diverse range of organic products.",
  heroHeading: "Nature's Goodness. Delivered with Excellence.",
  heroSub: "Your Trusted Partner in Organic Product Wholesale and Distribution.",
  heroDesc:
    "Organic Specialities LLP is focused on connecting businesses with a diverse range of organic products through professional wholesale trading and distribution solutions.",
  heroImage: "/assets/hero.jpg",
  introText:
    "Organic Specialities LLP is a wholesale trading business dedicated to organic products. We work with suppliers, distributors, retailers and bulk buyers to make a wide range of organic grains, pulses, spices, produce, dry fruits and natural ingredients accessible to businesses. Our focus is on clear communication, dependable coordination and long-term business relationships.",
  aboutText:
    "Organic Specialities LLP is a Limited Liability Partnership registered with RoC-Mumbai II and based in Kharghar, Navi Mumbai. We are engaged in the wholesale trading of all types of organic products, serving businesses that want access to a diverse organic range through a single, professional trading partner.",
  vision:
    "To become a trusted name in organic product wholesale, helping more businesses bring organic choices to their customers.",
  mission:
    "To connect suppliers and buyers through transparent, responsive and well-coordinated wholesale trading of organic products.",
  philosophy:
    "We believe good business is built on honesty, consistency and respect for every partner in the supply chain, from the source to the shelf.",
  wholesaleIntro:
    "We support retailers, distributors, food businesses and bulk buyers with wholesale supply of organic products, coordinated from enquiry to dispatch.",
  qualityIntro:
    "Our approach to sourcing is quality-conscious: we focus on careful supplier selection, product checks and proper handling throughout the trading process.",
  partnersIntro:
    "We are building a network of suppliers, distributors, retailers and bulk buyers who share our interest in organic products.",
  adminName: "Site Administrator",
  adminEmail: "admin@organicspecialities.com",
  adminPassword: "Organi@#2006",
};

export const defaultData: SiteData = {
  settings: defaultSettings,
  categories: defaultCategories,
  products: defaultProducts,
  partners: defaultPartners,
  enquiries: [],
  gallery: defaultGallery,
  activity: [],
};

export function waLink(num: string) {
  const d = num.replace(/\D/g, "");
  return d ? `https://wa.me/${d}` : "";
}
