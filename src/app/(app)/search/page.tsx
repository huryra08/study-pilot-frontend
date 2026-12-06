"use client";

import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Input } from "@/components/ui/input";
import { useDebounce, useGlobalSearch } from "@/hooks";
import { BookOpen, FileText, Layers, Search, Target } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function Group({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">{icon}{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

const row = "block rounded-xl border bg-card p-3 text-sm transition-colors hover:bg-muted";

function SearchView() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const debounced = useDebounce(q.trim());
  const { data, isFetching, isError, error, refetch } = useGlobalSearch(debounced);
  const r = data?.data;
  const total = r ? r.subjects.length + r.notes.length + r.flashcards.length + r.quizzes.length : 0;

  return (
    <>
      <PageHeader title="Search" description="Find anything across your subjects, notes, flashcards and quizzes." />
      <div className="relative mb-6 max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="h-11 pl-9" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type at least 2 characters…" aria-label="Search everything" />
      </div>

      {debounced.length < 2 ? (
        <p className="text-sm text-muted-foreground">Start typing to search.</p>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : !r ? (
        <ListSkeleton rows={4} />
      ) : total === 0 ? (
        <EmptyState icon={<Search className="size-6" />} title={`Nothing found for “${debounced}”`} description="Try a different word or check the spelling." />
      ) : (
        <div className={`space-y-6 ${isFetching ? "opacity-70" : ""}`}>
          {r.subjects.length > 0 && <Group title="Subjects" icon={<BookOpen className="size-4" />}>{r.subjects.map((s) => <Link key={s.id} href={`/subjects/${s.id}`} className={row}>{s.name}</Link>)}</Group>}
          {r.notes.length > 0 && <Group title="Notes" icon={<FileText className="size-4" />}>{r.notes.map((n) => (
            <Link key={n.id} href={`/notes/${n.id}`} className={row}><span className="font-medium">{n.title}</span> <span className="text-xs text-muted-foreground">· {n.subject.name}</span><p className="mt-1 text-muted-foreground">{n.snippet}</p></Link>
          ))}</Group>}
          {r.flashcards.length > 0 && <Group title="Flashcards" icon={<Layers className="size-4" />}>{r.flashcards.map((f) => (
            <Link key={f.id} href={`/flashcards?subjectId=${f.subjectId}`} className={row}><span className="font-medium">{f.front}</span><p className="mt-1 text-muted-foreground">{f.back}</p></Link>
          ))}</Group>}
          {r.quizzes.length > 0 && <Group title="Quizzes" icon={<Target className="size-4" />}>{r.quizzes.map((z) => <Link key={z.id} href={`/quizzes/${z.id}`} className={row}>{z.title}</Link>)}</Group>}
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return <Suspense><SearchView /></Suspense>;
}
