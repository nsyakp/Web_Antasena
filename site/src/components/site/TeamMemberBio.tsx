import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Img } from "@/components/Img";

type TeamMember = {
  fullName: string;
  slug: string;
  position: string;
  education: string;
  professionalExperience: string;
  joinedTeam: string;
  bio: string;
  photoUrl: string;
  linkedinUrl: string;
};

export function TeamMemberBio({ member }: { member: TeamMember }) {
  const education = member.education?.trim();
  const professionalExperience = member.professionalExperience?.trim();
  const joinedTeam = member.joinedTeam?.trim();
  const bio = member.bio?.trim();

  return (
    <section className="bg-white px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex justify-end">
          <Link
            href="/about/our-team"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2C59] transition-colors hover:text-[#E87A1E]"
          >
            Back to Our Team
            <ChevronRight size={18} strokeWidth={1.5} className="text-[#E87A1E]" aria-hidden />
          </Link>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
          <div
            className="team-photo group relative aspect-[16/10] overflow-hidden bg-[#F4F4F4] md:col-span-5"
            tabIndex={0}
            aria-label={`Portrait of ${member.fullName}`}
          >
            <Img src={member.photoUrl} alt={member.fullName} sizes="(min-width:768px) 42vw, 100vw" />
          </div>

          <div className="md:col-span-7 md:pt-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#E87A1E]">{member.position || "Team Member"}</p>
            <h1 className="mt-3 text-4xl font-light leading-[1.05] text-[#0F2C59] md:text-5xl lg:text-6xl">{member.fullName}</h1>
          </div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-black/10 pt-10 md:grid-cols-12 md:gap-12 md:pt-12">
          <dl className="md:col-span-5">
            {education && (
              <div className="border-b border-black/10 pb-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A1E]">Education</dt>
                <dd className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#666666]">{education}</dd>
              </div>
            )}
            {professionalExperience && (
              <div className="border-b border-black/10 py-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A1E]">Professional Experience</dt>
                <dd className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#666666]">{professionalExperience}</dd>
              </div>
            )}
            {joinedTeam && (
              <div className="border-b border-black/10 py-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A1E]">Joined Antasena</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#666666]">{joinedTeam}</dd>
              </div>
            )}
          </dl>

          <div className="md:col-span-7">
            <p className="whitespace-pre-line text-base leading-[1.85] text-[#666666] md:text-lg">
              {bio || "Profile information is being updated. Please check back soon."}
            </p>
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#0F2C59] hover:text-[#E87A1E]"
              >
                LinkedIn <ChevronRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
