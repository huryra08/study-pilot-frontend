"use client";

import { SelectField, TextField } from "@/components/common/form-fields";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useCreateRevisionPlan, useDeleteRevisionPlan, useRevisionPlans, useSubjects } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate } from "@/lib/format";
import type { RevisionPlan } from "@/types";
import { revisionSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import { addDays, format } from "date-fns";
import { CalendarCheck, Plus, Sparkles, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function CreateDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const create = useCreateRevisionPlan();
  const tomorrow = format(addDays(new Date(), 1), "yyyy-MM-dd");
  const max = format(addDays(new Date(), 90), "yyyy-MM-dd");

  const form = useForm({
    defaultValues: { subjectId: "", examDate: "", hoursPerDay: 2 },
    validators: { onSubmit: revisionSchema },
    onSubmit: ({ value }) =>
      create.mutate(value, {
        onSuccess: (r) => { toast.add({ title: "Plan ready", description: "Your day-by-day schedule is set.", type: "success" }); onClose(); router.push(`/revision/${r.data.id}`); },
        onError: (e) => toast.add({ title: "Could not create plan", description: getErrorMessage(e), type: "error" }),
      }),
  });

  return (
    <Dialog open onOpenChange={(o) => !o && !create.isPending && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New revision plan</DialogTitle>
          <DialogDescription>We use the notes in the subject to build a spaced-repetition schedule up to your exam.</DialogDescription>
        </DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }} noValidate>
          <FieldGroup>
            <form.Field name="subjectId">
              {(f) => (
                <SelectField field={f} label="Subject">
                  <option value="" disabled>Choose a subject…</option>
                  {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name} ({s._count?.notes ?? 0} notes)</option>)}
                </SelectField>
              )}
            </form.Field>
            <form.Field name="examDate">{(f) => <TextField field={f} label="Exam date" type="date" min={tomorrow} max={max} description="Within the next 90 days." />}</form.Field>
            <form.Field name="hoursPerDay">{(f) => <TextField field={f} label="Study hours per day" type="number" step="0.5" min={0.5} max={12} />}</form.Field>
            <Button type="submit" disabled={create.isPending}>
              {create.isPending ? <><Spinner /> Planning your days… (up to 30s)</> : <><Sparkles /> Generate plan</>}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function RevisionPage() {
  const { data, isPending, isError, error, refetch } = useRevisionPlans();
  const del = useDeleteRevisionPlan();
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<RevisionPlan | null>(null);
  const plans = data?.data ?? [];

  return (
    <>
      <PageHeader title="Revision planner" description="A realistic day-by-day plan that ends the day before your exam." actions={<Button onClick={() => setCreating(true)}><Plus /> New plan</Button>} />
      {isPending ? <ListSkeleton rows={3} /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : plans.length === 0 ? (
        <EmptyState icon={<CalendarCheck className="size-6" />} title="No revision plans yet" description="Add notes to a subject, then tell us when your exam is." action={<Button onClick={() => setCreating(true)}><Plus /> New plan</Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map((p) => (
            <Card key={p.id} className="relative transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: p.subject.color }} />{p.subject.name}</CardTitle>
                <CardDescription>Exam on {fmtDate(p.examDate)} · {p.hoursPerDay}h/day</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{p._count?.tasks ?? 0} study tasks</p>
                <div className="flex items-center justify-between">
                  <Link href={`/revision/${p.id}`} className="text-sm font-medium text-primary after:absolute after:inset-0 hover:underline">Open plan</Link>
                  <Button className="relative z-10" variant="ghost" size="icon-sm" aria-label="Delete plan" onClick={() => setToDelete(p)}><Trash2 /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {creating && <CreateDialog onClose={() => setCreating(false)} />}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this plan?"
        description="All its tasks are removed."
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete.id, { onSuccess: () => { toast.add({ title: "Plan deleted", type: "success" }); setToDelete(null); }, onError: (e) => toast.add({ title: "Could not delete", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}
