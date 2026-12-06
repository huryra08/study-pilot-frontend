"use client";

import { ProgressBar } from "@/components/common/progress-bar";
import { ErrorState } from "@/components/common/states";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { useRevisionPlan, useUpdateRevisionTask } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtMinutes } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { RevisionTask, RevisionTaskStatus } from "@/types";
import { format, isToday, isPast } from "date-fns";
import { ArrowLeft, CheckCircle2, Circle, SkipForward } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const dayKey = (d: string) => d.slice(0, 10); // dates are stored as UTC midnight

export default function RevisionPlanPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useRevisionPlan(id);
  const update = useUpdateRevisionTask();

  if (isPending) return <Skeleton className="h-96 rounded-2xl" />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  const plan = data.data;
  const tasks = plan.tasks ?? [];
  const done = plan.progress?.done ?? 0;

  const byDay = new Map<string, RevisionTask[]>();
  for (const t of tasks) byDay.set(dayKey(t.date), [...(byDay.get(dayKey(t.date)) ?? []), t]);

  const set = (task: RevisionTask, status: RevisionTaskStatus) =>
    update.mutate({ id: task.id, status }, { onError: (e) => toast.add({ title: "Could not update task", description: getErrorMessage(e), type: "error" }) });

  return (
    <>
      <Link href="/revision" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> All plans</Link>
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight"><span className="size-3 rounded-full" style={{ background: plan.subject.color }} />{plan.title}</h1>
        <div className="mt-4 max-w-md space-y-2">
          <div className="flex justify-between text-sm"><span>{done} of {tasks.length} tasks done</span><span className="text-muted-foreground">{tasks.length ? Math.round((done / tasks.length) * 100) : 0}%</span></div>
          <ProgressBar value={tasks.length ? (done / tasks.length) * 100 : 0} />
        </div>
      </div>

      <div className="space-y-5">
        {[...byDay.entries()].map(([day, list]) => {
          const date = new Date(`${day}T12:00:00`);
          return (
            <section key={day} aria-label={format(date, "EEEE, MMM d")}>
              <h2 className={cn("mb-2 text-sm font-medium", isToday(date) && "text-primary")}>
                {format(date, "EEEE, MMM d")} {isToday(date) && <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs">Today</span>}
              </h2>
              <div className="space-y-2">
                {list.map((t) => (
                  <Card key={t.id} className={cn(t.status !== "PENDING" && "opacity-70")}>
                    <CardContent className="flex items-start gap-3">
                      <button type="button" aria-label={t.status === "DONE" ? "Mark as not done" : "Mark as done"} className="mt-0.5" onClick={() => set(t, t.status === "DONE" ? "PENDING" : "DONE")}>
                        {t.status === "DONE" ? <CheckCircle2 className="size-5 text-emerald-500" /> : <Circle className={cn("size-5", isPast(date) && !isToday(date) && t.status === "PENDING" ? "text-amber-500" : "text-muted-foreground")} />}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className={cn("font-medium", t.status === "DONE" && "line-through")}>{t.topic}</p>
                        <p className="text-sm text-muted-foreground">{t.activity}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                        {fmtMinutes(t.minutes)}
                        <button type="button" aria-label={t.status === "SKIPPED" ? "Unskip" : "Skip task"} title={t.status === "SKIPPED" ? "Unskip" : "Skip"} onClick={() => set(t, t.status === "SKIPPED" ? "PENDING" : "SKIPPED")} className={cn("rounded p-1 hover:bg-muted", t.status === "SKIPPED" && "text-primary")}><SkipForward className="size-4" /></button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
