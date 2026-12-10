import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Gambar monokrom industrial. Selalu `fill` — parent harus `relative` dengan ukuran.
 * File upload lokal (/uploads/*) dilayani langsung agar tidak bergantung pada optimizer.
 */
export function Img({
  src,
  alt,
  className,
  sizes = "100vw",
  priority,
  mono = true,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  mono?: boolean;
}) {
  if (!src) return <div className={cn("absolute inset-0 bg-charcoal", className)} aria-hidden />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={src.startsWith("/uploads/")}
      className={cn("object-cover", mono && "img-mono", className)}
    />
  );
}
