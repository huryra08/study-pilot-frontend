export type UserRole = "SUPER_ADMIN" | "ADMIN" | "USER";

export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  role: UserRole;
  status: UserStatus;
  needPasswordChange: boolean;
  dailyAiLimit: number;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}
