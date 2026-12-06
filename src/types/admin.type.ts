import type { UserRole, UserStatus } from "./user.type";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  dailyAiLimit: number;
  lastLoginAt: string | null;
  createdAt: string;
  _count: { notes: number; subjects: number; aiUsageLogs: number };
}

export interface AdminStats {
  users: { total: number; active: number; blocked: number; newLast7Days: number };
  content: { notes: number; subjects: number; quizzes: number; quizAttempts: number; flashcards: number };
  ai: {
    totalRequests: number;
    requestsToday: number;
    failedRequests: number;
    totalCostUsd: number;
    costTodayUsd: number;
    promptTokens: number;
    completionTokens: number;
    avgLatencyMs: number;
    byFeature: { feature: string; requests: number; costUsd: number; tokens: number }[];
    dailyLast30Days: { day: string; requests: number; costUsd: number }[];
    topUsersByCost: { id: string; name?: string; email?: string; requests: number; costUsd: number }[];
  };
}

export interface AiUsageLog {
  id: string;
  feature: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  costUsd: number;
  latencyMs: number;
  success: boolean;
  error: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string };
}

export interface AdminNote {
  id: string;
  title: string;
  sourceType: string;
  fileName: string | null;
  wordCount: number;
  createdAt: string;
  user: { id: string; name: string; email: string };
  subject: { id: string; name: string };
}

export interface ActivityLog {
  id: string;
  action: string;
  entity: string | null;
  entityId: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string } | null;
}
