import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Img } from "@/components/Img";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { ArticleCarousel } from "@/components/site/ArticleCarousel";
import { ServiceDirectory } from "@/components/site/ServiceDirectory";
import { getHighlightedArticles, getServices, getSettings } from "@/lib/queries";
import { paragraphs, toStringArray } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug }, select: { title: true, summary: true } });
  return project ? { title: project.title, description: project.summary } : { title: "Project" };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug }, include: { service: true } });
  if (!project) notFound();

  const [otherProjects, settings, services, highlights] = await Promise.all([
    prisma.project.findMany({
      where: { slug: { not: project.slug } },
      orderBy: { createdAt: "desc" },
      take: 4,
      select: { id: true, title: true, slug: true, categoryLabel: true, summary: true },
    }),
    getSettings(),
    getServices(),
    getHighlightedArticles(),
  ]);
  const highlightedArticles = highlights.filter((article) => article.slug !== slug);
  const articles = highlightedArticles.length > 0
    ? highlightedArticles
    : await prisma.article.findMany({
        where: { slug: { not: slug } },
        orderBy: { publishedAt: "desc" },
        take: 12,
        select: {
          id: true, title: true, slug: true, excerpt: true, thumbnailUrl: true,
          category: { select: { name: true } },
        },
      });
  const gallery = toStringArray(project.galleryImages).slice(0, 3);
  const bodyParagraphs = paragraphs(project.description);

  return (
    <>
      <article className="bg-white">
        <header className="mx-auto max-w-[1200px] px-6 pb-10 pt-32 md:px-12 md:pb-14 md:pt-40">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#E87A1E]">
            {project.location || project.categoryLabel}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-light leading-tight text-[#0F2C59] md:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#666666] md:text-lg">{project.summary}</p>
        </header>

        <div className="group relative mx-auto aspect-[2/1] max-h-[680px] overflow-hidden border-b-[3px] border-[#E87A1E] bg-[#F4F4F4]">
          <Img src={project.coverImageUrl} alt={project.title} sizes="100vw" priority />
        </div>

        <section className="mx-auto max-w-[1200px] px-6 py-14 md:px-12 md:py-20">
          <h2 className="mb-8 max-w-3xl text-3xl font-light leading-snug text-[#0F2C59] md:text-4xl">
            {project.service.title}: Delivering with Precision
          </h2>
          {gallery.length > 0 && (
            <div className="mb-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
              {gallery.map((image, index) => (
                <div key={`${image}-${index}`} className="group relative aspect-[4/3] overflow-hidden bg-[#F4F4F4]">
                  <Img src={image} alt={`${project.title} project view ${index + 1}`} sizes="(min-width:768px) 33vw, 100vw" />
                </div>
              ))}
            </div>
          )}
          <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(220px,1fr)] md:gap-16">
            <div className="space-y-5 text-base leading-[1.85] text-[#666666]">
              {(bodyParagraphs.length ? bodyParagraphs : [project.summary]).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <dl className="h-fit divide-y divide-black/10 border-y border-black/10">
              {[
                ["Service", project.service.title],
                ["Location", project.location],
                ["Client", project.clientName],
                ["Category", project.categoryLabel],
              ].filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="py-4">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#E87A1E]">{label}</dt>
                  <dd className="mt-1 text-sm text-[#0F2C59]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </article>

      {otherProjects.length > 0 && (
        <FeaturedProjects projects={otherProjects} bgImage={settings.heroBgImageUrl} title="Other Projects" layout="service" />
      )}
      {articles.length > 0 && <ArticleCarousel articles={articles} />}
      <ServiceDirectory services={services} image={settings.heroBgImageUrl || project.coverImageUrl} />
    </>
  );
}
