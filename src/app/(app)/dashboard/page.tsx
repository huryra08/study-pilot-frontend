"use client";

import { PageHeader } from "@/components/common/page-header";
import { ProgressBar } from "@/components/common/progress-bar";
import { EmptyState, ErrorState } from "@/components/common/states";
import { StatCard } from "@/components/common/stat-card";
import { ScoreTrendChart, SubjectBarChart } from "@/components/charts/charts";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { useGetMe, useProgress, useToday, useUpdateRevisionTask } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtMinutes } from "@/lib/format";
import { Award, BookOpen, CheckCircle2, Circle, FileText, Flame, Layers, Target } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const me = useGetMe().data?.data;
  const progress = useProgress();
  const today = useToday();
  const updateTask = useUpdateRevisionTask();
  const p = progress.data?.data;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  if (progress.isError) return <ErrorState error={progress.error} onRetry={() => progress.refetch()} />;

  return (
    <>
      <PageHeader
        title={`${greeting}${me ? `, ${me.name.split(" ")[0]}` : ""}`}
        description="Here is where your studying stands today."
        actions={
          <Link href="/notes" className={buttonVariants()}>
            <FileText /> Add notes
          </Link>
        }
      />

      {progress.isPending || !p ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Study streak" value={`${p.streakDays} day${p.streakDays === 1 ? "" : "s"}`} icon={<Flame className="size-5" />} hint="Quizzes or flashcard reviews" />
            <StatCard label="Average quiz score" value={p.totals.quizAttempts ? `${p.averageScore}%` : "—"} icon={<Target className="size-5" />} hint={`${p.totals.quizAttempts} attempts`} />
            <StatCard label="Cards due now" value={p.totals.dueFlashcards} icon={<Layers className="size-5" />} hint={`${p.totals.masteredCards} mastered`} />
            <StatCard label="Notes" value={p.totals.notes} icon={<BookOpen className="size-5" />} hint={`${p.totals.subjects} subjects`} />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Quiz score trend</CardTitle>
                <CardDescription>Your last 10 quiz attempts</CardDescription>
              </CardHeader>
              <CardContent>
                {p.scoreTrend.length ? (
                  <ScoreTrendChart data={p.scoreTrend} />
                ) : (
                  <EmptyState
                    icon={<Award className="size-6" />}
                    title="No quiz attempts yet"
                    description="Generate a quiz from a note and your scores will show up here."
                    action={
                      <Link href="/quizzes" className={buttonVariants({ variant: "outline" })}>
                        Go to quizzes
                      </Link>
                    }
                  />
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today</CardTitle>
                <CardDescription>Revision tasks and reviews</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {today.isPending ? (
                  <Skeleton className="h-24 rounded-xl" />
                ) : today.data?.data.tasks.length ? (
                  today.data.data.tasks.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors hover:bg-muted"
                      onClick={() =>
                        updateTask.mutate(
                          { id: t.id, status: t.status === "DONE" ? "PENDING" : "DONE" },
                          { onError: (e) => toast.add({ title: "Could not update task", description: getErrorMessage(e), type: "error" }) },
                        )
                      }
                    >
                      {t.status === "DONE" ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" /> : <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
                      <span className="min-w-0">
                        <span className={`block text-sm font-medium ${t.status === "DONE" ? "line-through opacity-60" : ""}`}>{t.topic}</span>
                        <span className="block text-xs text-muted-foreground">
                          {t.plan.subject.name} · {fmtMinutes(t.minutes)}
                        </span>
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No revision tasks today.</p>
                )}
                {!!today.data?.data.dueFlashcards && (
                  <Link href="/flashcards/study" className={buttonVariants({ className: "w-full" })}>
                    <Layers /> Review {today.data.data.dueFlashcards} due cards
                  </Link>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance by subject</CardTitle>
                <CardDescription>Average quiz score</CardDescription>
              </CardHeader>
              <CardContent>
                {p.subjectPerformance.length ? (
                  <SubjectBarChart data={p.subjectPerformance} />
                ) : (
                  <p className="py-10 text-center text-sm text-muted-foreground">Take a quiz to see subject performance.</p>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Revision progress</CardTitle>
                <CardDescription>Tasks completed across all plans</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {p.revision.total ? (
                  <>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-semibold tabular-nums">
                        {p.revision.done}/{p.revision.total}
                      </span>
                      <span className="text-sm text-muted-foreground">{Math.round((p.revision.done / p.revision.total) * 100)}% done</span>
                    </div>
                    <ProgressBar value={(p.revision.done / p.revision.total) * 100} />
                  </>
                ) : (
                  <EmptyState title="No revision plan yet" description="Tell us your exam date and we will plan the days for you." action={<Link href="/revision" className={buttonVariants({ variant: "outline" })}>Create a plan</Link>} />
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
