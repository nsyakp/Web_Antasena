"use client";

import { login } from "@/actions/auth";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, Input } from "@/components/ui/input";

export function LoginForm({ from }: { from: string }) {
  return (
    <ActionForm action={login} className="space-y-4">
      <input type="hidden" name="from" value={from} />
      <Field label="Admin email">
        <Input name="email" type="email" required autoComplete="username" autoFocus />
      </Field>
      <Field label="Password">
        <Input name="password" type="password" required autoComplete="current-password" />
      </Field>
      <SubmitButton>Sign in</SubmitButton>
    </ActionForm>
  );
}
