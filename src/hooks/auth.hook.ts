import {
  changePassword,
  deleteAccount,
  forgotPassword,
  getMe,
  resendVerification,
  resetPassword,
  updateProfile,
  userLogin,
  userLogout,
  userRegistration,
  verifyAccount,
} from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { keys } from "./keys";

export function useGetMe() {
  return useQuery({ queryKey: keys.user, queryFn: getMe, retry: false, staleTime: 5 * 60 * 1000 });
}

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userLogin,
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.user }),
  });
}

export function useRegistration() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userRegistration,
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.user }),
  });
}

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userLogout,
    onSettled: () => qc.clear(), // never leak one user's cached data to the next
  });
}

export function useVerifyAccount() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: verifyAccount,
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.user }),
  });
}

export const useResendVerification = () => useMutation({ mutationFn: resendVerification });
export const useForgotPassword = () => useMutation({ mutationFn: forgotPassword });
export const useResetPassword = () => useMutation({ mutationFn: resetPassword });
export const useChangePassword = () => useMutation({ mutationFn: changePassword });

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.user }),
  });
}

export function useDeleteAccount() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: deleteAccount, onSuccess: () => qc.clear() });
}
