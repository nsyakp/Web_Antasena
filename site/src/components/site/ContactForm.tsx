"use client";

import { useActionState, useState } from "react";
import { submitInquiry } from "@/actions/inquiries";
import type { FormState } from "@/lib/action-utils";

type ContactDetails = {
  name: string;
  email: string;
  phone: string;
  department: string;
  message: string;
};

const field =
  "w-full rounded-none border-0 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline focus:outline-2 focus:outline-accent";

export function ContactForm({
  departments,
  phone,
  email,
}: {
  departments: { id: string; name: string }[];
  phone?: string | null;
  email?: string | null;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitInquiry, {});
  const [submitted, setSubmitted] = useState<ContactDetails | null>(null);
  const submittedMessage = submitted
    ? [
        `Name: ${submitted.name}`,
        `Email: ${submitted.email}`,
        `Phone: ${submitted.phone || "-"}`,
        `Department: ${submitted.department}`,
        `Message: ${submitted.message}`,
      ].join("\n")
    : "";
  const digits = typeof phone === "string" ? phone.replace(/\D/g, "") : "";
  const whatsappNumber = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const recipientEmail = typeof email === "string" ? email.trim() : "";
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(submittedMessage)}`
    : "";
  const emailUrl = submitted && recipientEmail
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(`Website inquiry from ${submitted.name}`)}&body=${encodeURIComponent(submittedMessage)}`
    : "";

  if (state.ok) {
    return (
      <div className="border border-white/30 p-8 text-white">
        <p className="text-2xl font-light">Thank you.</p>
        <p className="mt-2 text-sm text-white/70">Your inquiry has been saved. Choose how you would like to send it:</p>
        {submitted && (
          <div className="mt-6 flex flex-wrap gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-accent bg-accent px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-transparent hover:text-white"
              >
                Continue via WhatsApp
              </a>
            )}
            {emailUrl && (
              <a
                href={emailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/70 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-ink"
              >
                Continue via Email
              </a>
            )}
          </div>
        )}
        {submitted && !whatsappUrl && (
          <p className="mt-4 text-xs text-white/60">WhatsApp is unavailable until a phone number is set in CMS settings.</p>
        )}
        {submitted && !emailUrl && (
          <p className="mt-2 text-xs text-white/60">Email is unavailable until an email address is set in CMS settings.</p>
        )}
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const departmentId = String(formData.get("departmentId") ?? "");
        setSubmitted({
          name: String(formData.get("senderName") ?? ""),
          email: String(formData.get("senderEmail") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          department: departments.find((department) => department.id === departmentId)?.name ?? "Not specified",
          message: String(formData.get("message") ?? ""),
        });
      }}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input name="senderName" required maxLength={120} placeholder="Name" aria-label="Name" className={field} />
      <input name="senderEmail" type="email" required maxLength={200} placeholder="Email*" aria-label="Email" className={field} />
      <input name="phone" maxLength={40} placeholder="Phone" aria-label="Phone" className={field} />
      <select name="departmentId" aria-label="Department" defaultValue="" className={`${field} appearance-none`}>
        <option value="">Department</option>
        {departments.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
      <textarea name="message" required minLength={5} maxLength={4000} rows={4} placeholder="Message" aria-label="Message" className={`${field} sm:col-span-2`} />
      {state.error && (
        <p className="text-sm text-white sm:col-span-2" role="alert">
          {state.fieldErrors ? Object.values(state.fieldErrors).flat().filter(Boolean).join(" · ") : state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 text-left text-3xl font-light text-white transition-opacity hover:opacity-70 disabled:opacity-40 sm:col-span-2 md:text-4xl"
      >
        {pending ? "Sending…" : <>Let&apos;s Talk <span className="text-accent">&gt;</span></>}
      </button>
    </form>
  );
}
