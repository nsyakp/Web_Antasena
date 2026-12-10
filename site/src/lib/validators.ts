import { z } from "zod";

const slug = z
  .string()
  .trim()
  .min(2, "Slug minimal 2 karakter")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung");

/** File upload lokal (/uploads/...) atau URL https. Menolak javascript:, data:, dll. */
const imageRef = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => /^\/uploads\/[\w.-]+$/.test(v) || /^https:\/\/[^\s]+$/i.test(v), {
    message: "Harus berupa file hasil upload atau URL https",
  });
const imageRefOptional = z.union([z.literal(""), imageRef]);
const logoRefOptional = z.union([z.literal(""), z.literal("/logo-antasena.png"), imageRef]);

const text = (min = 1, max = 200) => z.string().trim().min(min, "Wajib diisi").max(max, `Maksimal ${max} karakter`);
const longText = (max = 20000) => z.string().trim().min(1, "Wajib diisi").max(max);

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});

export const adminEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid").max(254),
  currentPassword: z.string().min(1).max(200),
});

export const adminPasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(200),
    newPassword: z.string().min(10, "Password baru minimal 10 karakter").max(200),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi").max(200),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Konfirmasi password tidak cocok",
    path: ["confirmPassword"],
  });

export const siteSettingsSchema = z.object({
  companyName: text(1, 80),
  logoUrl: logoRefOptional,
  heroHeadline: text(1, 160),
  heroBgImageUrl: imageRef,
  servicesHeading: text(1, 160),
  teamIntroHeading: text(1, 160),
  teamIntroBody: longText(4000),
  teamPageIntroHeading: text(1, 160),
  teamPageIntroBody: longText(4000),
  teamPageHeroImageUrl: imageRefOptional,
  address: text(1, 300),
  phone: text(1, 60),
  email: z.string().trim().email(),
  footerBgImageUrl: imageRef,
  copyrightText: text(1, 300),
  privacyPolicyText: longText(12000),
});

export const socialLinkSchema = z.object({
  platform: z.enum(["Facebook", "TikTok", "Instagram", "LinkedIn", "X", "YouTube"]),
  url: z.string().trim().max(2048).refine((v) => v === "" || /^https:\/\/[^\s]+$/i.test(v), {
    message: "URL harus dimulai dengan https://",
  }),
  isActive: z.boolean(),
});

export const pageSectionSchema = z.object({
  title: text(1, 200),
  body: longText(8000),
  imageUrl: imageRefOptional,
});

export const marqueeSchema = z.object({ text: text(1, 80) });

export const serviceSchema = z.object({
  title: text(2, 120),
  slug,
  shortDescription: text(5, 240),
  fullContent: longText(),
  iconName: text(1, 40),
  heroImageUrl: imageRef,
  benefits: z.array(z.string().trim().min(1).max(200)).max(12),
  displayOrder: z.coerce.number().int().min(0).max(9999),
});

export const projectSchema = z.object({
  serviceId: text(1, 40),
  title: text(2, 160),
  slug,
  categoryLabel: text(1, 40),
  location: z.string().trim().max(120),
  clientName: z.string().trim().max(120),
  clientType: z.enum(["", "contractors", "international", "owners", "government"]),
  summary: text(5, 300),
  description: longText(),
  coverImageUrl: imageRef,
  galleryImages: z.array(imageRef).max(20),
  isFeatured: z.boolean(),
  completionDate: z
    .string()
    .trim()
    .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Tanggal tidak valid"),
});

export const metricSchema = z.object({
  label: text(1, 60),
  valueNumber: z.coerce.number().int().min(0).max(2_000_000_000),
  suffix: z.string().trim().max(10),
});

export const categorySchema = z.object({ name: text(1, 60), slug });

export const articleSchema = z.object({
  categoryId: text(1, 40),
  title: text(2, 200),
  slug,
  excerpt: text(5, 400),
  subtitle: z.string().trim().max(240),
  author: z.string().trim().max(120),
  source: z.string().trim().max(160),
  content: longText(),
  references: z.string().trim().max(4000),
  thumbnailUrl: imageRef,
  isHighlighted: z.boolean(),
  publishedAt: z.string().trim().refine((v) => !Number.isNaN(Date.parse(v)), "Tanggal tidak valid"),
});

export const mediaPostSchema = z.object({
  title: text(2, 200),
  slug,
  excerpt: text(5, 400),
  content: longText(),
  thumbnailUrl: imageRef,
  isHighlighted: z.boolean(),
  publishedAt: z.string().trim().refine((v) => !Number.isNaN(Date.parse(v)), "Tanggal tidak valid"),
});

export const teamSchema = z.object({
  fullName: text(2, 120),
  slug,
  position: text(1, 120),
  bio: longText(4000),
  education: z.string().trim().max(4000),
  professionalExperience: z.string().trim().max(8000),
  joinedTeam: z.string().trim().max(200),
  photoUrl: imageRef,
  linkedinUrl: z.union([z.literal(""), z.string().trim().url().startsWith("https://")]),
});

export const departmentSchema = z.object({
  name: text(1, 80),
  targetEmail: z.string().trim().email(),
});

export const inquirySchema = z.object({
  senderName: text(1, 120),
  senderEmail: z.string().trim().email("Email tidak valid").max(200),
  phone: z.string().trim().max(40),
  departmentId: z.string().trim().max(40),
  message: text(5, 4000),
});
