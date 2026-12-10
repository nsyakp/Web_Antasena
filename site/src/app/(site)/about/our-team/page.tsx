import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Img } from "@/components/Img";
import { PageNavigation } from "@/components/site/PageNavigation";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Our Team", description: "Meet the Antasena team." };

const PAGE_SIZE = 6;

export default async function OurTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page: pageParam } = await searchParams;
  const [team, settings] = await Promise.all([
    prisma.teamMember.findMany({ orderBy: { displayOrder: "asc" } }),
    getSettings(),
  ]);
  const totalPages = Math.max(1, Math.ceil(team.length / PAGE_SIZE));
  const requestedPage = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam);
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, totalPages)
    : 1;
  const pageTeam = team.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const bannerImage = settings.teamPageHeroImageUrl || team[0]?.photoUrl || "";
  return (
    <>
      {bannerImage && (
        <section className="relative mt-20 h-[280px] overflow-hidden bg-[#0F2C59] md:mt-24 md:h-[420px]">
          <Img src={bannerImage} alt="Antasena team" sizes="100vw" className="object-cover object-top opacity-75" priority />
          <div className="absolute inset-0 bg-[#0F2C59]/35" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-10 rounded-t-[32px] bg-[#F4F4F4] md:h-14 md:rounded-t-[48px]" aria-hidden />
        </section>
      )}
      <div className="h-[3px] bg-[#E87A1E]" aria-hidden />

      <section className="bg-white px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-2 md:gap-20">
          <p className="max-w-md text-lg leading-relaxed text-[#666666] md:text-xl">
            {settings.teamPageIntroBody}
          </p>
          <h2 className="text-4xl font-light leading-[1.08] text-[#0F2C59] md:text-5xl lg:text-6xl">
            {settings.teamPageIntroHeading}
          </h2>
        </div>
      </section>

      <section className="bg-[#F4F4F4] py-16 md:py-24">
        <h2 className="mb-12 text-center text-4xl font-light text-[#0F2C59] md:mb-16 md:text-5xl">Our Team</h2>
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 px-6 sm:grid-cols-2 md:px-12">
          {pageTeam.map((member) => (
            <Link
              key={member.id}
              href={`/about/our-team/${member.slug}`}
              className="group block border-b border-black/10 px-0 py-10 outline-none sm:px-6 sm:odd:border-r md:px-10 md:py-14"
            >
              <div className="team-photo relative aspect-[5/4] overflow-hidden bg-[#143668] md:aspect-[4/3]">
                <Img src={member.photoUrl} alt={member.fullName} sizes="(min-width:640px) 50vw, 100vw" className="object-top" />
              </div>
              <div className="pt-6">
                <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-[#E87A1E]">{member.position}</p>
                <h3 className="mt-3 text-2xl font-light leading-tight text-[#0F2C59] md:text-4xl">{member.fullName}</h3>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0F2C59] transition-colors group-hover:text-[#E87A1E] group-focus-visible:text-[#E87A1E]">
                  Read bio <ChevronRight size={16} strokeWidth={1.5} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
        {team.length > 0 && (
          <div className="mx-auto max-w-[1200px] px-6 md:px-12">
            <PageNavigation currentPage={currentPage} totalPages={totalPages} label="Our Team" />
          </div>
        )}
      </section>
    </>
  );
}
