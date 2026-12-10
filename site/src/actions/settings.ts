"use server";

import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { siteSettingsSchema, pageSectionSchema, marqueeSchema, socialLinkSchema } from "@/lib/validators";
import { SECTION_DEFS } from "@/lib/about";
import { moveItem, nextOrder, revalidateSite, run, str, zodFail, bool, type FormState } from "@/lib/action-utils";

export async function saveSiteSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = siteSettingsSchema.safeParse({
    companyName: str(fd, "companyName"),
    logoUrl: str(fd, "logoUrl"),
    heroHeadline: str(fd, "heroHeadline"),
    heroBgImageUrl: str(fd, "heroBgImageUrl"),
    servicesHeading: str(fd, "servicesHeading"),
    teamIntroHeading: str(fd, "teamIntroHeading"),
    teamIntroBody: str(fd, "teamIntroBody"),
    teamPageIntroHeading: str(fd, "teamPageIntroHeading"),
    teamPageIntroBody: str(fd, "teamPageIntroBody"),
    teamPageHeroImageUrl: str(fd, "teamPageHeroImageUrl"),
    address: str(fd, "address"),
    phone: str(fd, "phone"),
    email: str(fd, "email"),
    footerBgImageUrl: str(fd, "footerBgImageUrl"),
    copyrightText: str(fd, "copyrightText"),
    privacyPolicyText: str(fd, "privacyPolicyText"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() =>
    prisma.siteSettings.upsert({ where: { id: 1 }, update: parsed.data, create: { id: 1, ...parsed.data } }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function saveAboutSections(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const ops: Prisma.PrismaPromise<unknown>[] = [
    prisma.pageSection.deleteMany({ where: { key: { in: ["about-quality", "about-future"] } } }),
  ];
  for (const [index, def] of SECTION_DEFS.entries()) {
    const parsed = pageSectionSchema.safeParse({
      title: str(fd, `${def.key}__title`),
      body: str(fd, `${def.key}__body`),
      imageUrl: def.hasImage ? str(fd, `${def.key}__image`) : "",
    });
    if (!parsed.success) {
      return { error: `Bagian "${def.label}" tidak valid`, fieldErrors: parsed.error.flatten().fieldErrors };
    }
    ops.push(
      prisma.pageSection.upsert({
        where: { key: def.key },
        update: parsed.data,
        create: { key: def.key, displayOrder: index, ...parsed.data },
      }),
    );
  }
  const res = await run(() => prisma.$transaction(ops));
  if (res.ok) revalidateSite();
  return res;
}

/* ---------- Marquee ---------- */

export async function addMarquee(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = marqueeSchema.safeParse({ text: str(fd, "text") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(async () =>
    prisma.marqueeItem.create({ data: { text: parsed.data.text, displayOrder: await nextOrder(prisma.marqueeItem) } }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function updateMarquee(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = marqueeSchema.safeParse({ text: str(fd, "text") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() =>
    prisma.marqueeItem.update({ where: { id }, data: { text: parsed.data.text, isActive: bool(fd, "isActive") } }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function deleteMarquee(id: string) {
  await requireAdmin();
  await prisma.marqueeItem.deleteMany({ where: { id } });
  revalidateSite();
}

export async function moveMarquee(id: string, dir: "up" | "down") {
  await requireAdmin();
  await moveItem(prisma.marqueeItem as never, id, dir);
  revalidateSite();
}

/* ---------- Social links ---------- */

export async function addSocialLink(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = socialLinkSchema.safeParse({
    platform: str(fd, "platform"),
    url: str(fd, "url"),
    isActive: bool(fd, "isActive"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(async () =>
    prisma.socialLink.create({
      data: { ...parsed.data, displayOrder: await nextOrder(prisma.socialLink) },
    }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function updateSocialLink(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = socialLinkSchema.safeParse({
    platform: str(fd, "platform"),
    url: str(fd, "url"),
    isActive: bool(fd, "isActive"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() => prisma.socialLink.update({ where: { id }, data: parsed.data }));
  if (res.ok) revalidateSite();
  return res;
}

export async function deleteSocialLink(id: string) {
  await requireAdmin();
  await prisma.socialLink.deleteMany({ where: { id } });
  revalidateSite();
}

export async function moveSocialLink(id: string, dir: "up" | "down") {
  await requireAdmin();
  await moveItem(prisma.socialLink as never, id, dir);
  revalidateSite();
}
