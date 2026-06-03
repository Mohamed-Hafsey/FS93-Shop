import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { settingsSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = settingsSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const settings = await prisma.websiteSetting.upsert({
      where: { id: "main" },
      update: parsed.data,
      create: {
        id: "main",
        email: parsed.data.email,
        shopPhone: parsed.data.shopPhone,
        whatsappNumber: parsed.data.whatsappNumber,
        address: parsed.data.address,
        openingHours: parsed.data.openingHours,
        heroTitle: parsed.data.heroTitle,
        heroSubtitle: parsed.data.heroSubtitle,
        facebook: parsed.data.facebook ?? "",
        instagram: parsed.data.instagram ?? "",
        tiktok: parsed.data.tiktok ?? ""
      }
    });
    return NextResponse.json({ settings });
  } catch {
    return databaseUnavailableResponse();
  }
}
