import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";

/**
 * Query publik yang relatif jarang berubah memakai cache bertag "site" (TTL 1 jam).
 * Pengaturan situs dan marquee dibaca per request supaya perubahan admin segera terlihat.
 */
const TAG = ["site"];
const opts = { tags: TAG, revalidate: 3600 };

export const FALLBACK_SETTINGS = {
  id: 1,
  companyName: "PT Antasena",
  logoUrl: "/logo-antasena.png",
  heroHeadline: "Experience\nThe Antasena Way",
  heroBgImageUrl: "",
  servicesHeading: "Our Services",
  teamIntroHeading: "Our Team",
  teamIntroBody: "",
  teamPageIntroHeading: "Challenges Inspire Us to Deliver Excellence",
  teamPageIntroBody: "Our team is committed to delivering exceptional results with thoughtful planning, technical precision and a deep sense of responsibility for every project.",
  teamPageHeroImageUrl: "",
  address: "",
  phone: "",
  email: "antasena.hddnusa@gmail.com",
  footerBgImageUrl: "",
  copyrightText: "© Copyright 2026 PT Antasena HDD Nusantara. All Rights Reserved.",
  privacyPolicyText: "Data yang Anda kirimkan melalui formulir Contact digunakan hanya untuk keperluan komunikasi bisnis, tanggapan atas pertanyaan, dan layanan pelanggan. Kami menjaga kerahasiaan data Anda dan tidak menjual atau membagikannya kepada pihak ketiga tanpa dasar yang sah.",
};

export const getSettings = cache(async () => {
  const settings = (await prisma.siteSettings.findUnique({ where: { id: 1 } })) ?? FALLBACK_SETTINGS;
  const isPlaceholderName = settings.companyName === "Company" || settings.companyName === "Northline";
  return {
    ...settings,
    companyName: isPlaceholderName ? FALLBACK_SETTINGS.companyName : settings.companyName,
    logoUrl: settings.logoUrl || FALLBACK_SETTINGS.logoUrl,
  };
});

export const getServices = cache(
  unstable_cache(
    () => prisma.service.findMany({ orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }] }),
    ["services"],
    opts,
  ),
);

export const getActiveMarquee = cache(
  () => prisma.marqueeItem.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } }),
);

export const getFeaturedProjects = cache(
  unstable_cache(
    () =>
      prisma.project.findMany({
        where: { isFeatured: true },
        orderBy: { createdAt: "desc" },
        take: 4,
        select: { id: true, title: true, slug: true, categoryLabel: true, summary: true },
      }),
    ["featured"],
    opts,
  ),
);

export const getMetrics = cache(
  unstable_cache(() => prisma.companyMetric.findMany({ orderBy: { displayOrder: "asc" } }), ["metrics"], opts),
);

export const getHighlightedArticles = cache(
  unstable_cache(
    () =>
      prisma.article.findMany({
        where: { isHighlighted: true },
        orderBy: { publishedAt: "desc" },
        take: 12,
        select: {
          id: true, title: true, slug: true, excerpt: true, thumbnailUrl: true,
          category: { select: { name: true } },
        },
      }),
    ["highlighted"],
    opts,
  ),
);

export const getDepartments = cache(
  unstable_cache(
    () => prisma.department.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    ["departments"],
    opts,
  ),
);

export const getSections = cache(async (keys: string[]) => {
  const rows = await unstable_cache(
    () => prisma.pageSection.findMany({ where: { key: { in: keys } } }),
    ["sections", ...keys],
    opts,
  )();
  return Object.fromEntries(rows.map((r) => [r.key, r]));
});
