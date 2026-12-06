"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { NativeSelect } from "@/components/common/native-select";
import { ErrorState } from "@/components/common/states";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import {
  useDeleteNote,
  useGenerateFlashcards,
  useGenerateQuiz,
  useGenerateSummary,
  useNote,
  useSummaries,
  useUpdateNote,
} from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate, fmtRelative } from "@/lib/format";
import type { Difficulty } from "@/types";
import { ArrowLeft, Layers, MessageSquare, Pencil, Pin, PinOff, Sparkles, Target, Trash2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const fail = (title: string) => (e: unknown) => toast.add({ title, description: getErrorMessage(e), type: "error" });

export default function NoteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const note = useNote(id);
  const summaries = useSummaries(id);
  const update = useUpdateNote();
  const del = useDeleteNote();
  const genSummary = useGenerateSummary();
  const genCards = useGenerateFlashcards();
  const genQuiz = useGenerateQuiz();

  const [style, setStyle] = useState("concise");
  const [cardCount, setCardCount] = useState(10);
  const [quizCount, setQuizCount] = useState(8);
  const [difficulty, setDifficulty] = useState<Difficulty>("MEDIUM");
  const [showDelete, setShowDelete] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: "", content: "" });
  const [expanded, setExpanded] = useState(false);

  if (note.isError) return <ErrorState error={note.error} onRetry={() => note.refetch()} />;
  if (note.isPending) return <Skeleton className="h-96 rounded-2xl" />;
  const n = note.data.data;
  const busy = genSummary.isPending || genCards.isPending || genQuiz.isPending;

  return (
    <>
      <Link href="/notes" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All notes
      </Link>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight break-words">{n.title}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="size-2.5 rounded-full" style={{ background: n.subject.color }} />
            {n.subject.name} · {n.wordCount.toLocaleString()} words · added {fmtDate(n.createdAt)}
            <Badge>{n.sourceType}</Badge>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/chat?noteId=${n.id}`} className={buttonVariants({ variant: "outline" })}>
            <MessageSquare /> Chat
          </Link>
          <Button variant="outline" size="icon" aria-label={n.isPinned ? "Unpin" : "Pin"} onClick={() => update.mutate({ id: n.id, isPinned: !n.isPinned }, { onError: fail("Could not update") })}>
            {n.isPinned ? <PinOff /> : <Pin />}
          </Button>
          <Button variant="outline" size="icon" aria-label="Edit note" onClick={() => { setDraft({ title: n.title, content: n.content }); setEditing(true); }}>
            <Pencil />
          </Button>
          <Button variant="outline" size="icon" aria-label="Delete note" onClick={() => setShowDelete(true)}>
            <Trash2 />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>AI summary</CardTitle>
                <CardDescription>A short version with the key points.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <NativeSelect className="w-40" value={style} onChange={(e) => setStyle(e.target.value)} aria-label="Summary style">
                  <option value="concise">Concise</option>
                  <option value="detailed">Detailed</option>
                  <option value="bullet">Bullet points</option>
                  <option value="eli5">Explain simply</option>
                </NativeSelect>
                <Button
                  disabled={busy}
                  onClick={() => genSummary.mutate({ noteId: n.id, style }, { onSuccess: () => toast.add({ title: "Summary ready", type: "success" }), onError: fail("Could not summarise") })}
                >
                  {genSummary.isPending ? <><Spinner /> Summarising…</> : <><Sparkles /> Generate summary</>}
                </Button>
              </div>
              {summaries.data?.data.length ? (
                summaries.data.data.map((s, i) => (
                  <div key={s.id} className={`rounded-xl border p-4 ${i === 0 ? "bg-primary/5" : ""}`}>
                    <p className="mb-2 text-xs text-muted-foreground">{s.style} · {fmtRelative(s.createdAt)}</p>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{s.content}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                      {s.keyPoints.map((k) => <li key={k}>{k}</li>)}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No summaries yet.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Note text</CardTitle>
              <CardDescription>The text extracted from your upload.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className={`text-sm leading-relaxed whitespace-pre-wrap ${expanded ? "" : "line-clamp-[12]"}`}>{n.content}</p>
              {n.content.length > 800 && (
                <Button variant="link" className="mt-2 px-0" onClick={() => setExpanded((e) => !e)}>
                  {expanded ? "Show less" : "Show all"}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layers className="size-4" /> Flashcards</CardTitle>
              <CardDescription>{n._count.flashcards} from this note</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label className="block text-sm">
                How many cards
                <NativeSelect className="mt-1" value={cardCount} onChange={(e) => setCardCount(Number(e.target.value))}>
                  {[5, 10, 15, 20, 30].map((c) => <option key={c} value={c}>{c}</option>)}
                </NativeSelect>
              </label>
              <Button
                className="w-full"
                disabled={busy}
                onClick={() =>
                  genCards.mutate({ noteId: n.id, count: cardCount }, {
                    onSuccess: (r) => toast.add({ title: `${r.data.length} flashcards created`, type: "success" }),
                    onError: fail("Could not create flashcards"),
                  })
                }
              >
                {genCards.isPending ? <><Spinner /> Creating…</> : <><Sparkles /> Generate flashcards</>}
              </Button>
              {n._count.flashcards > 0 && (
                <Link href={`/flashcards?noteId=${n.id}`} className={buttonVariants({ variant: "outline", className: "w-full" })}>View cards</Link>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Target className="size-4" /> Quiz</CardTitle>
              <CardDescription>{n._count.quizzes} from this note</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <label className="text-sm">
                  Questions
                  <NativeSelect className="mt-1" value={quizCount} onChange={(e) => setQuizCount(Number(e.target.value))}>
                    {[5, 8, 10, 15, 20].map((c) => <option key={c} value={c}>{c}</option>)}
                  </NativeSelect>
                </label>
                <label className="text-sm">
                  Difficulty
                  <NativeSelect className="mt-1" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
                    <option value="EASY">Easy</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HARD">Hard</option>
                  </NativeSelect>
                </label>
              </div>
              <Button
                className="w-full"
                disabled={busy}
                onClick={() =>
                  genQuiz.mutate({ noteId: n.id, count: quizCount, difficulty }, {
                    onSuccess: (r) => { toast.add({ title: "Quiz ready", type: "success" }); router.push(`/quizzes/${r.data.id}`); },
                    onError: fail("Could not create quiz"),
                  })
                }
              >
                {genQuiz.isPending ? <><Spinner /> Writing questions…</> : <><Sparkles /> Generate quiz</>}
              </Button>
            </CardContent>
          </Card>
          {busy && <p className="text-center text-xs text-muted-foreground">AI is working. This can take up to 30 seconds.</p>}
        </div>
      </div>

      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader><DialogTitle>Edit note</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input className="h-10" value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} aria-label="Title" />
            <Textarea rows={12} value={draft.content} onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))} aria-label="Content" />
            <p className="text-xs text-muted-foreground">Changing the text refreshes the note for chat search the next time you ask a question.</p>
            <Button
              disabled={update.isPending || !draft.title.trim() || draft.content.trim().length < 20}
              onClick={() =>
                update.mutate({ id: n.id, title: draft.title.trim(), ...(draft.content !== n.content ? { content: draft.content } : {}) }, {
                  onSuccess: () => { toast.add({ title: "Note updated", type: "success" }); setEditing(false); },
                  onError: fail("Could not save"),
                })
              }
            >
              {update.isPending && <Spinner />} Save changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        title="Delete this note?"
        description="Its summaries, flashcards and chat history for this note are deleted too."
        pending={del.isPending}
        onConfirm={() => del.mutate(n.id, { onSuccess: () => { toast.add({ title: "Note deleted", type: "success" }); router.replace("/notes"); }, onError: fail("Could not delete") })}
      />
    </>
  );
}
