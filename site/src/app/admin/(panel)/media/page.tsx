import { prisma } from "@/lib/db";
import { ConfirmDelete, ToggleSwitch } from "@/components/admin/forms";
import { Empty, LinkButton, PageTitle, Panel, td, th } from "@/components/admin/ui";
import { deleteMediaPost, toggleMediaHighlight } from "@/actions/media";
import { formatDate } from "@/lib/utils";

export default async function MediaAdmin() {
  const mediaPosts = await prisma.mediaPost.findMany({ orderBy: { publishedAt: "desc" } });

  return (
    <>
      <PageTitle
        title="Media"
        subtitle="Manage media news and announcements shown on the public site."
        action={<LinkButton href="/admin/media/new">+ New media item</LinkButton>}
      />
      <Panel title="Media items">
        {mediaPosts.length === 0 ? (
          <Empty>No media items yet.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-black/10">
                <tr>
                  <th className={th}>Highlight</th>
                  <th className={th}>Media item</th>
                  <th className={th}>Published</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {mediaPosts.map((item) => (
                  <tr key={item.id}>
                    <td className={td}>
                      <ToggleSwitch
                        checked={item.isHighlighted}
                        label={`Highlight ${item.title}`}
                        action={toggleMediaHighlight.bind(null, item.id)}
                      />
                    </td>
                    <td className={td}>
                      <p className="text-ink">{item.title}</p>
                      <p className="text-xs text-muted">/{item.slug}</p>
                    </td>
                    <td className={td}>{formatDate(item.publishedAt)}</td>
                    <td className={`${td} text-right`}>
                      <div className="flex justify-end gap-2">
                        <LinkButton href={`/admin/media/${item.id}`} variant="outline">Edit</LinkButton>
                        <ConfirmDelete
                          action={deleteMediaPost.bind(null, item.id)}
                          title={`Delete "${item.title}"?`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
