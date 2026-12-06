import {
  deleteAdminNote,
  deleteAdminUser,
  getActivity,
  getAdminNotes,
  getAdminStats,
  getAdminUsers,
  getAiUsage,
  setUserAiLimit,
  setUserRole,
  setUserStatus,
} from "@/api";
import type { ListParams, UserRole, UserStatus } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { keys } from "./keys";

export const useAdminStats = () => useQuery({ queryKey: [...keys.admin, "stats"], queryFn: getAdminStats });
export const useAdminUsers = (query?: ListParams & { role?: UserRole; status?: UserStatus }) =>
  useQuery({ queryKey: [...keys.admin, "users", query], queryFn: () => getAdminUsers(query), placeholderData: (prev) => prev });
export const useAdminNotes = (query?: ListParams) =>
  useQuery({ queryKey: [...keys.admin, "notes", query], queryFn: () => getAdminNotes(query), placeholderData: (prev) => prev });
export const useAiUsage = (query?: ListParams & { feature?: string; success?: "true" | "false" }) =>
  useQuery({ queryKey: [...keys.admin, "ai-usage", query], queryFn: () => getAiUsage(query), placeholderData: (prev) => prev });
export const useActivity = (query?: ListParams & { action?: string }) =>
  useQuery({ queryKey: [...keys.admin, "activity", query], queryFn: () => getActivity(query), placeholderData: (prev) => prev });

function useAdminMut<TVars, TRes>(fn: (v: TVars) => Promise<TRes>) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => qc.invalidateQueries({ queryKey: keys.admin }) });
}
export const useSetUserStatus = () => useAdminMut(setUserStatus);
export const useSetUserRole = () => useAdminMut(setUserRole);
export const useSetUserAiLimit = () => useAdminMut(setUserAiLimit);
export const useDeleteAdminUser = () => useAdminMut(deleteAdminUser);
export const useDeleteAdminNote = () => useAdminMut(deleteAdminNote);
