import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { nullableNumber, parseLines, parseSpecs, uniqueProductSlug } from "@/lib/product-data";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { productSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = productSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const data = parsed.data;
    const slug = await uniqueProductSlug(data.name);

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug,
        category: data.category,
        model: data.model,
        storage: data.storage,
        color: data.color,
        condition: data.condition,
        conditionGrade: data.conditionGrade || null,
        batteryHealth: nullableNumber(data.batteryHealth),
        price: Number(data.price),
        discountPrice: nullableNumber(data.discountPrice),
        warranty: data.warranty,
        description: data.description,
        specifications: JSON.stringify(parseSpecs(data.specifications)),
        images: JSON.stringify(parseLines(data.images)),
        availability: data.availability,
        isFeatured: Boolean(data.isFeatured),
        isSecondHand: Boolean(data.isSecondHand),
        repairedParts: data.repairedParts || null,
        boxAvailable: Boolean(data.boxAvailable),
        chargerAvailable: Boolean(data.chargerAvailable),
        networkUnlocked: Boolean(data.networkUnlocked),
        inspectionNotes: data.inspectionNotes || null
      }
    });

    return NextResponse.json({ product });
  } catch {
    return databaseUnavailableResponse();
  }
}
