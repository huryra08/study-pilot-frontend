"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AnyFieldApi } from "@tanstack/react-form";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { NativeSelect } from "./native-select";

const invalid = (f: AnyFieldApi) => f.state.meta.isTouched && !f.state.meta.isValid;

type Base = { field: AnyFieldApi; label: string; description?: string };

export function TextField({
  field,
  label,
  description,
  type = "text",
  ...props
}: Base & Omit<React.ComponentProps<"input">, "value" | "onChange" | "onBlur" | "name">) {
  const bad = invalid(field);
  return (
    <Field data-invalid={bad}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        id={field.name}
        name={field.name}
        type={type}
        className="h-10"
        value={field.state.value ?? ""}
        onChange={(e) => field.handleChange(type === "number" ? Number(e.target.value) : e.target.value)}
        onBlur={field.handleBlur}
        aria-invalid={bad}
        {...props}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {bad && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}

export function PasswordField({ field, label, description, autoComplete }: Base & { autoComplete?: string }) {
  const [show, setShow] = useState(false);
  const bad = invalid(field);
  return (
    <Field data-invalid={bad}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={field.name}
          name={field.name}
          type={show ? "text" : "password"}
          className="h-10 pr-10"
          value={field.state.value ?? ""}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          autoComplete={autoComplete}
          aria-invalid={bad}
        />
        <button
          type="button"
          className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {description && <FieldDescription>{description}</FieldDescription>}
      {bad && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}

export function TextareaField({
  field,
  label,
  description,
  ...props
}: Base & Omit<React.ComponentProps<"textarea">, "value" | "onChange" | "onBlur" | "name">) {
  const bad = invalid(field);
  return (
    <Field data-invalid={bad}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Textarea
        id={field.name}
        name={field.name}
        value={field.state.value ?? ""}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
        aria-invalid={bad}
        {...props}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {bad && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}

export function SelectField({
  field,
  label,
  description,
  children,
  ...props
}: Base & Omit<React.ComponentProps<"select">, "value" | "onChange" | "onBlur" | "name">) {
  const bad = invalid(field);
  return (
    <Field data-invalid={bad}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <NativeSelect
        id={field.name}
        name={field.name}
        value={field.state.value ?? ""}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
        aria-invalid={bad}
        {...props}
      >
        {children}
      </NativeSelect>
      {description && <FieldDescription>{description}</FieldDescription>}
      {bad && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
