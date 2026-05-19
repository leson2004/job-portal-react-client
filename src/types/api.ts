import type { User } from "./User";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  metadata?: T;
}

export interface IAccount {
  user: User;
}
