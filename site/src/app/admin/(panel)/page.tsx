import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageTitle, Panel, StatCard } from "@/components/admin/ui";
import { ToggleSwitch } from "@/components/admin/forms";
import { toggleFeatured } from "@/actions/projects";
import { toggleHighlight } from "@/actions/articles";
import { MAX_FEATURED } from "@/lib/action-utils";

export default async function AdminOverview() {
  const [services, featured, highlighted, unread, projects, articles] = await Promise.all([
    prisma.service.count(),
    prisma.project.count({ where: { isFeatured: true } }),
    prisma.article.count({ where: { isHighlighted: true } }),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.project.findMany({ orderBy: [{ createdAt: "desc" }, { id: "asc" }], select: { id: true, title: true, categoryLabel: true, isFeatured: true } }),
    prisma.article.findMany({ orderBy: { publishedAt: "desc" }, select: { id: true, title: true, isHighlighted: true } }),
  ]);

  return (
    <>
      <PageTitle title="Overview" subtitle="Live homepage control" />
      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total services" value={services} />
        <StatCard label="Featured projects" value={`${featured}/${MAX_FEATURED}`} hint="Homepage slots in use" />
        <StatCard label="Highlighted articles" value={highlighted} hint="In media carousel" />
        <StatCard label="Unread inquiries" value={<Link href="/admin/inquiries?status=NEW" className="hover:text-accent">{unread}</Link>} />
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <Panel title="Homepage · Featured Projects">
          <ul className="divide-y divide-black/10">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{p.title}</p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{p.categoryLabel}</p>
                </div>
                <ToggleSwitch checked={p.isFeatured} label={`Feature ${p.title}`} action={toggleFeatured.bind(null, p.id)} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Homepage · Article Highlights">
          <ul className="divide-y divide-black/10">
            {articles.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-3">
                <p className="min-w-0 truncate text-sm text-ink">{a.title}</p>
                <ToggleSwitch checked={a.isHighlighted} label={`Highlight ${a.title}`} action={toggleHighlight.bind(null, a.id)} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
