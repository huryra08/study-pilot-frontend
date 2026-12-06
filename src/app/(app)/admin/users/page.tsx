"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { NativeSelect } from "@/components/common/native-select";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState, ListSkeleton } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { toast } from "@/components/ui/toast";
import { useAdminUsers, useDebounce, useDeleteAdminUser, useGetMe, useSetUserAiLimit, useSetUserRole, useSetUserStatus } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate, fmtRelative } from "@/lib/format";
import type { AdminUser, UserRole, UserStatus } from "@/types";
import { Ban, CheckCircle2, Gauge, Trash2, Users } from "lucide-react";
import { useState } from "react";

const fail = (title: string) => (e: unknown) => toast.add({ title, description: getErrorMessage(e), type: "error" });

function LimitDialog({ user, onClose }: { user: AdminUser; onClose: () => void }) {
  const [value, setValue] = useState(user.dailyAiLimit);
  const m = useSetUserAiLimit();
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader><DialogTitle>Daily AI limit</DialogTitle><DialogDescription>Maximum AI requests per day for {user.name}.</DialogDescription></DialogHeader>
        <Input type="number" min={0} max={1000} className="h-10" value={value} onChange={(e) => setValue(Number(e.target.value))} aria-label="Daily AI limit" />
        <Button disabled={m.isPending || !Number.isInteger(value) || value < 0 || value > 1000} onClick={() => m.mutate({ id: user.id, dailyAiLimit: value }, { onSuccess: () => { toast.add({ title: "Limit updated", type: "success" }); onClose(); }, onError: fail("Could not update limit") })}>
          {m.isPending && <Spinner />} Save
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminUsersPage() {
  const me = useGetMe().data?.data;
  const isSuper = me?.role === "SUPER_ADMIN";
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search);
  const { data, isPending, isError, error, refetch } = useAdminUsers({ page, limit: 10, search: debounced || undefined, role: (role || undefined) as UserRole | undefined, status: (status || undefined) as UserStatus | undefined });
  const setStatusM = useSetUserStatus();
  const setRoleM = useSetUserRole();
  const del = useDeleteAdminUser();
  const [limitUser, setLimitUser] = useState<AdminUser | null>(null);
  const [toDelete, setToDelete] = useState<AdminUser | null>(null);
  const users = data?.data ?? [];

  // Mirrors backend rules (which are the real enforcement).
  const canManage = (u: AdminUser) => u.id !== me?.id && u.role !== "SUPER_ADMIN" && (isSuper || u.role === "USER");

  return (
    <>
      <PageHeader title="Users" description="Block accounts, set AI limits and manage roles." />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Input className="h-10" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search name or email…" aria-label="Search users" />
        <NativeSelect value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Filter by role">
          <option value="">All roles</option><option value="USER">User</option><option value="ADMIN">Admin</option><option value="SUPER_ADMIN">Super admin</option>
        </NativeSelect>
        <NativeSelect value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Filter by status">
          <option value="">All statuses</option><option value="ACTIVE">Active</option><option value="BLOCKED">Blocked</option><option value="DELETED">Deleted</option>
        </NativeSelect>
      </div>

      {isPending ? <ListSkeleton /> : isError ? <ErrorState error={error} onRetry={() => refetch()} /> : users.length === 0 ? (
        <EmptyState icon={<Users className="size-6" />} title="No users match" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border">
          <Table>
            <TableHeader><TableRow><TableHead>User</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Notes</TableHead><TableHead className="text-right">AI calls</TableHead><TableHead>Last login</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell><p className="font-medium">{u.name}</p><p className="text-xs text-muted-foreground">{u.email} · joined {fmtDate(u.createdAt)}</p></TableCell>
                  <TableCell>
                    {isSuper && canManage(u) && u.status !== "DELETED" ? (
                      <NativeSelect className="h-8 w-28" value={u.role} aria-label={`Role for ${u.name}`} onChange={(e) => setRoleM.mutate({ id: u.id, role: e.target.value as "ADMIN" | "USER" }, { onSuccess: () => toast.add({ title: "Role updated", type: "success" }), onError: fail("Could not change role") })}>
                        <option value="USER">User</option><option value="ADMIN">Admin</option>
                      </NativeSelect>
                    ) : <Badge tone="outline">{u.role.replace("_", " ").toLowerCase()}</Badge>}
                  </TableCell>
                  <TableCell><Badge tone={u.status === "ACTIVE" ? "success" : u.status === "BLOCKED" ? "warning" : "danger"}>{u.status.toLowerCase()}</Badge></TableCell>
                  <TableCell className="text-right tabular-nums">{u._count.notes}</TableCell>
                  <TableCell className="text-right tabular-nums">{u._count.aiUsageLogs} <span className="text-xs text-muted-foreground">/ {u.dailyAiLimit}/day</span></TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.lastLoginAt ? fmtRelative(u.lastLoginAt) : "Never"}</TableCell>
                  <TableCell>
                    {canManage(u) && u.status !== "DELETED" ? (
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon-sm" aria-label={`Set AI limit for ${u.name}`} onClick={() => setLimitUser(u)}><Gauge /></Button>
                        {u.status === "BLOCKED" ? (
                          <Button variant="ghost" size="icon-sm" aria-label={`Unblock ${u.name}`} onClick={() => setStatusM.mutate({ id: u.id, status: "ACTIVE" }, { onSuccess: () => toast.add({ title: "User unblocked", type: "success" }), onError: fail("Could not unblock") })}><CheckCircle2 /></Button>
                        ) : (
                          <Button variant="ghost" size="icon-sm" aria-label={`Block ${u.name}`} onClick={() => setStatusM.mutate({ id: u.id, status: "BLOCKED" }, { onSuccess: () => toast.add({ title: "User blocked and signed out", type: "success" }), onError: fail("Could not block") })}><Ban /></Button>
                        )}
                        <Button variant="ghost" size="icon-sm" aria-label={`Delete ${u.name}`} onClick={() => setToDelete(u)}><Trash2 /></Button>
                      </div>
                    ) : <span className="block text-right text-xs text-muted-foreground">—</span>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <div className="mt-6"><TablePagination page={page} totalPages={data?.meta?.totalPages ?? 1} handlePageChange={setPage} /></div>

      {limitUser && <LimitDialog user={limitUser} onClose={() => setLimitUser(null)} />}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title={`Delete ${toDelete?.name}?`}
        description="The account is deactivated and signed out. Their data is kept but they cannot log in."
        pending={del.isPending}
        onConfirm={() => toDelete && del.mutate(toDelete.id, { onSuccess: () => { toast.add({ title: "User deleted", type: "success" }); setToDelete(null); }, onError: fail("Could not delete user") })}
      />
    </>
  );
}
