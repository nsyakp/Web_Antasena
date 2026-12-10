import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ActionForm, ImageUploadField, SubmitButton, TitleSlugFields } from "@/components/admin/forms";
import { LinkButton, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/ui/input";
import { saveMediaPost } from "@/actions/media";

export default async function MediaPostForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const mediaPost = isNew ? null : await prisma.mediaPost.findUnique({ where: { id } });
  if (!isNew && !mediaPost) notFound();

  return (
    <>
      <PageTitle
        title={isNew ? "New media item" : `Edit: ${mediaPost!.title}`}
        action={<LinkButton href="/admin/media" variant="outline">← Back</LinkButton>}
      />
      <ActionForm action={saveMediaPost}>
        <input type="hidden" name="id" value={mediaPost?.id ?? ""} />
        <Panel title="Media Highlights" className="border-accent/40">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isHighlighted"
              defaultChecked={mediaPost?.isHighlighted}
              className="h-5 w-5 accent-[#eb8624]"
            />
            <span className="text-sm uppercase tracking-[0.2em] text-ink">Show in Media Highlights</span>
          </label>
        </Panel>
        <Panel title="Content">
          <div className="grid gap-5 md:grid-cols-2">
            <TitleSlugFields
              titleName="title"
              titleLabel="Title"
              defaultTitle={mediaPost?.title}
              defaultSlug={mediaPost?.slug}
            />
            <Field label="Published at">
              <Input
                name="publishedAt"
                type="date"
                required
                defaultValue={(mediaPost?.publishedAt ?? new Date()).toISOString().slice(0, 10)}
              />
            </Field>
            <Field label="Short summary" className="md:col-span-2">
              <Textarea name="excerpt" defaultValue={mediaPost?.excerpt} required rows={3} maxLength={400} />
            </Field>
            <Field label="Full content" hint="Blank line = new paragraph" className="md:col-span-2">
              <Textarea name="content" defaultValue={mediaPost?.content} required rows={10} />
            </Field>
            <div className="md:col-span-2">
              <ImageUploadField
                name="thumbnailUrl"
                label="Main image"
                defaultValue={mediaPost?.thumbnailUrl}
                required
              />
            </div>
          </div>
        </Panel>
        <SubmitButton>{isNew ? "Create media item" : "Save changes"}</SubmitButton>
      </ActionForm>
    </>
  );
}
