import apiClient from "@/lib/apiClient";
import type {
  ChangePasswordPayload,
  LoginPayload,
  RegistrationPayload,
  ResetPasswordPayload,
  User,
  VerifyAccountPayload,
} from "@/types";

export const userLogin = (body: LoginPayload) =>
  apiClient<{ user: User }>("/auth/login", { method: "POST", body });

export const userRegistration = (body: RegistrationPayload) =>
  apiClient<{ user: User }>("/auth/register", { method: "POST", body });

export const userLogout = () => apiClient("/auth/logout", { method: "POST" });

export const getMe = () => apiClient<User>("/auth/me");

export const verifyAccount = (body: VerifyAccountPayload) =>
  apiClient("/auth/verify-email", { method: "POST", body });

export const resendVerification = () =>
  apiClient("/auth/resend-verification", { method: "POST" });

export const forgotPassword = (body: { email: string }) =>
  apiClient("/auth/forgot-password", { method: "POST", body });

export const resetPassword = (body: ResetPasswordPayload) =>
  apiClient("/auth/reset-password", { method: "POST", body });

export const changePassword = (body: ChangePasswordPayload) =>
  apiClient("/auth/change-password", { method: "POST", body });

export const updateProfile = (body: { name: string }) =>
  apiClient<User>("/users/me", { method: "PATCH", body });

export const deleteAccount = () => apiClient("/users/me", { method: "DELETE" });
