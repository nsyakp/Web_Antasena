import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { TeamMemberBio } from "@/components/site/TeamMemberBio";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const member = await prisma.teamMember.findUnique({ where: { slug } });
  return { title: member ? `${member.fullName} | Our Team` : "Our Team" };
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = await prisma.teamMember.findUnique({ where: { slug } });
  if (!member) notFound();
  return <TeamMemberBio member={member} />;
}
