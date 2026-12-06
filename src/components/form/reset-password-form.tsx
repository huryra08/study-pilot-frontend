"use client";

import { PasswordField, TextField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useResetPassword } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { resetPasswordSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { mutate, isPending } = useResetPassword();

  const form = useForm({
    defaultValues: { email: params.get("email") ?? "", otp: "", newPassword: "", confirmPassword: "" },
    validators: { onSubmit: resetPasswordSchema },
    onSubmit: ({ value }) =>
      mutate(
        { email: value.email, otp: value.otp, newPassword: value.newPassword },
        {
          onSuccess: () => {
            toast.add({ title: "Password updated", description: "Log in with your new password.", type: "success" });
            router.replace("/login");
          },
          onError: (err) => toast.add({ title: "Reset failed", description: getErrorMessage(err), type: "error" }),
        },
      ),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1>
        <p className="text-sm text-muted-foreground">Enter the code from your email and choose a new password.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        noValidate
      >
        <FieldGroup>
          <form.Field name="email">{(f) => <TextField field={f} label="Email" type="email" />}</form.Field>
          <form.Field name="otp">
            {(f) => {
              const bad = f.state.meta.isTouched && !f.state.meta.isValid;
              return (
                <Field data-invalid={bad}>
                  <FieldLabel>Reset code</FieldLabel>
                  <InputOTP maxLength={6} value={f.state.value} onChange={f.handleChange} onBlur={f.handleBlur}>
                    <InputOTPGroup>
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <InputOTPSlot key={i} index={i} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  {bad && <FieldError errors={f.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="newPassword">
            {(f) => <PasswordField field={f} label="New password" autoComplete="new-password" />}
          </form.Field>
          <form.Field name="confirmPassword">
            {(f) => <PasswordField field={f} label="Confirm new password" autoComplete="new-password" />}
          </form.Field>
          <Button type="submit" className="h-10" disabled={isPending}>
            {isPending ? (
              <>
                <Spinner /> Updating…
              </>
            ) : (
              "Reset password"
            )}
          </Button>
        </FieldGroup>
      </form>
      <Link href="/login" className="text-center text-sm text-muted-foreground underline-offset-4 hover:underline">
        Back to log in
      </Link>
    </div>
  );
}
