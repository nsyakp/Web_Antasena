import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Img } from "@/components/Img";
import { ClientAccordion } from "@/components/site/ClientAccordion";
import { ProjectStats } from "@/components/site/ProjectStats";
import { ServiceDirectory } from "@/components/site/ServiceDirectory";
import { PageNavigation } from "@/components/site/PageNavigation";
import { getServices, getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Projects", description: "Selected trenchless and engineering projects." };

const PAGE_SIZE = 6;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page: pageParam } = await searchParams;
  const [projects, settings, services, clientRows] = await Promise.all([
    prisma.project.findMany({ orderBy: { createdAt: "desc" } }),
    getSettings(),
    getServices(),
    prisma.project.findMany({
      where: { clientName: { not: "" }, clientType: { in: ["contractors", "international", "owners", "government"] } },
      distinct: ["clientName", "clientType"],
      select: { clientName: true, clientType: true },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const requestedPage = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam);
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, totalPages)
    : 1;
  const pageProjects = projects.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const locations = new Set(projects.map((project) => project.location.trim()).filter(Boolean));
  const completed = projects.filter((project) => project.completionDate !== null).length;
  const clientCategories = [
    { id: "contractors" as const, label: "Contractors" },
    { id: "international" as const, label: "International" },
    { id: "owners" as const, label: "Owners" },
    { id: "government" as const, label: "Government" },
  ].map((category) => ({
    ...category,
    names: clientRows.filter((client) => client.clientType === category.id).map((client) => client.clientName),
  }));
  const clientImage = projects[0]?.coverImageUrl || settings.heroBgImageUrl;

  return (
    <>
      <section className="bg-white px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2 md:items-end md:gap-16">
          <h1 className="text-5xl font-light leading-none text-[#0F2C59] md:text-7xl">Projects</h1>
          <p className="max-w-xl text-base leading-relaxed text-[#666666] md:text-lg">
            A record of complex infrastructure work delivered through careful engineering, collaborative planning and disciplined execution.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F4F4] px-6 py-10 md:px-12 md:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2">
          {pageProjects.map((project, index) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col bg-white outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#E87A1E]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Img src={project.coverImageUrl} alt={project.title} sizes="(min-width:768px) 50vw, 100vw" priority={index === 0} />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E87A1E]">{project.categoryLabel}</p>
                <h2 className="mt-3 text-2xl font-light leading-snug text-[#0F2C59] transition-colors group-hover:text-[#E87A1E] group-focus-visible:text-[#E87A1E]">
                  {project.title}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#666666]">{project.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0F2C59]">
                  Learn more <ChevronRight size={16} className="text-[#E87A1E]" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
          {projects.length === 0 && (
            <p className="bg-white px-6 py-12 text-center text-sm text-[#666666] md:col-span-2">Projects will be published here soon.</p>
          )}
        </div>
        {projects.length > 0 && (
          <div className="mx-auto max-w-[1200px]">
            <PageNavigation currentPage={currentPage} totalPages={totalPages} label="Projects" />
          </div>
        )}
      </section>

      <ProjectStats
        stats={[
          { id: "projects", value: projects.length, label: "Projects" },
          { id: "completed", value: completed, label: "Completed Projects" },
          { id: "locations", value: locations.size, label: "Project Locations" },
        ]}
      />

      <section className="bg-white px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="group relative aspect-[4/3] overflow-hidden border-b-[3px] border-[#E87A1E] bg-[#F4F4F4]">
            <Img src={clientImage} alt="Antasena infrastructure project" sizes="(min-width:768px) 50vw, 100vw" />
          </div>
          <div>
            <h2 className="mb-8 text-4xl font-light text-[#0F2C59] md:text-5xl">Our Clients</h2>
            <ClientAccordion categories={clientCategories} />
          </div>
        </div>
      </section>

      <ServiceDirectory services={services} image={services[0]?.heroImageUrl || settings.heroBgImageUrl} />
    </>
  );
}
