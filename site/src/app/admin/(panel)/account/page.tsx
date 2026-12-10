import { updateAdminEmail, updateAdminPassword } from "@/actions/account";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { PageTitle, Panel } from "@/components/admin/ui";
import { Field, Input } from "@/components/ui/input";
import { requireAdmin } from "@/lib/auth";

export default async function AccountSettingsPage() {
  const admin = await requireAdmin();

  return (
    <>
      <PageTitle title="Admin Account" subtitle="Manage the email and password used to sign in to the CMS." />

      <div className="grid max-w-3xl gap-6">
        <ActionForm action={updateAdminEmail} successMessage="Login email updated successfully." className="space-y-5">
          <Panel title="Change Login Email" className="mb-0">
            <div className="space-y-5">
              <p className="text-sm text-muted">
                Use this email address to sign in to the admin panel. Make sure you can access it.
              </p>
              <Field label="New login email">
                <Input
                  name="email"
                  type="email"
                  defaultValue={admin.email}
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </Field>
              <Field label="Current password" hint="Enter your current password to confirm the email change.">
                <Input
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                  maxLength={200}
                />
              </Field>
              <SubmitButton>Save Email</SubmitButton>
            </div>
          </Panel>
        </ActionForm>

        <ActionForm
          action={updateAdminPassword}
          successMessage="Password updated successfully."
          resetOnSuccess
          className="space-y-5"
        >
          <Panel title="Change Password" className="mb-0">
            <div className="space-y-5">
              <p className="text-sm text-muted">
                Enter your current password, then choose a new password with at least 10 characters.
              </p>
              <Field label="Current password">
                <Input
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                  maxLength={200}
                />
              </Field>
              <Field label="New password" hint="At least 10 characters.">
                <Input
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={10}
                  maxLength={200}
                />
              </Field>
              <Field label="Confirm new password">
                <Input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={10}
                  maxLength={200}
                />
              </Field>
              <SubmitButton>Save Password</SubmitButton>
            </div>
          </Panel>
        </ActionForm>
      </div>
    </>
  );
}
