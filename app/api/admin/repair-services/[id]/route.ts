import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableResponse } from "@/lib/safe-db";

const repairServicePriceSchema = z.object({
  startingPrice: z.coerce.number().min(0),
  estimatedTime: z.string().trim().min(2)
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = repairServicePriceSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const service = await prisma.repairService.update({ where: { id: params.id }, data: parsed.data });
    return NextResponse.json({ service });
  } catch {
    return databaseUnavailableResponse();
  }
}
