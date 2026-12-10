"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { endSession, startSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { str, zodFail, type FormState } from "@/lib/action-utils";

// Pembatas brute-force sederhana (per proses). Untuk multi-instance gunakan Redis/Upstash.
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
// Hash dummy agar waktu respons sama saat email tidak ditemukan
const DUMMY_HASH = "$2a$10$NGs/ycIVL2.k7zTPMttkfOy2/ySDFIrlRmDbXJEnRm.DRQvzls.UK";

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: str(fd, "email"), password: str(fd, "password") });
  if (!parsed.success) return { error: "Email atau password tidak valid." };
  const { email, password } = parsed.data;

  const now = Date.now();
  const rec = attempts.get(email);
  if (rec && rec.resetAt > now && rec.count >= MAX_ATTEMPTS) {
    return { error: "Terlalu banyak percobaan. Coba lagi dalam beberapa menit." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok || user.role !== "ADMIN") {
    const cur = rec && rec.resetAt > now ? rec : { count: 0, resetAt: now + WINDOW_MS };
    cur.count += 1;
    attempts.set(email, cur);
    return { error: "Email atau password salah." };
  }

  attempts.delete(email);
  await startSession({ uid: user.id, email: user.email });

  const from = str(fd, "from");
  redirect(from.startsWith("/admin") && !from.startsWith("//") ? from : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}
