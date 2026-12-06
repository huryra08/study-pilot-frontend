"use client";

import { DailyAiChart } from "@/components/charts/charts";
import { PageHeader } from "@/components/common/page-header";
import { ErrorState } from "@/components/common/states";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminStats } from "@/hooks";
import { fmtNumber, fmtUsd } from "@/lib/format";
import { AlertTriangle, Cpu, DollarSign, FileText, Users } from "lucide-react";

export default function AdminOverviewPage() {
  const { data, isPending, isError, error, refetch } = useAdminStats();
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (isPending) return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}</div>;
  const s = data.data;

  return (
    <>
      <PageHeader title="Admin overview" description="Users, content and AI spend at a glance." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Users" value={fmtNumber(s.users.total)} hint={`${s.users.newLast7Days} new this week · ${s.users.blocked} blocked`} icon={<Users className="size-5" />} />
        <StatCard label="Notes" value={fmtNumber(s.content.notes)} hint={`${s.content.subjects} subjects · ${s.content.flashcards} cards`} icon={<FileText className="size-5" />} />
        <StatCard label="AI requests" value={fmtNumber(s.ai.totalRequests)} hint={`${s.ai.requestsToday} today · ${s.ai.avgLatencyMs}ms avg`} icon={<Cpu className="size-5" />} />
        <StatCard label="Estimated AI cost" value={fmtUsd(s.ai.totalCostUsd)} hint={`${fmtUsd(s.ai.costTodayUsd)} today`} icon={<DollarSign className="size-5" />} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Quizzes" value={fmtNumber(s.content.quizzes)} hint={`${s.content.quizAttempts} attempts`} />
        <StatCard label="Active users" value={fmtNumber(s.users.active)} />
        <StatCard label="Failed AI calls" value={fmtNumber(s.ai.failedRequests)} icon={<AlertTriangle className="size-5" />} hint={s.ai.totalRequests ? `${((s.ai.failedRequests / s.ai.totalRequests) * 100).toFixed(1)}% of requests` : undefined} />
        <StatCard label="Tokens used" value={fmtNumber(s.ai.promptTokens + s.ai.completionTokens)} hint={`${fmtNumber(s.ai.promptTokens)} in · ${fmtNumber(s.ai.completionTokens)} out`} />
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle>AI requests, last 30 days</CardTitle><CardDescription>Cost is an estimate from token counts and the configured prices.</CardDescription></CardHeader>
        <CardContent>{s.ai.dailyLast30Days.length ? <DailyAiChart data={s.ai.dailyLast30Days} /> : <p className="py-10 text-center text-sm text-muted-foreground">No AI activity yet.</p>}</CardContent>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Cost by feature</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Feature</TableHead><TableHead className="text-right">Requests</TableHead><TableHead className="text-right">Tokens</TableHead><TableHead className="text-right">Cost</TableHead></TableRow></TableHeader>
              <TableBody>
                {s.ai.byFeature.map((f) => (
                  <TableRow key={f.feature}><TableCell className="capitalize">{f.feature.replace("_", " ").toLowerCase()}</TableCell><TableCell className="text-right tabular-nums">{fmtNumber(f.requests)}</TableCell><TableCell className="text-right tabular-nums">{fmtNumber(f.tokens)}</TableCell><TableCell className="text-right tabular-nums">{fmtUsd(f.costUsd)}</TableCell></TableRow>
                ))}
                {!s.ai.byFeature.length && <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">No data yet</TableCell></TableRow>}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Top users by AI cost</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>User</TableHead><TableHead className="text-right">Requests</TableHead><TableHead className="text-right">Cost</TableHead></TableRow></TableHeader>
              <TableBody>
                {s.ai.topUsersByCost.map((u) => (
                  <TableRow key={u.id}><TableCell><p className="font-medium">{u.name}</p><p className="text-xs text-muted-foreground">{u.email}</p></TableCell><TableCell className="text-right tabular-nums">{fmtNumber(u.requests)}</TableCell><TableCell className="text-right tabular-nums">{fmtUsd(u.costUsd)}</TableCell></TableRow>
                ))}
                {!s.ai.topUsersByCost.length && <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No data yet</TableCell></TableRow>}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
