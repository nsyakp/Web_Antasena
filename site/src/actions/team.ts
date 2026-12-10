"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { teamSchema } from "@/lib/validators";
import { moveItem, nextOrder, revalidateSite, run, str, zodFail, type FormState } from "@/lib/action-utils";

export async function saveTeamMember(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = teamSchema.safeParse({
    fullName: str(fd, "fullName"),
    slug: str(fd, "slug"),
    position: str(fd, "position"),
    bio: str(fd, "bio"),
    education: str(fd, "education"),
    professionalExperience: str(fd, "professionalExperience"),
    joinedTeam: str(fd, "joinedTeam"),
    photoUrl: str(fd, "photoUrl"),
    linkedinUrl: str(fd, "linkedinUrl"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(async () =>
    id
      ? prisma.teamMember.update({ where: { id }, data: parsed.data })
      : prisma.teamMember.create({ data: { ...parsed.data, displayOrder: await nextOrder(prisma.teamMember) } }),
  );
  if (!res.ok) return res;
  revalidateSite();
  redirect("/admin/team");
}

export async function deleteTeamMember(id: string) {
  await requireAdmin();
  await prisma.teamMember.deleteMany({ where: { id } });
  revalidateSite();
}

export async function moveTeamMember(id: string, dir: "up" | "down") {
  await requireAdmin();
  await moveItem(prisma.teamMember as never, id, dir);
  revalidateSite();
}
