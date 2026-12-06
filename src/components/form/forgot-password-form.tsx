"use client";

import { TextField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useForgotPassword } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { forgotPasswordSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const { mutate, isPending } = useForgotPassword();

  const form = useForm({
    defaultValues: { email: "" },
    validators: { onSubmit: forgotPasswordSchema },
    onSubmit: ({ value }) =>
      mutate(value, {
        onSuccess: () => {
          toast.add({ title: "Check your email", description: "If the account exists, a code was sent.", type: "success" });
          router.push(`/reset-password?email=${encodeURIComponent(value.email)}`);
        },
        onError: (err) => toast.add({ title: "Request failed", description: getErrorMessage(err), type: "error" }),
      }),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Forgot your password?</h1>
        <p className="text-sm text-muted-foreground">Enter your email and we will send you a 6-digit reset code.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        noValidate
      >
        <FieldGroup>
          <form.Field name="email">{(f) => <TextField field={f} label="Email" type="email" autoComplete="email" />}</form.Field>
          <Button type="submit" className="h-10" disabled={isPending}>
            {isPending ? (
              <>
                <Spinner /> Sending…
              </>
            ) : (
              "Send reset code"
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
