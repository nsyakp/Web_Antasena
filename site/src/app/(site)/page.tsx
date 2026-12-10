import { Hero } from "@/components/site/Hero";
import { ServiceCards } from "@/components/site/ServiceCards";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { MetricsBar, TeamIntro } from "@/components/site/MetricsAndTeam";
import { ArticleCarousel } from "@/components/site/ArticleCarousel";
import {
  getActiveMarquee, getFeaturedProjects, getHighlightedArticles, getMetrics, getServices, getSettings,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, marquee, services, projects, metrics, articles] = await Promise.all([
    getSettings(), getActiveMarquee(), getServices(), getFeaturedProjects(), getMetrics(), getHighlightedArticles(),
  ]);

  return (
    <>
      <Hero headline={settings.heroHeadline} bgImage={settings.heroBgImageUrl} marquee={marquee} />
      {services.length > 0 && <ServiceCards services={services} heading={settings.servicesHeading} />}
      {projects.length > 0 && <FeaturedProjects projects={projects} bgImage={settings.heroBgImageUrl} />}
      <MetricsBar metrics={metrics} />
      <TeamIntro heading={settings.teamIntroHeading} body={settings.teamIntroBody} />
      {articles.length > 0 && <ArticleCarousel articles={articles} />}
    </>
  );
}
