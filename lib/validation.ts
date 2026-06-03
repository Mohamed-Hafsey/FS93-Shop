import { z } from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^[+()\d\s-]{7,20}$/, "Enter a valid phone number");
const requiredText = z.string().trim().min(2, "This field is required");

export const inquirySchema = z.object({
  customerName: requiredText,
  phone,
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  productId: z.string().optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please enter a message"),
  type: z.string().default("Product")
});

export const repairRequestSchema = z.object({
  customerName: requiredText,
  phone,
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  iPhoneModel: requiredText,
  issueType: requiredText,
  description: z.string().trim().min(8, "Describe the issue"),
  preferredDate: z.string().optional().or(z.literal("")),
  imageUrl: z.string().url("Use a valid image URL").optional().or(z.literal(""))
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const productSchema = z.object({
  name: requiredText,
  category: requiredText,
  model: requiredText,
  storage: requiredText,
  color: requiredText,
  condition: requiredText,
  conditionGrade: z.string().optional().or(z.literal("")),
  batteryHealth: z.coerce.number().min(0).max(100).optional().or(z.literal("")),
  price: z.coerce.number().min(0),
  discountPrice: z.coerce.number().min(0).optional().or(z.literal("")),
  warranty: requiredText,
  description: z.string().trim().min(10),
  specifications: z.string().optional().default(""),
  images: z.string().optional().default(""),
  availability: requiredText,
  isFeatured: z.coerce.boolean().default(false),
  isSecondHand: z.coerce.boolean().default(false),
  repairedParts: z.string().optional().or(z.literal("")),
  boxAvailable: z.coerce.boolean().optional().default(false),
  chargerAvailable: z.coerce.boolean().optional().default(false),
  networkUnlocked: z.coerce.boolean().optional().default(false),
  inspectionNotes: z.string().optional().or(z.literal(""))
});

export const repairAdminSchema = z.object({
  status: requiredText,
  estimatedCost: z.coerce.number().min(0).optional().or(z.literal("")),
  adminNotes: z.string().optional().or(z.literal(""))
});

export const inquiryAdminSchema = z.object({
  status: requiredText
});

export const settingsSchema = z.object({
  shopPhone: requiredText,
  whatsappNumber: requiredText,
  email: z.string().email(),
  address: requiredText,
  openingHours: requiredText,
  facebook: z.string().url().optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
  tiktok: z.string().url().optional().or(z.literal("")),
  heroTitle: requiredText,
  heroSubtitle: z.string().trim().min(10)
});
