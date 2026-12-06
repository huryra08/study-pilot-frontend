import apiClient from "@/lib/apiClient";
import type {
  ChatAnswer,
  ChatSession,
  Difficulty,
  Flashcard,
  ListParams,
  Note,
  NoteDetail,
  ProgressOverview,
  QuizAttemptSummary,
  QuizForTaking,
  QuizListItem,
  QuizResult,
  RevisionPlan,
  RevisionTask,
  RevisionTaskStatus,
  SearchResults,
  Subject,
  Summary,
  TodayPlan,
} from "@/types";

// ---- subjects ----
export const getSubjects = (query?: ListParams & { sortBy?: "createdAt" | "name" }) =>
  apiClient<Subject[]>("/subjects", { query });
export const getSubject = (id: string) => apiClient<Subject>(`/subjects/${id}`);
export const createSubject = (body: { name: string; description?: string; color?: string }) =>
  apiClient<Subject>("/subjects", { method: "POST", body });
export const updateSubject = ({ id, ...body }: { id: string; name?: string; description?: string | null; color?: string }) =>
  apiClient<Subject>(`/subjects/${id}`, { method: "PATCH", body });
export const deleteSubject = (id: string) => apiClient(`/subjects/${id}`, { method: "DELETE" });

// ---- notes ----
export interface NoteQuery extends ListParams {
  subjectId?: string;
  pinned?: "true" | "false";
  sourceType?: "PDF" | "DOCX" | "TEXT";
  sortBy?: "createdAt" | "title" | "wordCount";
}
export const getNotes = (query?: NoteQuery) => apiClient<Note[]>("/notes", { query });
export const getNote = (id: string) => apiClient<NoteDetail>(`/notes/${id}`);
export const createNote = (body: FormData) => apiClient<Note>("/notes", { method: "POST", body });
export const updateNote = ({ id, ...body }: { id: string; title?: string; content?: string; subjectId?: string; isPinned?: boolean }) =>
  apiClient<Note>(`/notes/${id}`, { method: "PATCH", body });
export const deleteNote = (id: string) => apiClient(`/notes/${id}`, { method: "DELETE" });

// ---- AI ----
export const generateSummary = ({ noteId, style }: { noteId: string; style: string }) =>
  apiClient<Summary>(`/ai/notes/${noteId}/summary`, { method: "POST", body: { style } });
export const getSummaries = (noteId: string) => apiClient<Summary[]>(`/ai/notes/${noteId}/summaries`);
export const generateFlashcards = ({ noteId, count }: { noteId: string; count: number }) =>
  apiClient<Flashcard[]>(`/ai/notes/${noteId}/flashcards`, { method: "POST", body: { count } });
export const generateQuiz = ({ noteId, count, difficulty }: { noteId: string; count: number; difficulty: Difficulty }) =>
  apiClient<{ id: string; title: string }>(`/ai/notes/${noteId}/quiz`, { method: "POST", body: { count, difficulty } });
export const sendChat = (body: { message: string; sessionId?: string; noteId?: string; subjectId?: string }) =>
  apiClient<ChatAnswer>("/ai/chat", { method: "POST", body });
export const getChatSessions = (query?: ListParams) => apiClient<ChatSession[]>("/ai/chat/sessions", { query });
export const getChatSession = (id: string) => apiClient<ChatSession>(`/ai/chat/sessions/${id}`);
export const deleteChatSession = (id: string) => apiClient(`/ai/chat/sessions/${id}`, { method: "DELETE" });

// ---- flashcards ----
export interface FlashcardQuery extends ListParams {
  subjectId?: string;
  noteId?: string;
  due?: "true" | "false";
}
export const getFlashcards = (query?: FlashcardQuery) => apiClient<Flashcard[]>("/flashcards", { query });
export const createFlashcard = (body: { subjectId: string; noteId?: string; front: string; back: string }) =>
  apiClient<Flashcard>("/flashcards", { method: "POST", body });
export const updateFlashcard = ({ id, ...body }: { id: string; front?: string; back?: string }) =>
  apiClient<Flashcard>(`/flashcards/${id}`, { method: "PATCH", body });
export const reviewFlashcard = ({ id, correct }: { id: string; correct: boolean }) =>
  apiClient<Flashcard>(`/flashcards/${id}/review`, { method: "POST", body: { correct } });
export const deleteFlashcard = (id: string) => apiClient(`/flashcards/${id}`, { method: "DELETE" });

// ---- quizzes ----
export const getQuizzes = (query?: ListParams & { subjectId?: string; noteId?: string }) =>
  apiClient<QuizListItem[]>("/quizzes", { query });
export const getQuiz = (id: string) => apiClient<QuizForTaking>(`/quizzes/${id}`);
export const submitQuiz = ({ id, answers }: { id: string; answers: { questionId: string; selectedIndex: number }[] }) =>
  apiClient<QuizResult>(`/quizzes/${id}/attempts`, { method: "POST", body: { answers } });
export const getQuizAttempts = (id: string) => apiClient<QuizAttemptSummary[]>(`/quizzes/${id}/attempts`);
export const deleteQuiz = (id: string) => apiClient(`/quizzes/${id}`, { method: "DELETE" });

// ---- revision ----
export const getRevisionPlans = (query?: ListParams & { subjectId?: string }) =>
  apiClient<RevisionPlan[]>("/revision-plans", { query });
export const getRevisionPlan = (id: string) => apiClient<RevisionPlan>(`/revision-plans/${id}`);
export const createRevisionPlan = (body: { subjectId: string; examDate: string; hoursPerDay: number }) =>
  apiClient<RevisionPlan>("/revision-plans", { method: "POST", body });
export const updateRevisionTask = ({ id, status }: { id: string; status: RevisionTaskStatus }) =>
  apiClient<RevisionTask>(`/revision-plans/tasks/${id}`, { method: "PATCH", body: { status } });
export const deleteRevisionPlan = (id: string) => apiClient(`/revision-plans/${id}`, { method: "DELETE" });

// ---- progress & search ----
export const getProgress = () => apiClient<ProgressOverview>("/progress/overview");
export const getToday = () => apiClient<TodayPlan>("/progress/today");
export const globalSearch = (q: string) => apiClient<SearchResults>("/search", { query: { q, limit: 6 } });
