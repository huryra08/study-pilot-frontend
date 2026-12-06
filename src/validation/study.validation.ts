import z from "zod";

export const subjectSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  description: z.string().trim().max(500),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export const noteTextSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150),
  subjectId: z.string().min(1, "Choose a subject"),
  text: z.string().trim().min(20, "Paste at least 20 characters"),
});

export const noteFileSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150),
  subjectId: z.string().min(1, "Choose a subject"),
});

export const flashcardSchema = z.object({
  front: z.string().trim().min(1, "Question is required").max(500),
  back: z.string().trim().min(1, "Answer is required").max(1000),
});

export const revisionSchema = z.object({
  subjectId: z.string().min(1, "Choose a subject"),
  examDate: z.string().min(1, "Pick your exam date"),
  hoursPerDay: z.number().min(0.5, "At least 0.5").max(12, "At most 12"),
});
