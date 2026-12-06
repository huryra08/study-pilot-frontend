"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import TablePagination from "@/components/ui/table-pagination";
import { toast } from "@/components/ui/toast";
import { useDebounce, useDeleteQuiz, useQuizzes, useSubjects } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate } from "@/lib/format";
import type { QuizListItem } from "@/types";
import { Target, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function QuizzesPage() {
  const [search, setSearch] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<QuizListItem | null>(null);
  const debounced = useDebounce(search);
  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const del = useDeleteQuiz();
  const { data, isPending, isError, error, refetch } = useQuizzes({ page, limit: 10, search: debounced || undefined, subjectId: subjectId || undefined });
  const quizzes = data?.data ?? [];

  return (
    <>
      <PageHeader title="Quizzes" description="Test yourself. Generate a new quiz from any note." actions={<Link href="/notes" className={buttonVariants({ variant: "outline" })}>Pick a note</Link>} />
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Input className="h-10" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search quizzes…" aria-label="Search quizzes" />
        <NativeSelect value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setPage(1); }} aria-label="Filter by subject">
          <option value="">All subjects</option>
          {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </NativeSelect>
      </div>

      {isPending ? <ListSkeleton /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : quizzes.length === 0 ? (
        <EmptyState icon={<Target className="size-6" />} title="No quizzes yet" description="Open a note and choose “Generate quiz”." action={<Link href="/notes" className={buttonVariants()}>Go to notes</Link>} />
      ) : (
        <div className="space-y-2">
          {quizzes.map((q) => (
            <Card key={q.id} className="transition-colors hover:bg-muted/50">
              <CardContent className="flex items-center gap-3">
                <Link href={`/quizzes/${q.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="size-3 shrink-0 rounded-full" style={{ background: q.subject.color }} aria-hidden />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{q.title}</p>
                    <p className="text-xs text-muted-foreground">{q.subject.name} · {q._count.questions} questions · {q._count.attempts} attempts · {fmtDate(q.createdAt)}</p>
                  </div>
                </Link>
                <Badge tone="primary">{q.difficulty.toLowerCase()}</Badge>
                <Button variant="ghost" size="icon-sm" aria-label={`Delete ${q.title}`} onClick={() => setToDelete(q)}><Trash2 /></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-6"><TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} /></div>

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title={`Delete "${toDelete?.title}"?`}
        description="The quiz and its attempt history are removed."
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete.id, { onSuccess: () => { toast.add({ title: "Quiz deleted", type: "success" }); setToDelete(null); }, onError: (e) => toast.add({ title: "Could not delete", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}
