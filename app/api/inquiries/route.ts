import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = inquirySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        ...parsed.data,
        email: parsed.data.email || null,
        productId: parsed.data.productId || null
      }
    });

    return NextResponse.json({ inquiry });
  } catch {
    return databaseUnavailableResponse();
  }
}
