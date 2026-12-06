"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { toast } from "@/components/ui/toast";
import { useAdminNotes, useDebounce, useDeleteAdminNote } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate } from "@/lib/format";
import type { AdminNote } from "@/types";
import { FileWarning, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminNotesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<AdminNote | null>(null);
  const debounced = useDebounce(search);
  const { data, isPending, isError, error, refetch } = useAdminNotes({ page, limit: 10, search: debounced || undefined });
  const del = useDeleteAdminNote();
  const notes = data?.data ?? [];

  return (
    <>
      <PageHeader title="Content moderation" description="Note metadata only. Admins cannot read note contents here." />
      <Input className="mb-5 h-10 max-w-sm" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search title or owner email…" aria-label="Search notes" />
      {isPending ? <ListSkeleton /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : notes.length === 0 ? (
        <EmptyState icon={<FileWarning className="size-6" />} title="No notes found" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border">
          <Table>
            <TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Owner</TableHead><TableHead>Subject</TableHead><TableHead>Type</TableHead><TableHead className="text-right">Words</TableHead><TableHead>Added</TableHead><TableHead className="text-right">Remove</TableHead></TableRow></TableHeader>
            <TableBody>
              {notes.map((n) => (
                <TableRow key={n.id}>
                  <TableCell className="max-w-56 truncate font-medium">{n.title}</TableCell>
                  <TableCell><p className="text-sm">{n.user.name}</p><p className="text-xs text-muted-foreground">{n.user.email}</p></TableCell>
                  <TableCell>{n.subject.name}</TableCell>
                  <TableCell><Badge>{n.sourceType}</Badge></TableCell>
                  <TableCell className="text-right tabular-nums">{n.wordCount.toLocaleString()}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{fmtDate(n.createdAt)}</TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="icon-sm" aria-label={`Remove ${n.title}`} onClick={() => setToDelete(n)}><Trash2 /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <div className="mt-6"><TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} /></div>
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title={`Remove "${toDelete?.title}"?`}
        description="The note and everything generated from it is deleted for the owner. This is logged."
        confirmLabel="Remove"
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete.id, { onSuccess: () => { toast.add({ title: "Note removed", type: "success" }); setToDelete(null); }, onError: (e) => toast.add({ title: "Could not remove", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}
