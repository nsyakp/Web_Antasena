import { prisma } from "@/lib/db";
import { ActionForm, ConfirmDelete, SubmitButton } from "@/components/admin/forms";
import { MoveButtons, PageTitle, Panel } from "@/components/admin/ui";
import { Input } from "@/components/ui/input";
import { addMetric, deleteMetric, moveMetric, updateMetric } from "@/actions/metrics";

export default async function MetricsAdmin() {
  const metrics = await prisma.companyMetric.findMany({ orderBy: { displayOrder: "asc" } });
  return (
    <>
      <PageTitle title="Metrics" subtitle="Statistics on the full-width red banner" />
      <Panel title="Current metrics">
        <ul className="space-y-2">
          {metrics.map((m, i) => (
            <li key={m.id} className="flex flex-wrap items-center gap-2 border border-black/10 p-2">
              <MoveButtons up={moveMetric.bind(null, m.id, "up")} down={moveMetric.bind(null, m.id, "down")} first={i === 0} last={i === metrics.length - 1} />
              <ActionForm action={updateMetric.bind(null, m.id)} className="flex min-w-[280px] flex-1 flex-wrap items-center gap-2">
                <Input name="valueNumber" type="number" min={0} defaultValue={m.valueNumber} required className="w-28" aria-label="Value" />
                <Input name="suffix" defaultValue={m.suffix} maxLength={10} placeholder="+ / %" className="w-20" aria-label="Suffix" />
                <Input name="label" defaultValue={m.label} required maxLength={60} className="min-w-[160px] flex-1" aria-label="Label" />
                <SubmitButton variant="dark" size="sm">Save</SubmitButton>
              </ActionForm>
              <ConfirmDelete action={deleteMetric.bind(null, m.id)} title={`Delete "${m.label}"?`} iconOnly />
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Add metric">
        <ActionForm action={addMetric} resetOnSuccess className="flex flex-wrap items-center gap-2">
          <Input name="valueNumber" type="number" min={0} placeholder="Value" required className="w-28" />
          <Input name="suffix" maxLength={10} placeholder="Suffix" className="w-20" />
          <Input name="label" placeholder="Label" required maxLength={60} className="min-w-[160px] flex-1" />
          <SubmitButton>Add</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  );
}
