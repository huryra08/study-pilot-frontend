"use client";

import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Badge } from "@/components/common/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFlashcards, useNotes, useQuizzes, useSubject } from "@/hooks";
import { fmtDate } from "@/lib/format";
import { ArrowLeft, FileText, Layers, Target } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function SubjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const subject = useSubject(id);
  const notes = useNotes({ subjectId: id, limit: 50 });
  const quizzes = useQuizzes({ subjectId: id, limit: 50 });
  const cards = useFlashcards({ subjectId: id, limit: 1 });

  if (subject.isError) return <ErrorState error={subject.error} onRetry={() => subject.refetch()} />;
  const s = subject.data?.data;

  return (
    <>
      <Link href="/subjects" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All subjects
      </Link>
      <PageHeader
        title={s?.name ?? "Loading…"}
        description={s?.description ?? undefined}
        actions={
          <>
            <Link href={`/flashcards?subjectId=${id}`} className={buttonVariants({ variant: "outline" })}>
              <Layers /> {cards.data?.meta?.total ?? 0} flashcards
            </Link>
            <Link href={`/notes?subjectId=${id}`} className={buttonVariants()}>
              <FileText /> Add note
            </Link>
          </>
        }
      />

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-medium">Notes</h2>
        {notes.isPending ? (
          <ListSkeleton rows={3} />
        ) : notes.data?.data.length ? (
          <div className="space-y-2">
            {notes.data.data.map((n) => (
              <Link key={n.id} href={`/notes/${n.id}`}>
                <Card className="transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.wordCount} words · {fmtDate(n.createdAt)}</p>
                    </div>
                    <Badge>{n.sourceType}</Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="No notes in this subject yet" description="Upload a PDF or paste text to get started." />
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">Quizzes</h2>
        {quizzes.data?.data.length ? (
          <div className="space-y-2">
            {quizzes.data.data.map((q) => (
              <Link key={q.id} href={`/quizzes/${q.id}`}>
                <Card className="transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Target className="size-5 text-primary" />
                      <div>
                        <p className="font-medium">{q.title}</p>
                        <p className="text-xs text-muted-foreground">{q._count.questions} questions · {q._count.attempts} attempts</p>
                      </div>
                    </div>
                    <Badge tone="primary">{q.difficulty.toLowerCase()}</Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No quizzes yet. Generate one from any note.</p>
        )}
      </section>
    </>
  );
}
