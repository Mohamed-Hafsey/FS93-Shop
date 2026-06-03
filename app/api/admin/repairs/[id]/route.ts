import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { nullableNumber } from "@/lib/product-data";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableResponse } from "@/lib/safe-db";
import { repairAdminSchema } from "@/lib/validation";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = repairAdminSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const repair = await prisma.repairRequest.update({
      where: { id: params.id },
      data: {
        status: parsed.data.status,
        estimatedCost: nullableNumber(parsed.data.estimatedCost),
        adminNotes: parsed.data.adminNotes || null
      }
    });
    return NextResponse.json({ repair });
  } catch {
    return databaseUnavailableResponse();
  }
}
