import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export type SafeQueryResult<T> = {
  data: T;
  ok: boolean;
  error?: string;
};

export async function safeQuery<T>(query: () => Promise<T>, fallback: T): Promise<SafeQueryResult<T>> {
  try {
    return { data: await query(), ok: true };
  } catch (error) {
    return {
      data: fallback,
      ok: false,
      error: error instanceof Error ? error.message : "Database connection unavailable."
    };
  }
}

export async function isDatabaseAvailable() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export function databaseUnavailableResponse() {
  return NextResponse.json(
    { error: "Database connection unavailable. Check DATABASE_URL or start PostgreSQL." },
    { status: 503 }
  );
}

export function databaseUnavailableMessage(error?: string) {
  return error || "Database connection unavailable. Check DATABASE_URL or start PostgreSQL.";
}
