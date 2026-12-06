"use client";

import { TextField, TextareaField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useCreateSubject, useUpdateSubject } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import type { Subject } from "@/types";
import { subjectSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";

export const SUBJECT_COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#0ea5e9", "#22c55e", "#ec4899"];

export default function SubjectDialog({
  open,
  onOpenChange,
  subject,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  subject?: Subject;
}) {
  const create = useCreateSubject();
  const update = useUpdateSubject();
  const pending = create.isPending || update.isPending;

  const form = useForm({
    defaultValues: {
      name: subject?.name ?? "",
      description: subject?.description ?? "",
      color: subject?.color ?? SUBJECT_COLORS[0],
    },
    validators: { onSubmit: subjectSchema },
    onSubmit: ({ value }) => {
      const done = {
        onSuccess: () => {
          toast.add({ title: subject ? "Subject updated" : "Subject created", type: "success" });
          onOpenChange(false);
          form.reset();
        },
        onError: (e: unknown) => toast.add({ title: "Could not save subject", description: getErrorMessage(e), type: "error" }),
      };
      if (subject) update.mutate({ id: subject.id, ...value, description: value.description || null }, done);
      else create.mutate({ ...value, description: value.description || undefined }, done);
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{subject ? "Edit subject" : "New subject"}</DialogTitle>
          <DialogDescription>Subjects group your notes, flashcards and quizzes.</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          noValidate
        >
          <FieldGroup>
            <form.Field name="name">{(f) => <TextField field={f} label="Name" placeholder="e.g. Biology" autoFocus />}</form.Field>
            <form.Field name="description">
              {(f) => <TextareaField field={f} label="Description (optional)" rows={2} />}
            </form.Field>
            <form.Field name="color">
              {(f) => (
                <div className="space-y-2">
                  <span className="text-sm font-medium">Colour</span>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Subject colour">
                    {SUBJECT_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={f.state.value === c}
                        aria-label={c}
                        onClick={() => f.handleChange(c)}
                        className="size-8 rounded-full ring-offset-2 ring-offset-background transition aria-checked:ring-2 aria-checked:ring-primary"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </form.Field>
            <Button type="submit" disabled={pending}>
              {pending && <Spinner />} {subject ? "Save changes" : "Create subject"}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
