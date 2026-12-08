"use client";

import { PasswordField, TextField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useLogin } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { loginSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL;
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD;

export default function LoginForm() {
  const router = useRouter();
  const { mutate: login, isPending } = useLogin();

  const handleSuccess = () => {
    toast.add({ title: "Welcome back", type: "success" });
    router.replace("/dashboard");
  };
  const handleError = (err: unknown) =>
    toast.add({ title: "Login failed", description: getErrorMessage(err), type: "error" });

  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: ({ value }) => login(value, { onSuccess: handleSuccess, onError: handleError }),
  });

  const demoLogin = () => {
    if (!DEMO_EMAIL || !DEMO_PASSWORD) return;
    login({ email: DEMO_EMAIL, password: DEMO_PASSWORD }, { onSuccess: handleSuccess, onError: handleError });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1 text-center lg:text-left">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">Log in to continue studying.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        noValidate
      >
        <FieldGroup>
          <form.Field name="email">
            {(field) => <TextField field={field} label="Email" type="email" autoComplete="email" />}
          </form.Field>
          <form.Field name="password">
            {(field) => <PasswordField field={field} label="Password" autoComplete="current-password" />}
          </form.Field>
          <div className="-mt-2 text-right text-sm">
            <Link href="/forgot-password" className="text-primary underline-offset-4 hover:underline">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" size="lg" className="h-10" disabled={isPending}>
            {isPending ? (
              <>
                <Spinner /> Logging in…
              </>
            ) : (
              "Log in"
            )}
          </Button>

          {DEMO_EMAIL && DEMO_PASSWORD && (
            <Button type="button" variant="outline" size="lg" className="h-10" disabled={isPending} onClick={demoLogin}>
              Try the demo (no sign up)
            </Button>
          )}
        </FieldGroup>
      </form>

      {DEMO_EMAIL && DEMO_PASSWORD && (
        <p className="text-center text-xs text-muted-foreground">
          The demo account is shared with other visitors. Please do not upload anything private.
        </p>
      )}

      <p className="text-center text-sm text-muted-foreground">
        New to StudyPilot?{" "}
        <Link href="/register" className="font-medium text-primary underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}