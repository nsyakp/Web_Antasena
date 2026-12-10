import Link from "next/link";
import type { InquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ActionForm, ConfirmDelete, SubmitButton } from "@/components/admin/forms";
import { Empty, PageTitle, Panel } from "@/components/admin/ui";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { deleteDepartment, deleteInquiry, saveDepartment, setInquiryStatus } from "@/actions/inquiries";
import { cn } from "@/lib/utils";

const STATUSES: InquiryStatus[] = ["NEW", "READ", "REPLIED"];

export default async function InquiriesAdmin({ searchParams }: { searchParams: Promise<{ status?: string; department?: string }> }) {
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as InquiryStatus) ? (sp.status as InquiryStatus) : undefined;
  const department = sp.department || undefined;

  const [inquiries, departments] = await Promise.all([
    prisma.inquiry.findMany({
      where: { ...(status ? { status } : {}), ...(department ? { departmentId: department === "none" ? null : department } : {}) },
      include: { department: true },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.department.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { inquiries: true } } } }),
  ]);

  const href = (s?: string, d?: string) => {
    const q = new URLSearchParams();
    if (s) q.set("status", s);
    if (d) q.set("department", d);
    return `/admin/inquiries${q.size ? `?${q}` : ""}`;
  };
  const chip = (active: boolean) =>
    cn("border px-3 py-1.5 text-[11px] uppercase tracking-[0.2em]", active ? "border-ink bg-ink text-white" : "border-black/20 text-ink hover:border-accent hover:text-accent");

  return (
    <>
      <PageTitle title="Inquiries" subtitle="Messages from the footer contact form" />

      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Link href={href(undefined, department)} className={chip(!status)}>All status</Link>
          {STATUSES.map((s) => <Link key={s} href={href(s, department)} className={chip(status === s)}>{s}</Link>)}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={href(status)} className={chip(!department)}>All departments</Link>
          {departments.map((d) => <Link key={d.id} href={href(status, d.id)} className={chip(department === d.id)}>{d.name}</Link>)}
          <Link href={href(status, "none")} className={chip(department === "none")}>Unassigned</Link>
        </div>
      </div>

      {inquiries.length === 0 ? (
        <Empty>No inquiries match.</Empty>
      ) : (
        <ul className="mb-10 space-y-3">
          {inquiries.map((q) => (
            <li key={q.id} className={cn("border border-black/10 bg-white p-5", q.status === "NEW" && "border-l-4 border-l-accent")}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-ink">{q.senderName} <span className="text-muted">· {q.senderEmail}{q.phone && ` · ${q.phone}`}</span></p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-muted">
                    {q.department?.name ?? "Unassigned"} · {q.createdAt.toLocaleString("en-US")} · <span className={q.status === "NEW" ? "text-accent" : ""}>{q.status}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {q.status !== "READ" && (
                    <form action={setInquiryStatus.bind(null, q.id, "READ")}><Button variant="outline" size="sm" type="submit">Mark read</Button></form>
                  )}
                  {q.status !== "REPLIED" && (
                    <form action={setInquiryStatus.bind(null, q.id, "REPLIED")}><Button variant="dark" size="sm" type="submit">Mark replied</Button></form>
                  )}
                  <ConfirmDelete action={deleteInquiry.bind(null, q.id)} title="Delete this inquiry?" label="Delete" />
                </div>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink">{q.message}</p>
              <a href={`mailto:${q.senderEmail}`} className="mt-3 inline-block text-xs uppercase tracking-[0.2em] text-accent">Reply by email &gt;</a>
            </li>
          ))}
        </ul>
      )}

      <Panel title="Departments (footer dropdown)">
        <ul className="mb-6 space-y-2">
          {departments.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-2 border border-black/10 p-2">
              <ActionForm action={saveDepartment.bind(null, d.id)} className="flex min-w-[260px] flex-1 flex-wrap items-center gap-2">
                <Input name="name" defaultValue={d.name} required maxLength={80} className="min-w-[140px] flex-1" aria-label="Name" />
                <Input name="targetEmail" type="email" defaultValue={d.targetEmail} required className="min-w-[160px] flex-1" aria-label="Target email" />
                <SubmitButton variant="dark" size="sm">Save</SubmitButton>
              </ActionForm>
              <span className="text-xs text-muted">{d._count.inquiries} msg</span>
              <ConfirmDelete action={deleteDepartment.bind(null, d.id)} title={`Delete "${d.name}"?`} description="Existing inquiries are kept but become unassigned." iconOnly />
            </li>
          ))}
        </ul>
        <ActionForm action={saveDepartment.bind(null, null)} resetOnSuccess className="flex flex-wrap gap-2">
          <Input name="name" placeholder="Department name" required maxLength={80} className="min-w-[140px] flex-1" />
          <Input name="targetEmail" type="email" placeholder="target@email.com" required className="min-w-[160px] flex-1" />
          <SubmitButton>Add department</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
