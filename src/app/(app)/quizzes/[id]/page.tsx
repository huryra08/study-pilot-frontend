"use client";

import { Badge } from "@/components/common/badge";
import { ProgressBar } from "@/components/common/progress-bar";
import { ErrorState } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useQuiz, useQuizAttempts, useSubmitQuiz } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtRelative } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { QuizForTaking, QuizResult } from "@/types";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

const letters = "ABCDEF";

function Results({ result, onRetry }: { result: QuizResult; onRetry: () => void }) {
  const tone = result.percentage >= 80 ? "text-emerald-600" : result.percentage >= 50 ? "text-amber-600" : "text-destructive";
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground">Your score</p>
          <p className={cn("my-2 text-5xl font-semibold tabular-nums", tone)}>{result.percentage}%</p>
          <p className="text-muted-foreground">{result.score} of {result.total} correct</p>
          <div className="mt-5 flex justify-center gap-2">
            <Button onClick={onRetry}>Try again</Button>
            <Link href="/quizzes" className="inline-flex h-8 items-center rounded-lg border px-3 text-sm hover:bg-muted">All quizzes</Link>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-3">
        {result.results.map((r, i) => (
          <Card key={r.questionId}>
            <CardContent className="space-y-3">
              <p className="flex items-start gap-2 font-medium">
                {r.isCorrect ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" aria-label="Correct" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-label="Incorrect" />}
                <span>{i + 1}. {r.question}</span>
              </p>
              <ul className="space-y-1.5 text-sm">
                {r.options.map((o, oi) => (
                  <li key={oi} className={cn("rounded-lg border px-3 py-2", oi === r.correctIndex && "border-emerald-500/50 bg-emerald-500/10", oi === r.selectedIndex && oi !== r.correctIndex && "border-destructive/50 bg-destructive/10")}>
                    <span className="mr-2 font-medium">{letters[oi]}.</span>{o}
                    {oi === r.correctIndex && <span className="ml-2 text-xs font-medium text-emerald-600">Correct answer</span>}
                    {oi === r.selectedIndex && oi !== r.correctIndex && <span className="ml-2 text-xs font-medium text-destructive">Your answer</span>}
                  </li>
                ))}
              </ul>
              {r.selectedIndex === null && <p className="text-sm text-muted-foreground">You skipped this question.</p>}
              {r.explanation && <p className="rounded-lg bg-muted p-3 text-sm"><span className="font-medium">Why: </span>{r.explanation}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Taker({ quiz }: { quiz: QuizForTaking }) {
  const submit = useSubmitQuiz();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const attempts = useQuizAttempts(quiz.id);

  const q = quiz.questions[index];
  const answered = Object.keys(answers).length;
  const last = index === quiz.questions.length - 1;

  const finish = () =>
    submit.mutate(
      { id: quiz.id, answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId, selectedIndex })) },
      { onSuccess: (r) => setResult(r.data), onError: (e) => toast.add({ title: "Could not submit quiz", description: getErrorMessage(e), type: "error" }) },
    );

  if (result) return <Results result={result} onRetry={() => { setResult(null); setAnswers({}); setIndex(0); }} />;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center gap-3">
        <ProgressBar value={(answered / quiz.questions.length) * 100} />
        <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums">{index + 1}/{quiz.questions.length}</span>
      </div>
      <Card>
        <CardContent className="space-y-5">
          <h2 className="text-lg leading-snug font-medium">{q.question}</h2>
          <div role="radiogroup" aria-label="Answer options" className="space-y-2">
            {q.options.map((o, oi) => {
              const selected = answers[q.id] === oi;
              return (
                <button
                  key={oi}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                  className={cn("flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors hover:bg-muted", selected && "border-primary bg-primary/5 ring-1 ring-primary")}
                >
                  <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium", selected && "border-primary bg-primary text-primary-foreground")}>{letters[oi]}</span>
                  <span className="pt-0.5">{o}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
      <div className="flex items-center justify-between">
        <Button variant="outline" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}><ArrowLeft /> Back</Button>
        {last ? (
          <Button disabled={submit.isPending || answered === 0} onClick={finish}>
            {submit.isPending ? <><Spinner /> Scoring…</> : `Finish (${answered}/${quiz.questions.length} answered)`}
          </Button>
        ) : (
          <Button onClick={() => setIndex((i) => i + 1)}>{answers[q.id] === undefined ? "Skip" : "Next"} <ArrowRight /></Button>
        )}
      </div>
      {!!attempts.data?.data.length && (
        <div className="rounded-xl border p-4">
          <p className="mb-2 text-sm font-medium">Previous attempts</p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {attempts.data.data.slice(0, 5).map((a) => (
              <li key={a.id} className="flex justify-between"><span>{fmtRelative(a.createdAt)}</span><span className="tabular-nums">{a.score}/{a.total} ({a.percentage}%)</span></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useQuiz(id);

  if (isPending) return <Skeleton className="mx-auto h-96 max-w-2xl rounded-2xl" />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  const quiz = data.data;

  return (
    <>
      <Link href="/quizzes" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> All quizzes</Link>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{quiz.title}</h1>
        <Badge tone="primary">{quiz.difficulty.toLowerCase()}</Badge>
        <span className="text-sm text-muted-foreground">{quiz.subject.name}</span>
      </div>
      <Taker quiz={quiz} />
    </>
  );
}
