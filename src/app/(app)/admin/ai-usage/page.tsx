"use client";

import { Badge } from "@/components/common/badge";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { useAiUsage } from "@/hooks";
import { fmtDateTime, fmtNumber, fmtUsd } from "@/lib/format";
import { Cpu } from "lucide-react";
import { useState } from "react";

export default function AiUsagePage() {
  const [feature, setFeature] = useState("");
  const [success, setSuccess] = useState("");
  const [page, setPage] = useState(1);
  const { data, isPending, isError, error, refetch } = useAiUsage({ page, limit: 15, feature: feature || undefined, success: (success || undefined) as "true" | "false" | undefined });
  const logs = data?.data ?? [];

  return (
    <>
      <PageHeader title="AI usage & cost" description="Every AI call with tokens, estimated cost and latency." />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <NativeSelect value={feature} onChange={(e) => { setFeature(e.target.value); setPage(1); }} aria-label="Filter by feature">
          <option value="">All features</option>
          {["SUMMARY", "FLASHCARDS", "QUIZ", "CHAT", "REVISION_PLAN", "EMBEDDING"].map((f) => <option key={f} value={f}>{f.replace("_", " ").toLowerCase()}</option>)}
        </NativeSelect>
        <NativeSelect value={success} onChange={(e) => { setSuccess(e.target.value); setPage(1); }} aria-label="Filter by result">
          <option value="">Success and failures</option><option value="true">Successful</option><option value="false">Failed only</option>
        </NativeSelect>
      </div>
      {isPending ? <ListSkeleton /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : logs.length === 0 ? (
        <EmptyState icon={<Cpu className="size-6" />} title="No AI calls logged" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border">
          <Table>
            <TableHeader><TableRow><TableHead>When</TableHead><TableHead>User</TableHead><TableHead>Feature</TableHead><TableHead className="text-right">Tokens</TableHead><TableHead className="text-right">Cost</TableHead><TableHead className="text-right">Latency</TableHead><TableHead>Result</TableHead></TableRow></TableHeader>
            <TableBody>
              {logs.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="text-sm whitespace-nowrap text-muted-foreground">{fmtDateTime(l.createdAt)}</TableCell>
                  <TableCell className="text-sm">{l.user.email}</TableCell>
                  <TableCell><Badge tone="primary" className="capitalize">{l.feature.replace("_", " ").toLowerCase()}</Badge></TableCell>
                  <TableCell className="text-right tabular-nums">{fmtNumber(l.promptTokens + l.completionTokens)}</TableCell>
                  <TableCell className="text-right tabular-nums">{fmtUsd(l.costUsd)}</TableCell>
                  <TableCell className="text-right tabular-nums">{(l.latencyMs / 1000).toFixed(1)}s</TableCell>
                  <TableCell>{l.success ? <Badge tone="success">ok</Badge> : <Badge tone="danger" title={l.error ?? undefined}>failed</Badge>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <div className="mt-6"><TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} /></div>
    </>
  );
}
