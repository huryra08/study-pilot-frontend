"use client";

import { Badge } from "@/components/common/badge";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import NoteUploadDialog from "@/components/study/note-upload-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import TablePagination from "@/components/ui/table-pagination";
import { useDebounce, useNotes, useSubjects } from "@/hooks";
import { fmtDate } from "@/lib/format";
import { FileText, Pin, Plus } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function NotesList() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [subjectId, setSubjectId] = useState(params.get("subjectId") ?? "");
  const [sourceType, setSourceType] = useState("");
  const [pinned, setPinned] = useState("");
  const [sort, setSort] = useState("createdAt:desc");
  const [page, setPage] = useState(1);
  const [upload, setUpload] = useState(false);
  const debounced = useDebounce(search);

  const [sortBy, sortOrder] = sort.split(":") as ["createdAt" | "title" | "wordCount", "asc" | "desc"];
  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const { data, isPending, isError, error, refetch, isFetching } = useNotes({
    page,
    limit: 10,
    search: debounced || undefined,
    subjectId: subjectId || undefined,
    sourceType: (sourceType || undefined) as "PDF" | "DOCX" | "TEXT" | undefined,
    pinned: (pinned || undefined) as "true" | undefined,
    sortBy,
    sortOrder,
  });
  const notes = data?.data ?? [];
  const filtered = !!(debounced || subjectId || sourceType || pinned);
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1); };

  return (
    <>
      <PageHeader
        title="Notes"
        description="Everything you have uploaded, ready to turn into study material."
        actions={<Button onClick={() => setUpload(true)}><Plus /> Add notes</Button>}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Input className="h-10 lg:col-span-2" value={search} onChange={(e) => reset(setSearch)(e.target.value)} placeholder="Search title or content…" aria-label="Search notes" />
        <NativeSelect value={subjectId} onChange={(e) => reset(setSubjectId)(e.target.value)} aria-label="Filter by subject">
          <option value="">All subjects</option>
          {subjects.data?.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </NativeSelect>
        <NativeSelect value={sourceType} onChange={(e) => reset(setSourceType)(e.target.value)} aria-label="Filter by type">
          <option value="">All types</option>
          <option value="PDF">PDF</option>
          <option value="DOCX">Word</option>
          <option value="TEXT">Text</option>
        </NativeSelect>
        <NativeSelect value={sort} onChange={(e) => reset(setSort)(e.target.value)} aria-label="Sort notes">
          <option value="createdAt:desc">Newest first</option>
          <option value="createdAt:asc">Oldest first</option>
          <option value="title:asc">Title A–Z</option>
          <option value="wordCount:desc">Longest first</option>
        </NativeSelect>
      </div>
      <label className="mb-4 flex w-fit items-center gap-2 text-sm">
        <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={pinned === "true"} onChange={(e) => reset(setPinned)(e.target.checked ? "true" : "")} />
        Pinned only
      </label>

      {isPending ? (
        <ListSkeleton />
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : notes.length === 0 ? (
        <EmptyState
          icon={<FileText className="size-6" />}
          title={filtered ? "No notes match your filters" : "No notes yet"}
          description={filtered ? "Try clearing some filters." : "Upload a PDF or paste text to begin."}
          action={!filtered && <Button onClick={() => setUpload(true)}><Plus /> Add notes</Button>}
        />
      ) : (
        <div className={`space-y-2 transition-opacity ${isFetching ? "opacity-70" : ""}`}>
          {notes.map((n) => (
            <Link key={n.id} href={`/notes/${n.id}`} className="block">
              <Card className="transition-colors hover:bg-muted/50">
                <CardContent className="flex items-center gap-4">
                  <span className="size-3 shrink-0 rounded-full" style={{ background: n.subject.color }} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 truncate font-medium">
                      {n.isPinned && <Pin className="size-3.5 shrink-0 text-primary" aria-label="Pinned" />}
                      {n.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{n.subject.name} · {n.wordCount.toLocaleString()} words · {fmtDate(n.createdAt)}</p>
                  </div>
                  <Badge>{n.sourceType}</Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
      <div className="mt-6">
        <TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} />
      </div>

      {upload && <NoteUploadDialog open onOpenChange={setUpload} defaultSubjectId={subjectId || undefined} />}
    </>
  );
}

export default function NotesPage() {
  return (
    <Suspense>
      <NotesList />
    </Suspense>
  );
}
