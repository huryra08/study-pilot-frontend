export interface Subject {
  id: string;
  name: string;
  description: string | null;
  color: string;
  createdAt: string;
  updatedAt: string;
  _count?: { notes: number; flashcards: number; quizzes: number };
}

export type NoteSourceType = "PDF" | "DOCX" | "TEXT";

export interface Note {
  id: string;
  title: string;
  sourceType: NoteSourceType;
  fileName: string | null;
  fileSize: number | null;
  wordCount: number;
  isPinned: boolean;
  isEmbedded: boolean;
  createdAt: string;
  updatedAt: string;
  subjectId: string;
  subject: { id: string; name: string; color: string };
}

export interface NoteDetail extends Note {
  content: string;
  _count: { summaries: number; flashcards: number; quizzes: number };
}

export interface Summary {
  id: string;
  style: string;
  content: string;
  keyPoints: string[];
  createdAt: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  isAiGenerated: boolean;
  box: number;
  nextReviewAt: string;
  lastReviewedAt: string | null;
  subjectId: string;
  noteId: string | null;
}

export type Difficulty = "EASY" | "MEDIUM" | "HARD";

export interface QuizListItem {
  id: string;
  title: string;
  difficulty: Difficulty;
  createdAt: string;
  subject: { id: string; name: string; color: string };
  _count: { questions: number; attempts: number };
}

export interface QuizQuestionForTaking {
  id: string;
  position: number;
  type: "MCQ" | "TRUE_FALSE";
  question: string;
  options: string[];
}

export interface QuizForTaking {
  id: string;
  title: string;
  difficulty: Difficulty;
  subject: { id: string; name: string };
  questions: QuizQuestionForTaking[];
}

export interface QuizResultItem {
  questionId: string;
  question: string;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string | null;
}

export interface QuizResult {
  attemptId: string;
  score: number;
  total: number;
  percentage: number;
  results: QuizResultItem[];
}

export interface QuizAttemptSummary {
  id: string;
  score: number;
  total: number;
  percentage: number;
  createdAt: string;
}

export interface ChatSource {
  noteId: string;
  noteTitle?: string;
  chunkIndex: number;
  score: number;
  preview: string;
}

export interface ChatMessage {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  sources: ChatSource[] | null;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  title: string;
  noteId: string | null;
  updatedAt: string;
  messages?: ChatMessage[];
}

export interface ChatAnswer {
  sessionId: string;
  answer: string;
  sources: ChatSource[];
}

export type RevisionTaskStatus = "PENDING" | "DONE" | "SKIPPED";

export interface RevisionTask {
  id: string;
  date: string;
  topic: string;
  activity: string;
  minutes: number;
  status: RevisionTaskStatus;
}

export interface RevisionPlan {
  id: string;
  title: string;
  examDate: string;
  hoursPerDay: number;
  createdAt: string;
  subject: { id: string; name: string; color: string };
  _count?: { tasks: number };
  tasks?: RevisionTask[];
  progress?: { done: number; total: number };
}

export interface ProgressOverview {
  totals: {
    subjects: number;
    notes: number;
    flashcards: number;
    dueFlashcards: number;
    masteredCards: number;
    quizAttempts: number;
  };
  averageScore: number;
  streakDays: number;
  scoreTrend: { date: string; percentage: number }[];
  subjectPerformance: {
    subjectId: string;
    name: string;
    color: string;
    attempts: number;
    averageScore: number;
  }[];
  revision: { done: number; total: number };
}

export interface TodayPlan {
  tasks: (RevisionTask & {
    plan: { id: string; title: string; subject: { name: string; color: string } };
  })[];
  dueFlashcards: number;
}

export interface SearchResults {
  subjects: { id: string; name: string; color: string }[];
  notes: { id: string; title: string; snippet: string; subject: { id: string; name: string } }[];
  flashcards: { id: string; front: string; back: string; subjectId: string }[];
  quizzes: { id: string; title: string; subjectId: string }[];
}
