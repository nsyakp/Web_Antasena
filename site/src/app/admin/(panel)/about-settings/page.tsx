import { getSections } from "@/lib/queries";
import { DEFAULT_SECTIONS, SECTION_DEFS } from "@/lib/about";
import { ActionForm, ImageUploadField, SubmitButton } from "@/components/admin/forms";
import { PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/ui/input";
import { saveAboutSections } from "@/actions/settings";

export default async function AboutSettingsPage() {
  const rows = await getSections(SECTION_DEFS.map((d) => d.key));
  const groups = [
    { id: "overview", title: "/about/overview" },
    { id: "mission", title: "Our Mission — 6 editable points" },
    { id: "core-values", title: "Our Core Values" },
    { id: "commitment", title: "Our Commitment" },
    { id: "culture", title: "/about/culture" },
  ] as const;

  return (
    <>
      <PageTitle title="About & Culture" subtitle="About Us, Our Vision, Our Mission, History, Core Values, Commitment, Safety Initiatives, Employee Quote banner" />
      <ActionForm action={saveAboutSections} successMessage="About & Culture saved.">
        {groups.map((g) => (
          <div key={g.id}>
            <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-muted">{g.title}</p>
            {SECTION_DEFS.filter((d) => d.group === g.id).map((d) => {
              const v = rows[d.key] ?? DEFAULT_SECTIONS[d.key];
              return (
                <Panel key={d.key} title={d.label}>
                  <div className="grid gap-5">
                    <Field label={d.titleLabel}><Input name={`${d.key}__title`} defaultValue={v.title} required maxLength={200} /></Field>
                    <Field label={d.bodyLabel} hint="Blank line = new paragraph"><Textarea name={`${d.key}__body`} defaultValue={v.body} required rows={6} maxLength={8000} /></Field>
                    {d.hasImage && <ImageUploadField name={`${d.key}__image`} label="Image" defaultValue={v.imageUrl} />}
                  </div>
                </Panel>
              );
            })}
          </div>
        ))}
        <SubmitButton>Save all sections</SubmitButton>
      </ActionForm>
    </>
  );
}
