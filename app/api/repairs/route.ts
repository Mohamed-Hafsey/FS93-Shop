import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { repairRequestSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = repairRequestSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const repair = await prisma.repairRequest.create({
      data: {
        ...parsed.data,
        email: parsed.data.email || null,
        imageUrl: parsed.data.imageUrl || null,
        preferredDate: parsed.data.preferredDate ? new Date(parsed.data.preferredDate) : null
      }
    });

    return NextResponse.json({ repair });
  } catch {
    return databaseUnavailableResponse();
  }
}
