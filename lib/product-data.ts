import { slugify } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

export function parseLines(value?: string) {
  return value
    ? value
        .split(/\r?\n|,/)
        .map((item) => item.trim())
        .filter(Boolean)
    : [];
}

export function parseSpecs(value?: string) {
  if (!value) return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return Object.fromEntries(
      value
        .split(/\r?\n/)
        .map((line) => line.split(":").map((part) => part.trim()))
        .filter(([key, item]) => key && item)
    );
  }
}

export async function uniqueProductSlug(name: string, existingId?: string) {
  const base = slugify(name) || "product";
  let slug = base;
  let index = 2;

  while (true) {
    const existing = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
    if (!existing || existing.id === existingId) return slug;
    slug = `${base}-${index}`;
    index += 1;
  }
}

export function nullableNumber(value: number | string | undefined | null) {
  if (value === "" || value === undefined || value === null) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}
