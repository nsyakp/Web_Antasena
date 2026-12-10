import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ActionForm, ImageUploadField, SubmitButton, TitleSlugFields } from "@/components/admin/forms";
import { LinkButton, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/ui/input";
import { saveTeamMember } from "@/actions/team";

export default async function TeamForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const m = isNew ? null : await prisma.teamMember.findUnique({ where: { id } });
  if (!isNew && !m) notFound();

  return (
    <>
      <PageTitle title={isNew ? "New team member" : `Edit: ${m!.fullName}`} action={<LinkButton href="/admin/team" variant="outline">← Back</LinkButton>} />
      <ActionForm action={saveTeamMember}>
        <input type="hidden" name="id" value={m?.id ?? ""} />
        <Panel>
          <div className="grid gap-5 md:grid-cols-2">
            <TitleSlugFields titleName="fullName" titleLabel="Full name" defaultTitle={m?.fullName} defaultSlug={m?.slug} />
            <Field label="Position"><Input name="position" defaultValue={m?.position} required maxLength={120} /></Field>
            <Field label="LinkedIn URL (https)"><Input name="linkedinUrl" type="url" defaultValue={m?.linkedinUrl} /></Field>
            <Field label="Bio" className="md:col-span-2"><Textarea name="bio" defaultValue={m?.bio} required rows={5} maxLength={4000} /></Field>
            <Field label="Education" className="md:col-span-2"><Textarea name="education" defaultValue={m?.education} rows={3} maxLength={4000} /></Field>
            <Field label="Professional Experience" className="md:col-span-2"><Textarea name="professionalExperience" defaultValue={m?.professionalExperience} rows={5} maxLength={8000} /></Field>
            <Field label="Joined the Team"><Input name="joinedTeam" defaultValue={m?.joinedTeam} maxLength={200} /></Field>
            <div className="md:col-span-2"><ImageUploadField name="photoUrl" label="Photo" defaultValue={m?.photoUrl} required /></div>
          </div>
        </Panel>
        <SubmitButton>{isNew ? "Create member" : "Save changes"}</SubmitButton>
      </ActionForm>
    </>
  );
}
