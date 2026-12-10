import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ActionForm, GalleryEditor, ImageUploadField, SubmitButton, TitleSlugFields } from "@/components/admin/forms";
import { LinkButton, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { saveProject } from "@/actions/projects";
import { MAX_FEATURED } from "@/lib/action-utils";
import { toStringArray } from "@/lib/utils";

export default async function ProjectForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const [p, services, featuredOthers] = await Promise.all([
    isNew ? null : prisma.project.findUnique({ where: { id } }),
    prisma.service.findMany({ orderBy: { displayOrder: "asc" }, select: { id: true, title: true } }),
    prisma.project.count({ where: { isFeatured: true, ...(isNew ? {} : { id: { not: id } }) } }),
  ]);
  if (!isNew && !p) notFound();
  const slotsFull = featuredOthers >= MAX_FEATURED;

  return (
    <>
      <PageTitle title={isNew ? "New project" : `Edit: ${p!.title}`} action={<LinkButton href="/admin/projects" variant="outline">← Back</LinkButton>} />
      <ActionForm action={saveProject}>
        <input type="hidden" name="id" value={p?.id ?? ""} />

        <Panel title="Homepage visibility" className="border-accent/40">
          <label className="flex items-start gap-3">
            <input type="checkbox" name="isFeatured" defaultChecked={p?.isFeatured} disabled={slotsFull && !p?.isFeatured} className="mt-1 h-5 w-5 accent-[#eb8624]" />
            <span>
              <span className="block text-sm uppercase tracking-[0.2em] text-ink">Show on Homepage (Featured)</span>
              <span className="mt-1 block text-xs text-muted">
                Slots used by other projects: {featuredOthers}/{MAX_FEATURED}
                {slotsFull && !p?.isFeatured ? " — full. Unfeature another project first." : ""}
              </span>
            </span>
          </label>
        </Panel>

        <Panel title="Details">
          <div className="grid gap-5 md:grid-cols-2">
            <TitleSlugFields titleName="title" titleLabel="Title" defaultTitle={p?.title} defaultSlug={p?.slug} />
            <Field label="Service">
              <Select name="serviceId" defaultValue={p?.serviceId ?? ""} required>
                <option value="" disabled>Select a service…</option>
                {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </Select>
            </Field>
            <Field label="Category label (vertical tag)"><Input name="categoryLabel" defaultValue={p?.categoryLabel} required maxLength={40} placeholder="HDD" /></Field>
            <Field label="Location"><Input name="location" defaultValue={p?.location} maxLength={120} /></Field>
            <Field label="Client"><Input name="clientName" defaultValue={p?.clientName} maxLength={120} /></Field>
            <Field label="Client type">
              <Select name="clientType" defaultValue={p?.clientType ?? ""}>
                <option value="">Uncategorized</option>
                <option value="contractors">Contractors</option>
                <option value="international">International</option>
                <option value="owners">Owners</option>
                <option value="government">Government</option>
              </Select>
            </Field>
            <Field label="Completion date"><Input name="completionDate" type="date" defaultValue={p?.completionDate?.toISOString().slice(0, 10)} /></Field>
            <Field label="Summary (shown on hover)" className="md:col-span-2"><Textarea name="summary" defaultValue={p?.summary} required rows={3} maxLength={300} /></Field>
            <Field label="Description" hint="Blank line = new paragraph" className="md:col-span-2"><Textarea name="description" defaultValue={p?.description} required rows={8} /></Field>
          </div>
        </Panel>

        <Panel title="Images">
          <div className="space-y-5">
            <ImageUploadField name="coverImageUrl" label="Cover image (tall crop works best)" defaultValue={p?.coverImageUrl} required />
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted">Gallery</p>
              <GalleryEditor name="galleryImages" initial={toStringArray(p?.galleryImages)} />
            </div>
          </div>
        </Panel>
        <SubmitButton>{isNew ? "Create project" : "Save changes"}</SubmitButton>
      </ActionForm>
    </>
  );
}
