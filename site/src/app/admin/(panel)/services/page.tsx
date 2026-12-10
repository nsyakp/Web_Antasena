import { prisma } from "@/lib/db";
import { ConfirmDelete } from "@/components/admin/forms";
import { Empty, LinkButton, MoveButtons, PageTitle, td, th } from "@/components/admin/ui";
import { deleteService, moveService } from "@/actions/services";
import { resolveIcon } from "@/lib/icons";

export default async function ServicesAdmin() {
  const services = await prisma.service.findMany({ orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }], include: { _count: { select: { projects: true } } } });
  return (
    <>
      <PageTitle title="Services" subtitle="Order here = order on the homepage" action={<LinkButton href="/admin/services/new">+ New service</LinkButton>} />
      {services.length === 0 ? (
        <Empty>No services yet.</Empty>
      ) : (
        <div className="overflow-x-auto border border-black/10 bg-white">
          <table className="w-full">
            <thead className="border-b border-black/10"><tr><th className={th}>Order</th><th className={th}>Service</th><th className={th}>Projects</th><th className={th} /></tr></thead>
            <tbody className="divide-y divide-black/10">
              {services.map((s, i) => {
                const Icon = resolveIcon(s.iconName);
                return (
                  <tr key={s.id}>
                    <td className={td}><MoveButtons up={moveService.bind(null, s.id, "up")} down={moveService.bind(null, s.id, "down")} first={i === 0} last={i === services.length - 1} /></td>
                    <td className={td}>
                      <div className="flex items-center gap-3"><Icon size={20} strokeWidth={1.25} className="text-accent" />
                        <div><p className="text-ink">{s.title}</p><p className="text-xs text-muted">/{s.slug}</p></div></div>
                    </td>
                    <td className={td}>{s._count.projects}</td>
                    <td className={`${td} text-right`}>
                      <div className="flex justify-end gap-2">
                        <LinkButton href={`/admin/services/${s.id}`} variant="outline">Edit</LinkButton>
                        <ConfirmDelete
                          action={deleteService.bind(null, s.id)}
                          title={`Delete "${s.title}"?`}
                          description={s._count.projects ? `${s._count.projects} project(s) under this service will also be deleted.` : "This action cannot be undone."}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
