"use client";

import { PageHeader } from "@/components/common/page-header";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/common/states";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import SubjectDialog from "@/components/study/subject-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { useDebounce, useDeleteSubject, useSubjects } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import type { Subject } from "@/types";
import { BookOpen, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SubjectsPage() {
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search);
  const { data, isPending, isError, error, refetch } = useSubjects({ search: debounced || undefined, limit: 50, sortBy: "name", sortOrder: "asc" });
  const del = useDeleteSubject();

  const [dialog, setDialog] = useState<{ open: boolean; subject?: Subject }>({ open: false });
  const [toDelete, setToDelete] = useState<Subject | null>(null);
  const subjects = data?.data ?? [];

  return (
    <>
      <PageHeader
        title="Subjects"
        description="Organise your notes, flashcards and quizzes by subject."
        actions={
          <Button onClick={() => setDialog({ open: true })}>
            <Plus /> New subject
          </Button>
        }
      />
      <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search subjects…" aria-label="Search subjects" className="mb-5 h-10 max-w-sm" />

      {isPending ? (
        <CardGridSkeleton />
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : subjects.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="size-6" />}
          title={debounced ? "No subjects match your search" : "Create your first subject"}
          description={debounced ? undefined : "A subject is a course or topic, like Biology or Calculus."}
          action={!debounced && <Button onClick={() => setDialog({ open: true })}><Plus /> New subject</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((s) => (
            <Card key={s.id} className="group relative overflow-hidden transition-shadow hover:shadow-md">
              <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: s.color }} />
              <CardContent className="pt-3">
                <Link href={`/subjects/${s.id}`} className="block after:absolute after:inset-0">
                  <h3 className="text-lg font-medium">{s.name}</h3>
                  <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted-foreground">{s.description || "No description"}</p>
                </Link>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    {s._count?.notes ?? 0} notes · {s._count?.flashcards ?? 0} cards · {s._count?.quizzes ?? 0} quizzes
                  </p>
                  <div className="relative z-10 flex gap-1">
                    <Button variant="ghost" size="icon-sm" aria-label={`Edit ${s.name}`} onClick={() => setDialog({ open: true, subject: s })}>
                      <Pencil />
                    </Button>
                    <Button variant="ghost" size="icon-sm" aria-label={`Delete ${s.name}`} onClick={() => setToDelete(s)}>
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {dialog.open && <SubjectDialog key={dialog.subject?.id ?? "new"} open onOpenChange={(o) => !o && setDialog({ open: false })} subject={dialog.subject} />}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title={`Delete "${toDelete?.name}"?`}
        description="This also deletes its notes, flashcards, quizzes and revision plans. This cannot be undone."
        pending={del.isPending}
        onConfirm={() =>
          toDelete &&
          del.mutate(toDelete.id, {
            onSuccess: () => {
              toast.add({ title: "Subject deleted", type: "success" });
              setToDelete(null);
            },
            onError: (e) => toast.add({ title: "Could not delete", description: getErrorMessage(e), type: "error" }),
          })
        }
      />
    </>
  );
}
