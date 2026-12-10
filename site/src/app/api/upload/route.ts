import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { isAdminRequest } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024;
// SVG sengaja tidak diizinkan (vektor XSS)
const TYPES: Record<string, { ext: string; magic: (b: Buffer) => boolean }> = {
  "image/jpeg": { ext: "jpg", magic: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { ext: "png", magic: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  "image/webp": { ext: "webp", magic: (b) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" },
  "image/gif": { ext: "gif", magic: (b) => b.subarray(0, 3).toString() === "GIF" },
  "image/avif": { ext: "avif", magic: (b) => b.subarray(4, 12).toString().startsWith("ftypavi") },
};

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return NextResponse.json({ error: "Origin tidak diizinkan" }, { status: 403 });

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return NextResponse.json({ error: "Origin tidak diizinkan" }, { status: 403 });
  }
  if (originUrl.origin !== new URL(req.url).origin) {
    return NextResponse.json({ error: "Origin tidak diizinkan" }, { status: 403 });
  }

  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
  if (file.size === 0 || file.size > MAX_BYTES) return NextResponse.json({ error: "Ukuran file maksimal 8MB" }, { status: 413 });

  const spec = TYPES[file.type];
  if (!spec) return NextResponse.json({ error: "Format harus JPG, PNG, WebP, GIF, atau AVIF" }, { status: 415 });

  const buf = Buffer.from(await file.arrayBuffer());
  if (!spec.magic(buf)) return NextResponse.json({ error: "Isi file tidak cocok dengan formatnya" }, { status: 415 });

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const name = `${randomUUID()}.${spec.ext}`;
  await writeFile(path.join(dir, name), buf);

  return NextResponse.json({ url: `/uploads/${name}` });
}
