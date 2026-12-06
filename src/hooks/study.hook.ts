import {
  type FlashcardQuery,
  type NoteQuery,
  createFlashcard,
  createNote,
  createRevisionPlan,
  createSubject,
  deleteChatSession,
  deleteFlashcard,
  deleteNote,
  deleteQuiz,
  deleteRevisionPlan,
  deleteSubject,
  generateFlashcards,
  generateQuiz,
  generateSummary,
  getChatSession,
  getChatSessions,
  getFlashcards,
  getNote,
  getNotes,
  getProgress,
  getQuiz,
  getQuizAttempts,
  getQuizzes,
  getRevisionPlan,
  getRevisionPlans,
  getSubject,
  getSubjects,
  getSummaries,
  getToday,
  globalSearch,
  reviewFlashcard,
  sendChat,
  submitQuiz,
  updateFlashcard,
  updateNote,
  updateRevisionTask,
  updateSubject,
} from "@/api";
import type { ListParams } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { keys } from "./keys";

// Small helper: a mutation that refreshes the given query groups on success.
function useMut<TVars, TRes>(fn: (v: TVars) => Promise<TRes>, invalidate: readonly (readonly string[])[]) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => {
      for (const key of invalidate) qc.invalidateQueries({ queryKey: key });
    },
  });
}

// ---------- subjects ----------
export const useSubjects = (query?: ListParams & { sortBy?: "createdAt" | "name" }) =>
  useQuery({ queryKey: [...keys.subjects, query], queryFn: () => getSubjects(query) });
export const useSubject = (id: string) =>
  useQuery({ queryKey: [...keys.subjects, id], queryFn: () => getSubject(id), enabled: !!id });
export const useCreateSubject = () => useMut(createSubject, [keys.subjects, keys.progress]);
export const useUpdateSubject = () => useMut(updateSubject, [keys.subjects, keys.notes]);
export const useDeleteSubject = () =>
  useMut(deleteSubject, [keys.subjects, keys.notes, keys.flashcards, keys.quizzes, keys.revision, keys.progress]);

// ---------- notes ----------
export const useNotes = (query?: NoteQuery) =>
  useQuery({ queryKey: [...keys.notes, query], queryFn: () => getNotes(query), placeholderData: (prev) => prev });
export const useNote = (id: string) =>
  useQuery({ queryKey: [...keys.notes, id], queryFn: () => getNote(id), enabled: !!id });
export const useCreateNote = () => useMut(createNote, [keys.notes, keys.subjects, keys.progress]);
export const useUpdateNote = () => useMut(updateNote, [keys.notes]);
export const useDeleteNote = () => useMut(deleteNote, [keys.notes, keys.subjects, keys.flashcards, keys.quizzes, keys.progress]);

// ---------- AI ----------
export const useSummaries = (noteId: string) =>
  useQuery({ queryKey: [...keys.notes, noteId, "summaries"], queryFn: () => getSummaries(noteId), enabled: !!noteId });
export const useGenerateSummary = () => useMut(generateSummary, [keys.notes]);
export const useGenerateFlashcards = () => useMut(generateFlashcards, [keys.flashcards, keys.notes, keys.subjects, keys.progress]);
export const useGenerateQuiz = () => useMut(generateQuiz, [keys.quizzes, keys.notes, keys.subjects]);

export const useChatSessions = () =>
  useQuery({ queryKey: [...keys.chat, "sessions"], queryFn: () => getChatSessions({ limit: 50 }) });
export const useChatSession = (id?: string) =>
  useQuery({ queryKey: [...keys.chat, id], queryFn: () => getChatSession(id as string), enabled: !!id });
export const useSendChat = () => useMut(sendChat, [keys.chat]);
export const useDeleteChatSession = () => useMut(deleteChatSession, [keys.chat]);

// ---------- flashcards ----------
export const useFlashcards = (query?: FlashcardQuery) =>
  useQuery({ queryKey: [...keys.flashcards, query], queryFn: () => getFlashcards(query), placeholderData: (prev) => prev });
export const useCreateFlashcard = () => useMut(createFlashcard, [keys.flashcards, keys.subjects, keys.progress]);
export const useUpdateFlashcard = () => useMut(updateFlashcard, [keys.flashcards]);
export const useDeleteFlashcard = () => useMut(deleteFlashcard, [keys.flashcards, keys.subjects, keys.progress]);
export const useReviewFlashcard = () => useMut(reviewFlashcard, [keys.progress]); // list refreshed manually in study mode

// ---------- quizzes ----------
export const useQuizzes = (query?: ListParams & { subjectId?: string; noteId?: string }) =>
  useQuery({ queryKey: [...keys.quizzes, query], queryFn: () => getQuizzes(query), placeholderData: (prev) => prev });
export const useQuiz = (id: string) =>
  useQuery({ queryKey: [...keys.quizzes, id], queryFn: () => getQuiz(id), enabled: !!id, staleTime: Infinity });
export const useQuizAttempts = (id: string) =>
  useQuery({ queryKey: [...keys.quizzes, id, "attempts"], queryFn: () => getQuizAttempts(id), enabled: !!id });
export const useSubmitQuiz = () => useMut(submitQuiz, [keys.quizzes, keys.progress]);
export const useDeleteQuiz = () => useMut(deleteQuiz, [keys.quizzes, keys.subjects, keys.progress]);

// ---------- revision ----------
export const useRevisionPlans = () =>
  useQuery({ queryKey: [...keys.revision, "list"], queryFn: () => getRevisionPlans({ limit: 50 }) });
export const useRevisionPlan = (id: string) =>
  useQuery({ queryKey: [...keys.revision, id], queryFn: () => getRevisionPlan(id), enabled: !!id });
export const useCreateRevisionPlan = () => useMut(createRevisionPlan, [keys.revision, keys.progress]);
export const useUpdateRevisionTask = () => useMut(updateRevisionTask, [keys.revision, keys.progress]);
export const useDeleteRevisionPlan = () => useMut(deleteRevisionPlan, [keys.revision, keys.progress]);

// ---------- progress & search ----------
export const useProgress = () => useQuery({ queryKey: [...keys.progress, "overview"], queryFn: getProgress });
export const useToday = () => useQuery({ queryKey: [...keys.progress, "today"], queryFn: getToday });
export const useGlobalSearch = (q: string) =>
  useQuery({
    queryKey: ["search", q],
    queryFn: () => globalSearch(q),
    enabled: q.trim().length >= 2,
    placeholderData: (prev) => prev,
  });
