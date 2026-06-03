import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "fs93_admin_session";

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "dev-only-change-this-secret";
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionValue(adminId: string) {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const payload = `${adminId}.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function setAdminSession(adminId: string) {
  cookies().set(COOKIE_NAME, createSessionValue(adminId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}

export function clearAdminSession() {
  cookies().delete(COOKIE_NAME);
}

export async function getAdminUser() {
  const session = cookies().get(COOKIE_NAME)?.value;
  if (!session) return null;

  const parts = session.split(".");
  if (parts.length !== 3) return null;
  const [adminId, expiresAt, signature] = parts;
  const payload = `${adminId}.${expiresAt}`;
  const expected = sign(payload);
  const isValid =
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected));

  if (!isValid || Number(expiresAt) < Date.now()) return null;
  return prisma.adminUser.findUnique({ where: { id: adminId } });
}

export async function isAdminAuthenticated() {
  return Boolean(await getAdminUser());
}

export async function verifyAdmin(email: string, password: string) {
  const admin = await prisma.adminUser.findUnique({ where: { email } });
  if (!admin) return null;
  const valid = await bcrypt.compare(password, admin.passwordHash);
  return valid ? admin : null;
}
