"use client";

import { SelectField, TextField, TextareaField } from "@/components/common/form-fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { useCreateNote, useSubjects } from "@/hooks";
import { getErrorMessage } from "@/lib/apiClient";
import { formatFileSize } from "@/utils";
import { noteFileSchema, noteTextSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import { FileUp, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const MAX_MB = 10;
const ACCEPT = ".pdf,.docx,.txt,.md";

export default function NoteUploadDialog({
  open,
  onOpenChange,
  defaultSubjectId,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  defaultSubjectId?: string;
}) {
  const router = useRouter();
  const subjects = useSubjects({ limit: 100, sortBy: "name", sortOrder: "asc" });
  const create = useCreateNote();
  const [mode, setMode] = useState<"file" | "text">("file");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const list = subjects.data?.data ?? [];

  const finish = {
    onSuccess: (res: { data: { id: string } }) => {
      toast.add({ title: "Note added", description: "Text extracted. You can now generate study material.", type: "success" });
      onOpenChange(false);
      router.push(`/notes/${res.data.id}`);
    },
    onError: (e: unknown) => toast.add({ title: "Could not add note", description: getErrorMessage(e), type: "error" }),
  };

  const fileForm = useForm({
    defaultValues: { title: "", subjectId: defaultSubjectId ?? "" },
    validators: { onSubmit: noteFileSchema },
    onSubmit: ({ value }) => {
      if (!file) return setFileError("Choose a file to upload");
      const fd = new FormData();
      fd.append("title", value.title);
      fd.append("subjectId", value.subjectId);
      fd.append("file", file);
      create.mutate(fd, finish);
    },
  });

  const textForm = useForm({
    defaultValues: { title: "", subjectId: defaultSubjectId ?? "", text: "" },
    validators: { onSubmit: noteTextSchema },
    onSubmit: ({ value }) => {
      const fd = new FormData();
      fd.append("title", value.title);
      fd.append("subjectId", value.subjectId);
      fd.append("text", value.text);
      create.mutate(fd, finish);
    },
  });

  const pick = (f: File | undefined) => {
    setFileError(null);
    if (!f) return;
    if (f.size > MAX_MB * 1024 * 1024) return setFileError(`File is too large (max ${MAX_MB}MB)`);
    setFile(f);
    if (!fileForm.getFieldValue("title")) fileForm.setFieldValue("title", f.name.replace(/\.[^.]+$/, ""));
  };

  const subjectOptions = (
    <>
      <option value="" disabled>
        Choose a subject…
      </option>
      {list.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </>
  );

  const noSubjects = !subjects.isPending && list.length === 0;

  return (
    <Dialog open={open} onOpenChange={(o) => !create.isPending && onOpenChange(o)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add notes</DialogTitle>
          <DialogDescription>Upload a document or paste text. Scanned (image-only) PDFs are not supported.</DialogDescription>
        </DialogHeader>

        {noSubjects ? (
          <p className="rounded-xl bg-muted p-4 text-sm">You need a subject first. Create one on the Subjects page, then come back.</p>
        ) : (
          <Tabs value={mode} onValueChange={(v) => setMode(v as "file" | "text")}>
            <TabsList>
              <TabsTrigger value="file">Upload file</TabsTrigger>
              <TabsTrigger value="text">Paste text</TabsTrigger>
            </TabsList>

            <TabsContent value="file" className="pt-4">
              <form onSubmit={(e) => { e.preventDefault(); fileForm.handleSubmit(); }} noValidate>
                <FieldGroup>
                  <div>
                    <input ref={inputRef} type="file" accept={ACCEPT} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} aria-label="Choose file" />
                    {file ? (
                      <div className="flex items-center justify-between rounded-xl border p-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                        </div>
                        <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove file" onClick={() => setFile(null)}>
                          <X />
                        </Button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]); }}
                        className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-primary/5"
                      >
                        <FileUp className="size-7" />
                        <span>Click or drop a PDF, DOCX, TXT or MD file</span>
                        <span className="text-xs">Up to {MAX_MB}MB</span>
                      </button>
                    )}
                    {fileError && <p role="alert" className="mt-2 text-sm text-destructive">{fileError}</p>}
                  </div>
                  <fileForm.Field name="title">{(f) => <TextField field={f} label="Title" />}</fileForm.Field>
                  <fileForm.Field name="subjectId">{(f) => <SelectField field={f} label="Subject">{subjectOptions}</SelectField>}</fileForm.Field>
                  <Button type="submit" disabled={create.isPending}>
                    {create.isPending ? <><Spinner /> Extracting text…</> : "Upload and extract"}
                  </Button>
                </FieldGroup>
              </form>
            </TabsContent>

            <TabsContent value="text" className="pt-4">
              <form onSubmit={(e) => { e.preventDefault(); textForm.handleSubmit(); }} noValidate>
                <FieldGroup>
                  <textForm.Field name="title">{(f) => <TextField field={f} label="Title" />}</textForm.Field>
                  <textForm.Field name="subjectId">{(f) => <SelectField field={f} label="Subject">{subjectOptions}</SelectField>}</textForm.Field>
                  <textForm.Field name="text">{(f) => <TextareaField field={f} label="Your notes" rows={6} placeholder="Paste your notes here…" />}</textForm.Field>
                  <Button type="submit" disabled={create.isPending}>
                    {create.isPending ? <><Spinner /> Saving…</> : "Save note"}
                  </Button>
                </FieldGroup>
              </form>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}
