"use client";

import { Badge } from "@/components/common/badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PasswordField, TextField } from "@/components/common/form-fields";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useChangePassword, useDeleteAccount, useGetMe, useUpdateProfile } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { fmtDate } from "@/lib/format";
import { changePasswordSchema, profileSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { useState } from "react";

function ProfileForm({ name }: { name: string }) {
  const update = useUpdateProfile();
  const form = useForm({
    defaultValues: { name },
    validators: { onSubmit: profileSchema },
    onSubmit: ({ value }) =>
      update.mutate(value, {
        onSuccess: () => toast.add({ title: "Profile updated", type: "success" }),
        onError: (e) => toast.add({ title: "Could not update", description: getErrorMessage(e), type: "error" }),
      }),
  });
  return (
    <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }} noValidate>
      <FieldGroup>
        <form.Field name="name">{(f) => <TextField field={f} label="Display name" />}</form.Field>
        <Button type="submit" className="w-fit" disabled={update.isPending}>{update.isPending && <Spinner />} Save</Button>
      </FieldGroup>
    </form>
  );
}

function PasswordForm() {
  const router = useRouter();
  const change = useChangePassword();
  const form = useForm({
    defaultValues: { currentPassword: "", newPassword: "" },
    validators: { onSubmit: changePasswordSchema },
    onSubmit: ({ value }) =>
      change.mutate(value, {
        onSuccess: () => { toast.add({ title: "Password changed", description: "Please log in again.", type: "success" }); router.replace("/login"); },
        onError: (e) => toast.add({ title: "Could not change password", description: getErrorMessage(e), type: "error" }),
      }),
  });
  return (
    <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }} noValidate>
      <FieldGroup>
        <form.Field name="currentPassword">{(f) => <PasswordField field={f} label="Current password" autoComplete="current-password" />}</form.Field>
        <form.Field name="newPassword">{(f) => <PasswordField field={f} label="New password" autoComplete="new-password" description="8+ characters with upper, lower case and a number." />}</form.Field>
        <Button type="submit" className="w-fit" disabled={change.isPending}>{change.isPending && <Spinner />} Change password</Button>
      </FieldGroup>
    </form>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { data, isPending } = useGetMe();
  const del = useDeleteAccount();
  const [confirm, setConfirm] = useState(false);
  const user = data?.data;

  if (isPending || !user) return <Skeleton className="h-96 rounded-2xl" />;

  return (
    <>
      <PageHeader title="Profile" description="Manage your account and security." />
      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-2">
              {user.email}
              <Badge tone={user.emailVerified ? "success" : "warning"}>{user.emailVerified ? "Verified" : "Not verified"}</Badge>
              <Badge tone="outline">{user.role.replace("_", " ").toLowerCase()}</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProfileForm key={user.name} name={user.name} />
            <p className="text-xs text-muted-foreground">Member since {fmtDate(user.createdAt)} · {user.dailyAiLimit} AI requests per day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Change password</CardTitle><CardDescription>You will be signed out on all devices.</CardDescription></CardHeader>
          <CardContent><PasswordForm /></CardContent>
        </Card>

        <Card className="border-destructive/30">
          <CardHeader><CardTitle className="text-destructive">Delete account</CardTitle><CardDescription>Your account is deactivated and you are signed out everywhere.</CardDescription></CardHeader>
          <CardContent><Button variant="destructive" onClick={() => setConfirm(true)}>Delete my account</Button></CardContent>
        </Card>
      </div>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="Delete your account?"
        description="You will not be able to log in again."
        confirmLabel="Delete account"
        pending={del.isPending}
        onConfirm={() => del.mutate(undefined, { onSuccess: () => { toast.add({ title: "Account deleted", type: "success" }); router.replace("/"); }, onError: (e) => toast.add({ title: "Could not delete account", description: getErrorMessage(e), type: "error" }) })}
      />
    </>
  );
}
