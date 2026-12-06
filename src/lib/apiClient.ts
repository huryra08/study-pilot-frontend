
import { type FetchOptions, FetchError, ofetch } from "ofetch";
import type { ApiResponse } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const raw = ofetch.create({ baseURL: BASE_URL, credentials: "include" });

// Auth endpoints that must never trigger a silent refresh.
const NO_REFRESH = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh-token",
  "/auth/logout",
  "/auth/forgot-password",
  "/auth/reset-password",
];

let refreshing: Promise<unknown> | null = null;

function refreshSession() {
  // De-duplicate: many parallel 401s share one refresh call (token rotation is single-use).
  refreshing ??= raw("/auth/refresh-token", { method: "POST" }).finally(() => {
    refreshing = null;
  });
  return refreshing;
}

export async function apiClient<T = unknown>(
  url: string,
  options?: FetchOptions<"json">,
): Promise<ApiResponse<T>> {
  try {
    return await raw<ApiResponse<T>>(url, options);
  } catch (error) {
    const status = error instanceof FetchError ? error.status : undefined;
    if (status === 401 && !NO_REFRESH.includes(url)) {
      await refreshSession(); // throws if the refresh token is invalid -> caller sees 401
      return raw<ApiResponse<T>>(url, options);
    }
    throw error;
  }
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (error instanceof FetchError) {
    const data = error.data as { message?: string; details?: { message: string }[] } | undefined;
    const detail = data?.details?.[0]?.message;
    return detail ? `${data?.message}: ${detail}` : (data?.message ?? fallback);
  }
  return error instanceof Error ? error.message : fallback;
}

export default apiClient;
