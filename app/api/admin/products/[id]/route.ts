import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { nullableNumber, parseLines, parseSpecs, uniqueProductSlug } from "@/lib/product-data";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { productSchema } from "@/lib/validation";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();

  try {
    if (body.availability && Object.keys(body).length === 1) {
      const product = await prisma.product.update({ where: { id: params.id }, data: { availability: body.availability } });
      return NextResponse.json({ product });
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    const data = parsed.data;
    const slug = await uniqueProductSlug(data.name, params.id);
    const product = await prisma.product.update({
      where: { id: params.id },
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

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch {
    return databaseUnavailableResponse();
  }
}
