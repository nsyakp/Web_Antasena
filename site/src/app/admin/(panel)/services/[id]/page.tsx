import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ActionForm, IconSelect, ImageUploadField, ListEditor, SubmitButton, TitleSlugFields } from "@/components/admin/forms";
import { LinkButton, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/ui/input";
import { saveService } from "@/actions/services";
import { toStringArray } from "@/lib/utils";

export default async function ServiceForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const s = isNew ? null : await prisma.service.findUnique({ where: { id } });
  if (!isNew && !s) notFound();
  const count = await prisma.service.count();

  return (
    <>
      <PageTitle title={isNew ? "New service" : `Edit: ${s!.title}`} action={<LinkButton href="/admin/services" variant="outline">← Back</LinkButton>} />
      <ActionForm action={saveService}>
        <input type="hidden" name="id" value={s?.id ?? ""} />
        <Panel title="Content">
          <div className="grid gap-5 md:grid-cols-2">
            <TitleSlugFields titleName="title" titleLabel="Title" defaultTitle={s?.title} defaultSlug={s?.slug} />
            <Field label="Short description (homepage card, 2 lines)" className="md:col-span-2">
              <Textarea name="shortDescription" defaultValue={s?.shortDescription} required rows={2} maxLength={240} />
            </Field>
            <Field label="Full content" hint="Blank line = new paragraph" className="md:col-span-2">
              <Textarea name="fullContent" defaultValue={s?.fullContent} required rows={10} />
            </Field>
          </div>
        </Panel>
        <Panel title="Appearance">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Icon"><IconSelect name="iconName" defaultValue={s?.iconName ?? "Cog"} /></Field>
            <Field label="Display order" hint="Lower = earlier"><Input name="displayOrder" type="number" min={0} defaultValue={s?.displayOrder ?? count} /></Field>
            <div className="md:col-span-2"><ImageUploadField name="heroImageUrl" label="Hero image" defaultValue={s?.heroImageUrl} required /></div>
          </div>
        </Panel>
        <Panel title="Benefits">
          <ListEditor name="benefits" initial={toStringArray(s?.benefits)} placeholder="e.g. Minimal surface disruption" />
        </Panel>
        <SubmitButton>{isNew ? "Create service" : "Save changes"}</SubmitButton>
      </ActionForm>
    </>
  );
}
