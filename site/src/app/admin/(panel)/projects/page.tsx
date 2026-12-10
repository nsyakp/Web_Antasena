import { prisma } from "@/lib/db";
import { ConfirmDelete, ToggleSwitch } from "@/components/admin/forms";
import { Empty, LinkButton, PageTitle, td, th } from "@/components/admin/ui";
import { deleteProject, toggleFeatured } from "@/actions/projects";
import { MAX_FEATURED } from "@/lib/action-utils";
import { cn } from "@/lib/utils";

export default async function ProjectsAdmin() {
  const projects = await prisma.project.findMany({ orderBy: [{ createdAt: "desc" }, { id: "asc" }], include: { service: { select: { title: true } } } });
  const featured = projects.filter((p) => p.isFeatured).length;

  return (
    <>
      <PageTitle title="Projects" action={<LinkButton href="/admin/projects/new">+ New project</LinkButton>} />

      <div className="mb-6 flex items-center gap-4 border border-black/10 bg-white p-4" aria-label={`${featured} of ${MAX_FEATURED} homepage slots used`}>
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Homepage slots</p>
        <div className="flex gap-1.5">
          {Array.from({ length: MAX_FEATURED }).map((_, i) => (
            <span key={i} className={cn("h-3 w-10 border", i < featured ? "border-accent bg-accent" : "border-black/25 bg-white")} />
          ))}
        </div>
        <p className="text-sm text-ink">{featured}/{MAX_FEATURED} active</p>
      </div>

      {projects.length === 0 ? (
        <Empty>No projects yet.</Empty>
      ) : (
        <div className="overflow-x-auto border border-black/10 bg-white">
          <table className="w-full">
            <thead className="border-b border-black/10"><tr><th className={th}>Show on homepage</th><th className={th}>Project</th><th className={th}>Service</th><th className={th} /></tr></thead>
            <tbody className="divide-y divide-black/10">
              {projects.map((p) => (
                <tr key={p.id}>
                  <td className={td}><ToggleSwitch checked={p.isFeatured} label={`Feature ${p.title}`} action={toggleFeatured.bind(null, p.id)} /></td>
                  <td className={td}><p className="text-ink">{p.title}</p><p className="text-xs text-muted">{p.categoryLabel} · /{p.slug}</p></td>
                  <td className={td}>{p.service.title}</td>
                  <td className={`${td} text-right`}>
                    <div className="flex justify-end gap-2">
                      <LinkButton href={`/admin/projects/${p.id}`} variant="outline">Edit</LinkButton>
                      <ConfirmDelete action={deleteProject.bind(null, p.id)} title={`Delete "${p.title}"?`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
