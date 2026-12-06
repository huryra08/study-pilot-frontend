"use client";

import { PageHeader } from "@/components/common/page-header";
import { ProgressBar } from "@/components/common/progress-bar";
import { EmptyState, ErrorState } from "@/components/common/states";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { useFlashcards, useReviewFlashcard } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import type { Flashcard } from "@/types";
import { ArrowLeft, Check, PartyPopper, RotateCw, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";

function StudySession({ cards }: { cards: Flashcard[] }) {
  const review = useReviewFlashcard();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ right: 0, wrong: 0 });
  const card = cards[index];
  const done = index >= cards.length;

  const answer = useCallback(
    (correct: boolean) => {
      if (!card || review.isPending) return;
      review.mutate(
        { id: card.id, correct },
        { onError: (e) => toast.add({ title: "Could not save review", description: getErrorMessage(e), type: "error" }) },
      );
      setStats((s) => ({ right: s.right + (correct ? 1 : 0), wrong: s.wrong + (correct ? 0 : 1) }));
      setFlipped(false);
      setIndex((i) => i + 1);
    },
    [card, review],
  );

  // Keyboard: space flips, 1 = missed it, 2 = got it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea, select")) return;
      if (e.code === "Space") { e.preventDefault(); setFlipped((f) => !f); }
      if (flipped && e.key === "1") answer(false);
      if (flipped && e.key === "2") answer(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped, answer]);

  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border p-10 text-center">
        <PartyPopper className="mx-auto mb-3 size-10 text-primary" />
        <h2 className="text-xl font-semibold">Session complete</h2>
        <p className="mt-2 text-muted-foreground">
          You knew {stats.right} of {cards.length} cards.{stats.wrong > 0 && ` ${stats.wrong} will come back soon.`}
        </p>
        <Link href="/flashcards" className={buttonVariants({ className: "mt-6" })}>Back to flashcards</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={(index / cards.length) * 100} />
        <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums">{index + 1}/{cards.length}</span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Showing answer. Click to show question" : "Showing question. Click to reveal answer"}
        className="group relative block h-72 w-full [perspective:1200px] sm:h-80"
      >
        <span className={`absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border bg-card p-8 text-center shadow-sm [backface-visibility:hidden]">
            <span className="text-xs tracking-wide text-muted-foreground uppercase">Question</span>
            <span className="text-xl leading-snug font-medium">{card.front}</span>
            <span className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><RotateCw className="size-3" /> Click or press space to flip</span>
          </span>
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-primary/40 bg-primary/5 p-8 text-center shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-xs tracking-wide text-primary uppercase">Answer</span>
            <span className="text-lg leading-relaxed">{card.back}</span>
          </span>
        </span>
      </button>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="outline" size="lg" className="h-12" disabled={!flipped} onClick={() => answer(false)}>
          <X /> Missed it <kbd className="ml-1 hidden rounded border px-1 text-xs sm:inline">1</kbd>
        </Button>
        <Button size="lg" className="h-12" disabled={!flipped} onClick={() => answer(true)}>
          <Check /> Got it <kbd className="ml-1 hidden rounded border border-primary-foreground/40 px-1 text-xs sm:inline">2</kbd>
        </Button>
      </div>
      {!flipped && <p className="mt-3 text-center text-xs text-muted-foreground">Think of the answer first, then flip the card.</p>}
    </div>
  );
}

function StudyLoader() {
  const params = useSearchParams();
  const subjectId = params.get("subjectId") ?? undefined;
  const [all, setAll] = useState(false);
  const { data, isPending, isError, error, refetch } = useFlashcards({
    subjectId, due: all ? undefined : "true", limit: 50, sortOrder: "asc",
  });
  const cards = data?.data ?? [];

  if (isPending) return <Skeleton className="mx-auto h-80 max-w-2xl rounded-3xl" />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (cards.length === 0) {
    return (
      <EmptyState
        icon={<PartyPopper className="size-6" />}
        title={all ? "No flashcards yet" : "You are all caught up"}
        description={all ? "Generate cards from a note first." : "No cards are due right now. Come back later or practise everything anyway."}
        action={!all && <Button variant="outline" onClick={() => setAll(true)}>Practise all cards</Button>}
      />
    );
  }
  // key: restart cleanly if the deck changes
  return <StudySession key={`${subjectId}-${all}`} cards={cards} />;
}

export default function StudyPage() {
  return (
    <>
      <Link href="/flashcards" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All flashcards
      </Link>
      <PageHeader title="Study mode" />
      <Suspense><StudyLoader /></Suspense>
    </>
  );
}
