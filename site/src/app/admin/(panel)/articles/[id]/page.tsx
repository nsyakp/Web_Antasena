import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ActionForm, ImageUploadField, SubmitButton, TitleSlugFields } from "@/components/admin/forms";
import { LinkButton, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { saveArticle } from "@/actions/articles";

export default async function ArticleForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const [a, categories] = await Promise.all([
    isNew ? null : prisma.article.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!isNew && !a) notFound();

  return (
    <>
      <PageTitle title={isNew ? "New article" : `Edit: ${a!.title}`} action={<LinkButton href="/admin/articles" variant="outline">← Back</LinkButton>} />
      {categories.length === 0 && (
        <p className="mb-6 border-l-4 border-accent bg-accent/5 p-3 text-sm text-ink">Create a category first (Articles → Categories).</p>
      )}
      <ActionForm action={saveArticle}>
        <input type="hidden" name="id" value={a?.id ?? ""} />
        <Panel title="Homepage visibility" className="border-accent/40">
          <label className="flex items-center gap-3">
            <input type="checkbox" name="isHighlighted" defaultChecked={a?.isHighlighted} className="h-5 w-5 accent-[#eb8624]" />
            <span className="text-sm uppercase tracking-[0.2em] text-ink">Show in Homepage Carousel</span>
          </label>
        </Panel>
        <Panel title="Content">
          <div className="grid gap-5 md:grid-cols-2">
            <TitleSlugFields titleName="title" titleLabel="Title" defaultTitle={a?.title} defaultSlug={a?.slug} />
            <Field label="Category">
              <Select name="categoryId" defaultValue={a?.categoryId ?? ""} required>
                <option value="" disabled>Select…</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </Field>
            <Field label="Published at"><Input name="publishedAt" type="date" required defaultValue={(a?.publishedAt ?? new Date()).toISOString().slice(0, 10)} /></Field>
            <Field label="Excerpt" className="md:col-span-2"><Textarea name="excerpt" defaultValue={a?.excerpt} required rows={3} maxLength={400} /></Field>
            <Field label="Subtitle" className="md:col-span-2"><Input name="subtitle" defaultValue={a?.subtitle} maxLength={240} /></Field>
            <Field label="Author"><Input name="author" defaultValue={a?.author} maxLength={120} /></Field>
            <Field label="Source"><Input name="source" defaultValue={a?.source} maxLength={160} /></Field>
            <Field label="Content" hint="Blank line = new paragraph" className="md:col-span-2"><Textarea name="content" defaultValue={a?.content} required rows={10} /></Field>
            <Field label="References / Closing" hint="Optional. One reference per line." className="md:col-span-2"><Textarea name="references" defaultValue={a?.references} rows={4} maxLength={4000} /></Field>
            <div className="md:col-span-2"><ImageUploadField name="thumbnailUrl" label="Thumbnail" defaultValue={a?.thumbnailUrl} required /></div>
          </div>
        </Panel>
        <SubmitButton>{isNew ? "Create article" : "Save changes"}</SubmitButton>
      </ActionForm>
    </>
  );
}
