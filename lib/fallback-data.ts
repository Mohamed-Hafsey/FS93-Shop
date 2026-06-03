import type { Product, RepairService, Testimonial, WebsiteSetting } from "@prisma/client";

const now = new Date(0);

export const fallbackSettings: WebsiteSetting = {
  id: "fallback-settings",
  shopPhone: "+94 77 000 0000",
  whatsappNumber: "94770000000",
  email: "hello@fs93.lk",
  address: "FS93 iPhone Shop, your local area",
  openingHours: "Mon-Sat 9:30 AM - 7:30 PM",
  facebook: "https://facebook.com/fs93",
  instagram: "https://instagram.com/fs93",
  tiktok: "https://tiktok.com/@fs93",
  heroTitle: "Premium iPhones, Trusted Repairs & Smart Deals",
  heroSubtitle: "FS93 sells brand-new iPhones, quality checked second-hand iPhones, accessories, and trusted iPhone repair services with friendly local support.",
  createdAt: now,
  updatedAt: now
};

export const fallbackProducts: Product[] = [
  {
    id: "fallback-iphone-15-pro-max",
    name: "iPhone 15 Pro Max 256GB Natural Titanium",
    slug: "iphone-15-pro-max-256gb-natural-titanium",
    category: "Brand New iPhone",
    model: "iPhone 15 Pro Max",
    storage: "256GB",
    color: "Natural Titanium",
    condition: "Brand New",
    conditionGrade: null,
    batteryHealth: null,
    price: 439000,
    discountPrice: 429000,
    warranty: "Apple warranty available",
    description: "Premium sealed iPhone with flagship camera, titanium finish, and A17 Pro performance.",
    specifications: JSON.stringify({ chip: "A17 Pro", display: "6.7-inch Super Retina XDR", camera: "48MP Main", sim: "Unlocked" }),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80"
    ]),
    availability: "Available",
    isFeatured: true,
    isSecondHand: false,
    repairedParts: null,
    boxAvailable: null,
    chargerAvailable: null,
    networkUnlocked: null,
    inspectionNotes: null,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "fallback-iphone-14-pro",
    name: "iPhone 14 Pro 128GB Deep Purple",
    slug: "iphone-14-pro-128gb-deep-purple",
    category: "Second-Hand iPhone",
    model: "iPhone 14 Pro",
    storage: "128GB",
    color: "Deep Purple",
    condition: "Pre-owned",
    conditionGrade: "A",
    batteryHealth: 91,
    price: 269000,
    discountPrice: 259000,
    warranty: "3 months shop warranty",
    description: "Quality checked used iPhone 14 Pro with smooth display, clean body, and strong battery health.",
    specifications: JSON.stringify({ chip: "A16 Bionic", display: "6.1-inch ProMotion", camera: "48MP Pro camera", sim: "Unlocked" }),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
    ]),
    availability: "Available",
    isFeatured: true,
    isSecondHand: true,
    repairedParts: "None reported",
    boxAvailable: true,
    chargerAvailable: false,
    networkUnlocked: true,
    inspectionNotes: "Face ID, cameras, display, charging, speakers, and battery tested.",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "fallback-iphone-13",
    name: "iPhone 13 128GB Midnight",
    slug: "iphone-13-128gb-midnight",
    category: "Second-Hand iPhone",
    model: "iPhone 13",
    storage: "128GB",
    color: "Midnight",
    condition: "Pre-owned",
    conditionGrade: "A-",
    batteryHealth: 88,
    price: 169000,
    discountPrice: null,
    warranty: "1 month shop warranty",
    description: "Reliable used iPhone 13 with clean display, strong performance, and full inspection passed.",
    specifications: JSON.stringify({ chip: "A15 Bionic", display: "6.1-inch OLED", camera: "Dual 12MP", sim: "Unlocked" }),
    images: JSON.stringify(["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"]),
    availability: "Available",
    isFeatured: true,
    isSecondHand: true,
    repairedParts: "Battery service history checked",
    boxAvailable: false,
    chargerAvailable: true,
    networkUnlocked: true,
    inspectionNotes: "Battery, display, cameras, charging, and network checked.",
    createdAt: now,
    updatedAt: now
  }
];

export const fallbackRepairServices: RepairService[] = [
  {
    id: "fallback-battery",
    name: "Battery replacement",
    slug: "battery-replacement",
    description: "Restore battery life and performance with tested replacement parts.",
    startingPrice: 14500,
    estimatedTime: "45-90 min",
    icon: "Battery",
    active: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "fallback-screen",
    name: "Screen replacement",
    slug: "screen-replacement",
    description: "Fix cracked, damaged, or touch-faulty iPhone displays.",
    startingPrice: 24500,
    estimatedTime: "1-2 hours",
    icon: "Scan",
    active: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "fallback-diagnosis",
    name: "Full diagnosis",
    slug: "full-diagnosis",
    description: "Complete inspection before repair, resale, or upgrade decisions.",
    startingPrice: 3000,
    estimatedTime: "30-45 min",
    icon: "SearchCheck",
    active: true,
    createdAt: now,
    updatedAt: now
  }
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: "fallback-testimonial-1",
    name: "Ashen P.",
    quote: "Bought a second-hand iPhone and the checking process was clear. Battery health matched exactly.",
    rating: 5,
    createdAt: now
  },
  {
    id: "fallback-testimonial-2",
    name: "Nethmi R.",
    quote: "Fast battery replacement, fair price, and they explained everything before starting.",
    rating: 5,
    createdAt: now
  },
  {
    id: "fallback-testimonial-3",
    name: "Dilshan K.",
    quote: "Clean shop experience, quick WhatsApp replies, and good local pricing.",
    rating: 5,
    createdAt: now
  }
];
