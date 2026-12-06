import apiClient from "@/lib/apiClient";
import type {
  ActivityLog,
  AdminNote,
  AdminStats,
  AdminUser,
  AiUsageLog,
  ListParams,
  UserRole,
  UserStatus,
} from "@/types";

export const getAdminStats = () => apiClient<AdminStats>("/admin/stats");
export const getAdminUsers = (query?: ListParams & { role?: UserRole; status?: UserStatus }) =>
  apiClient<AdminUser[]>("/admin/users", { query });
export const setUserStatus = ({ id, status }: { id: string; status: "ACTIVE" | "BLOCKED" }) =>
  apiClient<AdminUser>(`/admin/users/${id}/status`, { method: "PATCH", body: { status } });
export const setUserRole = ({ id, role }: { id: string; role: "ADMIN" | "USER" }) =>
  apiClient<AdminUser>(`/admin/users/${id}/role`, { method: "PATCH", body: { role } });
export const setUserAiLimit = ({ id, dailyAiLimit }: { id: string; dailyAiLimit: number }) =>
  apiClient<AdminUser>(`/admin/users/${id}/ai-limit`, { method: "PATCH", body: { dailyAiLimit } });
export const deleteAdminUser = (id: string) => apiClient(`/admin/users/${id}`, { method: "DELETE" });
export const getAdminNotes = (query?: ListParams) => apiClient<AdminNote[]>("/admin/notes", { query });
export const deleteAdminNote = (id: string) => apiClient(`/admin/notes/${id}`, { method: "DELETE" });
export const getAiUsage = (query?: ListParams & { feature?: string; success?: "true" | "false" }) =>
  apiClient<AiUsageLog[]>("/admin/ai-usage", { query });
export const getActivity = (query?: ListParams & { action?: string }) =>
  apiClient<ActivityLog[]>("/admin/activity", { query });
