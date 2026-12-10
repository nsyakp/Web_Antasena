import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  signToken,
  verifyToken,
  type SessionPayload,
} from "@/lib/jwt";

export async function startSession(payload: SessionPayload) {
  const token = await signToken(payload);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifyToken(token);
}

/** Wajib dipanggil di awal SETIAP server action yang mengubah data. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const user = await prisma.user.findUnique({ where: { id: session.uid } });
  if (!user || user.role !== "ADMIN") redirect("/admin/login");
  return user;
}

/** Untuk route handler: mengembalikan boolean, bukan redirect. */
export async function isAdminRequest() {
  const session = await getSession();
  if (!session) return false;
  const user = await prisma.user.findUnique({ where: { id: session.uid } });
  return !!user && user.role === "ADMIN";
}
