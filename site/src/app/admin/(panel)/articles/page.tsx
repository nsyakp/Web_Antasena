import { prisma } from "@/lib/db";
import { ActionForm, ConfirmDelete, SubmitButton, ToggleSwitch } from "@/components/admin/forms";
import { Empty, LinkButton, PageTitle, Panel, td, th } from "@/components/admin/ui";
import { Input } from "@/components/ui/input";
import { deleteArticle, deleteCategory, saveCategory, toggleHighlight } from "@/actions/articles";
import { formatDate } from "@/lib/utils";

export default async function ArticlesAdmin() {
  const [articles, categories] = await Promise.all([
    prisma.article.findMany({ orderBy: { publishedAt: "desc" }, include: { category: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { articles: true } } } }),
  ]);

  return (
    <>
      <PageTitle title="Articles" subtitle="Manage written articles and categories." action={<LinkButton href="/admin/articles/new">+ New article</LinkButton>} />

      <Panel title="Article list">
        {articles.length === 0 ? (
          <Empty>No articles yet.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-black/10"><tr><th className={th}>In carousel</th><th className={th}>Article</th><th className={th}>Category</th><th className={th}>Published</th><th className={th} /></tr></thead>
              <tbody className="divide-y divide-black/10">
                {articles.map((a) => (
                  <tr key={a.id}>
                    <td className={td}><ToggleSwitch checked={a.isHighlighted} label={`Highlight ${a.title}`} action={toggleHighlight.bind(null, a.id)} /></td>
                    <td className={td}><p className="text-ink">{a.title}</p><p className="text-xs text-muted">/{a.slug}</p></td>
                    <td className={td}>{a.category.name}</td>
                    <td className={td}>{formatDate(a.publishedAt)}</td>
                    <td className={`${td} text-right`}>
                      <div className="flex justify-end gap-2">
                        <LinkButton href={`/admin/articles/${a.id}`} variant="outline">Edit</LinkButton>
                        <ConfirmDelete action={deleteArticle.bind(null, a.id)} title={`Delete "${a.title}"?`} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel title="Categories">
        <ul className="mb-6 space-y-2">
          {categories.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-2 border border-black/10 p-2">
              <ActionForm action={saveCategory.bind(null, c.id)} className="flex min-w-[260px] flex-1 flex-wrap items-center gap-2">
                <Input name="name" defaultValue={c.name} required maxLength={60} className="min-w-[140px] flex-1" aria-label="Name" />
                <Input name="slug" defaultValue={c.slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*" className="min-w-[140px] flex-1" aria-label="Slug" />
                <SubmitButton variant="dark" size="sm">Save</SubmitButton>
              </ActionForm>
              <span className="text-xs text-muted">{c._count.articles} article(s)</span>
              <ConfirmDelete
                action={deleteCategory.bind(null, c.id)}
                title={`Delete "${c.name}"?`}
                disabled={c._count.articles > 0}
                iconOnly
              />
            </li>
          ))}
        </ul>
        <ActionForm action={saveCategory.bind(null, null)} resetOnSuccess className="flex flex-wrap gap-2">
          <Input name="name" placeholder="Category name" required maxLength={60} className="min-w-[140px] flex-1" />
          <Input name="slug" placeholder="category-slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" className="min-w-[140px] flex-1" />
          <SubmitButton>Add category</SubmitButton>
        </ActionForm>
        <p className="mt-2 text-xs text-muted">A category with articles cannot be deleted.</p>
      </Panel>
    </>
  );
}
