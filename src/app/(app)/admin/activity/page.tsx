"use client";

import { Badge } from "@/components/common/badge";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { useActivity, useDebounce } from "@/hooks";
import { fmtDateTime } from "@/lib/format";
import { Activity } from "lucide-react";
import { useState } from "react";

export default function ActivityPage() {
  const [action, setAction] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(action);
  const { data, isPending, isError, error, refetch } = useActivity({ page, limit: 20, action: debounced || undefined });
  const items = data?.data ?? [];

  return (
    <>
      <PageHeader title="Activity log" description="Sign-ins, content changes and admin actions." />
      <Input className="mb-5 h-10 max-w-sm" value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} placeholder="Filter by action, e.g. ADMIN_BLOCK" aria-label="Filter by action" />
      {isPending ? <ListSkeleton /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : items.length === 0 ? (
        <EmptyState icon={<Activity className="size-6" />} title="No activity found" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border">
          <Table>
            <TableHeader><TableRow><TableHead>When</TableHead><TableHead>User</TableHead><TableHead>Action</TableHead><TableHead>Target</TableHead></TableRow></TableHeader>
            <TableBody>
              {items.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="text-sm whitespace-nowrap text-muted-foreground">{fmtDateTime(a.createdAt)}</TableCell>
                  <TableCell className="text-sm">{a.user?.email ?? "System"}</TableCell>
                  <TableCell><Badge tone={a.action.startsWith("ADMIN_") ? "warning" : "default"}>{a.action}</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">{a.entity ? `${a.entity} ${a.entityId?.slice(0, 8) ?? ""}` : "—"}</TableCell>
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
