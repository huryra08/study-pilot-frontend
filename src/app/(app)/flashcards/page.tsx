"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { TextareaField } from "@/components/common/form-fields";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import TablePagination from "@/components/ui/table-pagination";
import { toast } from "@/components/ui/toast";
import { SelectField } from "@/components/common/form-fields";
import {
  useCreateFlashcard,
  useDebounce,
  useDeleteFlashcard,
  useFlashcards,
  useSubjects,
  useUpdateFlashcard,
} from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate } from "@/lib/format";
import type { Flashcard } from "@/types";
import { flashcardSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import { Layers, Pencil, Play, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function CardDialog({ card, defaultSubjectId, onClose }: { card?: Flashcard; defaultSubjectId?: string; onClose: () => void }) {
  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const create = useCreateFlashcard();
  const update = useUpdateFlashcard();
  const pending = create.isPending || update.isPending;

  const form = useForm({
    defaultValues: { subjectId: card?.subjectId ?? defaultSubjectId ?? "", front: card?.front ?? "", back: card?.back ?? "" },
    validators: { onSubmit: flashcardSchema.extend({ subjectId: flashcardSchema.shape.front.min(1, "Choose a subject") }) },
    onSubmit: ({ value }) => {
      const cb = {
        onSuccess: () => { toast.add({ title: card ? "Card updated" : "Card created", type: "success" }); onClose(); },
        onError: (e: unknown) => toast.add({ title: "Could not save card", description: getErrorMessage(e), type: "error" }),
      };
      if (card) update.mutate({ id: card.id, front: value.front, back: value.back }, cb);
      else create.mutate(value, cb);
    },
  });

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader><DialogTitle>{card ? "Edit flashcard" : "New flashcard"}</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }} noValidate>
          <FieldGroup>
            {!card && (
              <form.Field name="subjectId">
                {(f) => (
                  <SelectField field={f} label="Subject">
                    <option value="" disabled>Choose a subject…</option>
                    {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </SelectField>
                )}
              </form.Field>
            )}
            <form.Field name="front">{(f) => <TextareaField field={f} label="Question (front)" rows={2} />}</form.Field>
            <form.Field name="back">{(f) => <TextareaField field={f} label="Answer (back)" rows={3} />}</form.Field>
            <Button type="submit" disabled={pending}>{pending && <Spinner />} Save</Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FlashcardsList() {
  const params = useSearchParams();
  const [subjectId, setSubjectId] = useState(params.get("subjectId") ?? "");
  const noteId = params.get("noteId") ?? undefined;
  const [due, setDue] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<{ open: boolean; card?: Flashcard }>({ open: false });
  const [toDelete, setToDelete] = useState<Flashcard | null>(null);
  const debounced = useDebounce(search);

  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const del = useDeleteFlashcard();
  const { data, isPending, isError, error, refetch } = useFlashcards({
    page, limit: 12, subjectId: subjectId || undefined, noteId, due: due ? "true" : undefined, search: debounced || undefined,
  });
  const cards = data?.data ?? [];
  const studyHref = `/flashcards/study${subjectId ? `?subjectId=${subjectId}` : ""}`;

  return (
    <>
      <PageHeader
        title="Flashcards"
        description="Review with spaced repetition. Cards you miss come back sooner."
        actions={
          <>
            <Link href={studyHref} className={buttonVariants({ variant: "outline" })}><Play /> Study due cards</Link>
            <Button onClick={() => setDialog({ open: true })}><Plus /> New card</Button>
          </>
        }
      />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Input className="h-10" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search cards…" aria-label="Search flashcards" />
        <NativeSelect value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setPage(1); }} aria-label="Filter by subject">
          <option value="">All subjects</option>
          {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </NativeSelect>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={due} onChange={(e) => { setDue(e.target.checked); setPage(1); }} />
          Due for review only
        </label>
      </div>

      {isPending ? (
        <ListSkeleton />
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : cards.length === 0 ? (
        <EmptyState
          icon={<Layers className="size-6" />}
          title={debounced || subjectId || due ? "No cards match" : "No flashcards yet"}
          description="Generate them from a note, or add your own."
          action={<Button onClick={() => setDialog({ open: true })}><Plus /> New card</Button>}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((c) => (
            <Card key={c.id}>
              <CardContent className="flex h-full flex-col gap-3">
                <p className="font-medium">{c.front}</p>
                <p className="text-sm text-muted-foreground">{c.back}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="primary">Box {c.box}/5</Badge>
                    <span className="text-xs text-muted-foreground">next {fmtDate(c.nextReviewAt)}</span>
                    {c.isAiGenerated && <Badge tone="outline">AI</Badge>}
                  </div>
                  <div className="flex">
                    <Button variant="ghost" size="icon-sm" aria-label="Edit card" onClick={() => setDialog({ open: true, card: c })}><Pencil /></Button>
                    <Button variant="ghost" size="icon-sm" aria-label="Delete card" onClick={() => setToDelete(c)}><Trash2 /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-6"><TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} /></div>

      {dialog.open && <CardDialog card={dialog.card} defaultSubjectId={subjectId || undefined} onClose={() => setDialog({ open: false })} />}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this flashcard?"
        description="This cannot be undone."
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete.id, { onSuccess: () => { toast.add({ title: "Card deleted", type: "success" }); setToDelete(null); }, onError: (e) => toast.add({ title: "Could not delete", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}

export default function FlashcardsPage() {
  return <Suspense><FlashcardsList /></Suspense>;
}
