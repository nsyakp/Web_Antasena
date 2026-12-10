import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/queries";
import { ActionForm, ConfirmDelete, ImageUploadField, SubmitButton } from "@/components/admin/forms";
import { MoveButtons, PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import {
  addMarquee,
  addSocialLink,
  deleteMarquee,
  deleteSocialLink,
  moveMarquee,
  moveSocialLink,
  saveSiteSettings,
  updateMarquee,
  updateSocialLink,
} from "@/actions/settings";

export default async function HeroSettingsPage() {
  const [s, marquee, firstTeamMember, socialLinks] = await Promise.all([
    getSettings(),
    prisma.marqueeItem.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.teamMember.findFirst({ orderBy: { displayOrder: "asc" }, select: { photoUrl: true } }),
    prisma.socialLink.findMany({ orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }] }),
  ]);

  return (
    <>
      <PageTitle title="Hero, Marquee & Global Info" subtitle="Hero headline, ticker, team intros, footer contact details" />

      <ActionForm action={saveSiteSettings} successMessage="Settings saved. Site updated." className="mb-8">
        <Panel title="Brand & Hero">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Company name"><Input name="companyName" defaultValue={s.companyName} required maxLength={80} /></Field>
            <Field label="Hero headline" hint="Use Enter for a line break"><Textarea name="heroHeadline" defaultValue={s.heroHeadline} required rows={2} maxLength={160} /></Field>
            <ImageUploadField name="logoUrl" label="Logo (optional, white version recommended)" defaultValue={s.logoUrl} />
            <ImageUploadField name="heroBgImageUrl" label="Hero background" defaultValue={s.heroBgImageUrl} required />
          </div>
        </Panel>
        <Panel title="Homepage & Overview Team Intro">
          <div className="grid gap-5">
            <Field label="Heading"><Input name="teamIntroHeading" defaultValue={s.teamIntroHeading} required maxLength={160} /></Field>
            <Field label="Body"><Textarea name="teamIntroBody" defaultValue={s.teamIntroBody} required rows={5} maxLength={4000} /></Field>
          </div>
        </Panel>
        <Panel title="Our Team Page Intro">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <ImageUploadField
                name="teamPageHeroImageUrl"
                label="Our Team banner image"
                defaultValue={s.teamPageHeroImageUrl || firstTeamMember?.photoUrl || s.heroBgImageUrl}
              />
            </div>
            <Field label="Heading"><Input name="teamPageIntroHeading" defaultValue={s.teamPageIntroHeading} required maxLength={160} /></Field>
            <Field label="Body" className="md:col-span-2"><Textarea name="teamPageIntroBody" defaultValue={s.teamPageIntroBody} required rows={5} maxLength={4000} /></Field>
          </div>
        </Panel>
        <Panel title="Homepage Services Section">
          <Field label="Heading"><Input name="servicesHeading" defaultValue={s.servicesHeading} required maxLength={160} /></Field>
        </Panel>
        <Panel title="Footer & Contact Details">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Address"><Textarea name="address" defaultValue={s.address} required rows={3} /></Field>
            <div className="space-y-5">
              <Field label="Phone / WhatsApp" hint="For WhatsApp, use an international number such as +62…">
                <Input name="phone" defaultValue={s.phone} required />
              </Field>
              <Field label="Email"><Input name="email" type="email" defaultValue={s.email} required /></Field>
            </div>
            <ImageUploadField name="footerBgImageUrl" label="Footer background" defaultValue={s.footerBgImageUrl} required />
            <Field label="Copyright text" className="md:col-span-2">
              <Input name="copyrightText" defaultValue={s.copyrightText} required maxLength={300} />
            </Field>
            <Field label="Privacy Policy content" className="md:col-span-2">
              <Textarea name="privacyPolicyText" defaultValue={s.privacyPolicyText} required rows={6} maxLength={12000} />
            </Field>
          </div>
        </Panel>
        <SubmitButton>Save settings</SubmitButton>
      </ActionForm>

      <Panel title="Social Media & Footer">
        <ul className="mb-6 space-y-2">
          {socialLinks.map((social, i) => (
            <li key={social.id} className="flex flex-wrap items-center gap-2 border border-black/10 p-2">
              <MoveButtons
                up={moveSocialLink.bind(null, social.id, "up")}
                down={moveSocialLink.bind(null, social.id, "down")}
                first={i === 0}
                last={i === socialLinks.length - 1}
              />
              <ActionForm action={updateSocialLink.bind(null, social.id)} className="grid min-w-[280px] flex-1 gap-2 md:grid-cols-[120px_1fr_auto_auto]">
                <Select name="platform" defaultValue={social.platform}>
                  {["Facebook", "TikTok", "Instagram", "LinkedIn", "X", "YouTube"].map((platform) => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </Select>
                <Input name="url" defaultValue={social.url} placeholder="https://" />
                <label className="flex items-center gap-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-muted">
                  <input type="checkbox" name="isActive" defaultChecked={social.isActive} className="accent-[#eb8624]" /> Active
                </label>
                <SubmitButton variant="dark" size="sm">Save</SubmitButton>
              </ActionForm>
              <ConfirmDelete action={deleteSocialLink.bind(null, social.id)} title={`Delete ${social.platform}?`} iconOnly />
            </li>
          ))}
        </ul>
        <ActionForm action={addSocialLink} resetOnSuccess className="grid gap-2 md:grid-cols-[160px_1fr_auto_auto]">
          <Select name="platform" defaultValue="Facebook">
            {["Facebook", "TikTok", "Instagram", "LinkedIn", "X", "YouTube"].map((platform) => (
              <option key={platform} value={platform}>{platform}</option>
            ))}
          </Select>
          <Input name="url" placeholder="https://..." />
          <label className="flex items-center gap-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-muted">
            <input type="checkbox" name="isActive" defaultChecked className="accent-[#eb8624]" /> Active
          </label>
          <SubmitButton>Add social</SubmitButton>
        </ActionForm>
      </Panel>

      <Panel title="Marquee Ticker">
        <ul className="mb-6 space-y-2">
          {marquee.map((m, i) => (
            <li key={m.id} className="flex flex-wrap items-center gap-2 border border-black/10 p-2">
              <MoveButtons
                up={moveMarquee.bind(null, m.id, "up")}
                down={moveMarquee.bind(null, m.id, "down")}
                first={i === 0}
                last={i === marquee.length - 1}
              />
              <ActionForm action={updateMarquee.bind(null, m.id)} className="flex min-w-[240px] flex-1 items-center gap-2">
                <Input name="text" defaultValue={m.text} required maxLength={80} />
                <label className="flex shrink-0 items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-muted">
                  <input type="checkbox" name="isActive" defaultChecked={m.isActive} className="accent-[#eb8624]" /> Active
                </label>
                <SubmitButton variant="dark" size="sm">Save</SubmitButton>
              </ActionForm>
              <ConfirmDelete action={deleteMarquee.bind(null, m.id)} title="Delete phrase?" iconOnly />
            </li>
          ))}
        </ul>
        <ActionForm action={addMarquee} resetOnSuccess className="flex gap-2">
          <Input name="text" placeholder="New phrase, e.g. Safe Delivery" required maxLength={80} />
          <SubmitButton>Add</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
