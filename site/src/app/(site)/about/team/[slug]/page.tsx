import { redirect } from "next/navigation";

export default async function LegacyTeamBioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/about/our-team/${slug}`);
}
