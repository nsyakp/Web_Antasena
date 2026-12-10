import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

// `next start` tidak selalu melayani file yang ditambahkan ke /public setelah build.
// Route ini menjamin file upload runtime tetap terlayani.
const MIME: Record<string, string> = {
  jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", avif: "image/avif",
};

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[\w-]+\.(jpg|png|webp|gif|avif)$/.test(name)) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(process.cwd(), "public", "uploads", name));
    const ext = name.split(".").pop() as string;
    return new Response(new Uint8Array(data), {
      headers: { "Content-Type": MIME[ext], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
