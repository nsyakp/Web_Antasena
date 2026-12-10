# Industrial CMS — Next.js 15 + Prisma + Admin

Stack: Next.js App Router, Tailwind 3, Framer Motion, Lucide (strokeWidth 1.25), Prisma/PostgreSQL, JWT (jose) + bcrypt.

## Setup
```bash
cp .env.example .env            # isi AUTH_SECRET (openssl rand -base64 48) dan kredensial admin
docker compose up -d            # PostgreSQL lokal (opsional)
npm install
npx prisma db push              # atau: npx prisma migrate dev
npm run db:seed                 # admin + konten contoh
npm run dev                     # http://localhost:3000  ·  /admin
```

## Catatan
- Sudut 0px: `globals.css` (`* { border-radius:0 !important }`), Tailwind radius di-nol-kan.
- Foto: class `.img-mono` (grayscale + contrast 1.08) lewat komponen `<Img />`.
- Font: Inter 300/400/500 saja (tanpa 700).
- Marquee: `src/components/ui/marquee.tsx` (API & keyframes setara Magic UI). Jika ingin versi resmi:
  `npx shadcn@latest add "https://magicui.design/r/marquee"` lalu ganti import di `Hero.tsx`.
- shadcn: primitif (`Button`, `Input`, `Select`, `Dialog`) ditulis manual di `src/components/ui`. Jalankan
  `npx shadcn@latest init` bila ingin komponen shadcn lain; `--radius: 0rem` sudah dipaksa global.
- Halaman publik `force-dynamic` + `revalidatePath('/')` di setiap mutasi admin → tidak ada cache basi.
- Upload: `/api/upload` (admin only, JPG/PNG/WebP/GIF/AVIF, ≤8MB, cek magic bytes, SVG ditolak) → `public/uploads`,
  dilayani via `/uploads/[name]` agar file runtime tetap terlayani di `next start`. Untuk hosting serverless
  (filesystem read-only) ganti dengan S3/R2.
- Keamanan: `src/middleware.ts` melindungi `/admin/*`; setiap server action memanggil `requireAdmin()`.
  Rate-limit login bersifat in-memory (per instance).
