import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const phoneImages = [
  "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
];

function json(value: unknown) {
  return JSON.stringify(value);
}

async function main() {
  await prisma.adminUser.upsert({
    where: { email: "admin@fs93.local" },
    update: {},
    create: {
      email: "admin@fs93.local",
      name: "FS93 Admin",
      passwordHash: await bcrypt.hash("FS93admin123!", 12)
    }
  });

  const products = [
    {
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
      specifications: json({ chip: "A17 Pro", display: "6.7-inch Super Retina XDR", camera: "48MP Main", sim: "Unlocked" }),
      images: json(phoneImages),
      availability: "Available",
      isFeatured: true,
      isSecondHand: false
    },
    {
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
      specifications: json({ chip: "A16 Bionic", display: "6.1-inch ProMotion", camera: "48MP Pro camera", sim: "Unlocked" }),
      images: json(phoneImages),
      availability: "Available",
      isFeatured: true,
      isSecondHand: true,
      repairedParts: "None reported",
      boxAvailable: true,
      chargerAvailable: false,
      networkUnlocked: true,
      inspectionNotes: "Face ID, cameras, display, charging, speakers, and battery tested."
    },
    {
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
      specifications: json({ chip: "A15 Bionic", display: "6.1-inch OLED", camera: "Dual 12MP", sim: "Unlocked" }),
      images: json(phoneImages),
      availability: "Available",
      isFeatured: true,
      isSecondHand: true,
      repairedParts: "Battery service history checked",
      boxAvailable: false,
      chargerAvailable: true,
      networkUnlocked: true,
      inspectionNotes: "Battery, display, cameras, charging, and network checked."
    },
    {
      name: "iPhone 12 Pro Max 256GB Pacific Blue",
      slug: "iphone-12-pro-max-256gb-pacific-blue",
      category: "Second-Hand iPhone",
      model: "iPhone 12 Pro Max",
      storage: "256GB",
      color: "Pacific Blue",
      condition: "Pre-owned",
      conditionGrade: "B+",
      batteryHealth: 86,
      price: 159000,
      discountPrice: 151000,
      warranty: "1 month shop warranty",
      description: "Large-screen Pro Max model with inspected cameras, charging, speakers, and battery.",
      specifications: json({ chip: "A14 Bionic", display: "6.7-inch OLED", camera: "Pro camera system", sim: "Unlocked" }),
      images: json(phoneImages),
      availability: "Available",
      isFeatured: false,
      isSecondHand: true,
      repairedParts: "Display replaced with premium part",
      boxAvailable: false,
      chargerAvailable: false,
      networkUnlocked: true,
      inspectionNotes: "Display quality, True Tone status, cameras, and charging checked."
    },
    {
      name: "iPhone 11 128GB Black",
      slug: "iphone-11-128gb-black",
      category: "Second-Hand iPhone",
      model: "iPhone 11",
      storage: "128GB",
      color: "Black",
      condition: "Pre-owned",
      conditionGrade: "B",
      batteryHealth: 84,
      price: 95000,
      discountPrice: null,
      warranty: "14 days checking warranty",
      description: "Affordable used iPhone 11 for daily use, inspected and ready for resale.",
      specifications: json({ chip: "A13 Bionic", display: "6.1-inch Liquid Retina", camera: "Dual 12MP", sim: "Unlocked" }),
      images: json(phoneImages),
      availability: "Available",
      isFeatured: false,
      isSecondHand: true,
      repairedParts: "None reported",
      boxAvailable: false,
      chargerAvailable: false,
      networkUnlocked: true,
      inspectionNotes: "Core functions tested before sale."
    },
    {
      name: "iPhone Charger Adapter 20W",
      slug: "iphone-charger-adapter-20w",
      category: "Accessory",
      model: "USB-C 20W",
      storage: "N/A",
      color: "White",
      condition: "Brand New",
      conditionGrade: null,
      batteryHealth: null,
      price: 6500,
      discountPrice: null,
      warranty: "7 days checking warranty",
      description: "Fast charging adapter compatible with modern iPhone models.",
      specifications: json({ output: "20W", port: "USB-C", compatibility: "iPhone 8 and newer" }),
      images: json(["https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80"]),
      availability: "Available",
      isFeatured: false,
      isSecondHand: false
    },
    {
      name: "iPhone Tempered Glass",
      slug: "iphone-tempered-glass",
      category: "Accessory",
      model: "Multiple iPhone Models",
      storage: "N/A",
      color: "Clear",
      condition: "Brand New",
      conditionGrade: null,
      batteryHealth: null,
      price: 1800,
      discountPrice: null,
      warranty: "Install checking only",
      description: "Clear tempered glass protector with clean fit and touch response.",
      specifications: json({ hardness: "9H", finish: "Clear", installation: "Available in shop" }),
      images: json(["https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=1200&q=80"]),
      availability: "Available",
      isFeatured: false,
      isSecondHand: false
    },
    {
      name: "iPhone Silicone Case",
      slug: "iphone-silicone-case",
      category: "Accessory",
      model: "Multiple iPhone Models",
      storage: "N/A",
      color: "Assorted",
      condition: "Brand New",
      conditionGrade: null,
      batteryHealth: null,
      price: 3500,
      discountPrice: null,
      warranty: "7 days checking warranty",
      description: "Soft-touch protective silicone case available for popular iPhone models.",
      specifications: json({ material: "Silicone", finish: "Soft touch", fit: "Model specific" }),
      images: json(["https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=1200&q=80"]),
      availability: "Available",
      isFeatured: false,
      isSecondHand: false
    }
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product
    });
  }

  const services = [
    ["Battery replacement", "battery-replacement", "Restore battery life and performance with tested replacement parts.", 14500, "45-90 min", "Battery"],
    ["Screen replacement", "screen-replacement", "Fix cracked, damaged, or touch-faulty iPhone displays.", 24500, "1-2 hours", "Scan"],
    ["Charging port repair", "charging-port-repair", "Resolve charging, cable detection, and port connection issues.", 9500, "1-2 hours", "PlugZap"],
    ["Camera repair", "camera-repair", "Check and repair blurry, black-screen, or shaky camera problems.", 12500, "1-3 hours", "Camera"],
    ["Software issue fix", "software-issue-fix", "Troubleshoot boot loops, update errors, storage issues, and app problems.", 4500, "30-60 min", "Wrench"],
    ["Full diagnosis", "full-diagnosis", "Complete inspection before repair, resale, or upgrade decisions.", 3000, "30-45 min", "SearchCheck"]
  ];

  for (const [name, slug, description, startingPrice, estimatedTime, icon] of services) {
    await prisma.repairService.upsert({
      where: { slug: String(slug) },
      update: { name: String(name), description: String(description), startingPrice: Number(startingPrice), estimatedTime: String(estimatedTime), icon: String(icon), active: true },
      create: { name: String(name), slug: String(slug), description: String(description), startingPrice: Number(startingPrice), estimatedTime: String(estimatedTime), icon: String(icon), active: true }
    });
  }

  await prisma.websiteSetting.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      shopPhone: "+94 77 000 0000",
      whatsappNumber: "94770000000",
      email: "hello@fs93.lk",
      address: "FS93 iPhone Shop, your local area",
      openingHours: "Mon-Sat 9:30 AM - 7:30 PM",
      facebook: "https://facebook.com/fs93",
      instagram: "https://instagram.com/fs93",
      tiktok: "https://tiktok.com/@fs93",
      heroTitle: "Premium iPhones, Trusted Repairs & Smart Deals",
      heroSubtitle: "FS93 sells brand-new iPhones, quality checked second-hand iPhones, accessories, and trusted iPhone repair services with friendly local support."
    }
  });

  const testimonials = [
    ["Ashen P.", "Bought a second-hand iPhone 13 and the checking process was clear. Battery health matched exactly.", 5],
    ["Nethmi R.", "Fast battery replacement, fair price, and they explained everything before starting.", 5],
    ["Dilshan K.", "Clean shop experience, quick WhatsApp replies, and good local pricing.", 5]
  ];

  await prisma.testimonial.deleteMany();
  for (const [name, quote, rating] of testimonials) {
    await prisma.testimonial.create({ data: { name: String(name), quote: String(quote), rating: Number(rating) } });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
