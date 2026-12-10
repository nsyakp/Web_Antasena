import { prisma } from "@/lib/db";
import { ConfirmDelete } from "@/components/admin/forms";
import { Empty, LinkButton, MoveButtons, PageTitle, td, th } from "@/components/admin/ui";
import { deleteTeamMember, moveTeamMember } from "@/actions/team";

export default async function TeamAdmin() {
  const team = await prisma.teamMember.findMany({ orderBy: { displayOrder: "asc" } });
  return (
    <>
      <PageTitle title="Team" action={<LinkButton href="/admin/team/new">+ New member</LinkButton>} />
      {team.length === 0 ? (
        <Empty>No team members yet.</Empty>
      ) : (
        <div className="overflow-x-auto border border-black/10 bg-white">
          <table className="w-full">
            <thead className="border-b border-black/10"><tr><th className={th}>Order</th><th className={th}>Member</th><th className={th} /></tr></thead>
            <tbody className="divide-y divide-black/10">
              {team.map((m, i) => (
                <tr key={m.id}>
                  <td className={td}><MoveButtons up={moveTeamMember.bind(null, m.id, "up")} down={moveTeamMember.bind(null, m.id, "down")} first={i === 0} last={i === team.length - 1} /></td>
                  <td className={td}><p className="text-ink">{m.fullName}</p><p className="text-xs text-muted">{m.position}</p></td>
                  <td className={`${td} text-right`}>
                    <div className="flex justify-end gap-2">
                      <LinkButton href={`/admin/team/${m.id}`} variant="outline">Edit</LinkButton>
                      <ConfirmDelete action={deleteTeamMember.bind(null, m.id)} title={`Delete "${m.fullName}"?`} />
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
