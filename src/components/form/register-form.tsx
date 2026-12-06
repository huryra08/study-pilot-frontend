"use client";

import { PasswordField, TextField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useRegistration } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { registerSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegistration();

  const form = useForm({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    validators: { onSubmit: registerSchema },
    onSubmit: ({ value }) =>
      register(
        { name: value.name, email: value.email, password: value.password },
        {
          onSuccess: () => {
            toast.add({
              title: "Account created",
              description: "We emailed you a code to verify your address.",
              type: "success",
            });
            router.replace("/dashboard");
          },
          onError: (err) => toast.add({ title: "Registration failed", description: getErrorMessage(err), type: "error" }),
        },
      ),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1 text-center lg:text-left">
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted-foreground">Free to start. Your notes stay private.</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        noValidate
      >
        <FieldGroup>
          <form.Field name="name">{(f) => <TextField field={f} label="Name" autoComplete="name" />}</form.Field>
          <form.Field name="email">
            {(f) => <TextField field={f} label="Email" type="email" autoComplete="email" />}
          </form.Field>
          <form.Field name="password">
            {(f) => (
              <PasswordField
                field={f}
                label="Password"
                autoComplete="new-password"
                description="8+ characters with upper, lower case and a number."
              />
            )}
          </form.Field>
          <form.Field name="confirmPassword">
            {(f) => <PasswordField field={f} label="Confirm password" autoComplete="new-password" />}
          </form.Field>
          <Button type="submit" size="lg" className="h-10" disabled={isPending}>
            {isPending ? (
              <>
                <Spinner /> Creating account…
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </FieldGroup>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
