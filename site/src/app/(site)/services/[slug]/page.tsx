import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Img } from "@/components/Img";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { ArticleCarousel } from "@/components/site/ArticleCarousel";
import { ServiceMetrics } from "@/components/site/ServiceMetrics";
import { resolveIcon } from "@/lib/icons";
import { getFeaturedProjects, getHighlightedArticles, getServices, getSettings } from "@/lib/queries";
import { paragraphs, toStringArray } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: { title: service.title, description: service.shortDescription, images: [service.heroImageUrl] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [service, allServices, articles, featuredProjects, settings] = await Promise.all([
    prisma.service.findUnique({
      where: { slug },
      include: {
        projects: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { coverImageUrl: true },
        },
        _count: { select: { projects: true } },
      },
    }),
    getServices(),
    getHighlightedArticles(),
    getFeaturedProjects(),
    getSettings(),
  ]);
  if (!service) notFound();

  const [completedProjects, projectLocations] = await Promise.all([
    prisma.project.count({ where: { serviceId: service.id, completionDate: { not: null } } }),
    prisma.project.findMany({
      where: { serviceId: service.id, location: { not: "" } },
      distinct: ["location"],
      select: { location: true },
    }),
  ]);
  const benefits = toStringArray(service.benefits);
  const content = paragraphs(service.fullContent);
  const Icon = resolveIcon(service.iconName);
  const otherServices = allServices.filter((item) => item.id !== service.id);
  const recordImage = service.projects[0]?.coverImageUrl || service.heroImageUrl;

  return (
    <>
      <section className="service-hero group relative mt-20 h-[260px] overflow-hidden bg-[#0F2C59] md:mt-24 md:h-[420px]">
        <Img src={service.heroImageUrl} alt={service.title} sizes="100vw" priority />
        <div className="pointer-events-none absolute inset-0 bg-[#0F2C59]/20" aria-hidden />
      </section>
      <div className="h-[3px] bg-[#E87A1E]" aria-hidden />

      <section className="bg-white px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <div className="flex items-start gap-5">
              <Icon className="mt-2 shrink-0 text-[#E87A1E]" size={38} strokeWidth={1.25} aria-hidden />
              <h1 className="text-4xl font-light leading-tight text-[#0F2C59] md:text-5xl">
                What is {service.title}?
              </h1>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="prose-plain">
              {content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            {benefits.length > 0 && (
              <ul className="mt-8 grid gap-4 border-t border-black/10 pt-6 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-[#666666]">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#E87A1E]" strokeWidth={1.5} aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {service._count.projects > 0 && (
        <section className="bg-[#F4F4F4] px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E87A1E]">Proven Results</p>
              <h2 className="mt-3 text-4xl font-light text-[#0F2C59] md:text-5xl">Record of Success</h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#666666] md:text-lg">
                {service.shortDescription} Our experience is reflected in the projects delivered for this service.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-[#E87A1E]">
              <Img src={recordImage} alt={`${service.title} project`} sizes="(min-width:768px) 50vw, 100vw" />
            </div>
          </div>
        </section>
      )}

      {service._count.projects > 0 && (
        <ServiceMetrics
          metrics={[
            { id: "projects", value: service._count.projects, label: "Related Projects" },
            { id: "completed", value: completedProjects, label: "Completed Projects" },
            { id: "locations", value: projectLocations.length, label: "Project Locations" },
          ]}
        />
      )}

      {featuredProjects.length > 0 && (
        <FeaturedProjects projects={featuredProjects} bgImage={settings.heroBgImageUrl} />
      )}

      {articles.length > 0 && <ArticleCarousel articles={articles} />}

      {otherServices.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-6 md:grid-cols-2 md:gap-16 md:px-12">
            <div className="group relative flex min-h-[280px] items-end overflow-hidden bg-[#0F2C59] p-8 md:min-h-[440px] md:p-12">
              <Img
                src={otherServices[0].heroImageUrl}
                alt=""
                sizes="(min-width:768px) 50vw, 100vw"
                className="opacity-20"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#0F2C59]/55" aria-hidden />
              <h2 className="relative z-10 max-w-sm text-4xl font-light leading-tight text-white md:text-6xl">Other Services</h2>
            </div>

            <div className="divide-y divide-black/10">
              {otherServices.map((other) => {
                const OtherIcon = resolveIcon(other.iconName);
                return (
                  <article key={other.id} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <OtherIcon className="mt-1 shrink-0 text-[#E87A1E]" size={26} strokeWidth={1.25} aria-hidden />
                      <div>
                        <h3 className="text-xl font-light text-[#0F2C59] md:text-2xl">{other.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#666666]">{other.shortDescription}</p>
                        <Link
                          href={`/services/${other.slug}`}
                          className="group mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#E87A1E]"
                        >
                          Learn More <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
