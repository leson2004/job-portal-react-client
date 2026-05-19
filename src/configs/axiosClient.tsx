import axios from "axios";

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";
import Cookies from "js-cookie";
import { requestRefreshToken } from "../service/userService";

interface FailedQueueItem {
  resolve: () => void;
  reject: (error: unknown) => void;
}

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

export class ApiClient {
  private baseURL: string;
  private axiosInstance: AxiosInstance;
  private isRefreshing: boolean;
  private failedQueue: FailedQueueItem[];

  constructor(baseURL?: string) {
    this.baseURL = baseURL || import.meta.env.VITE_API_URL || "";

    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      withCredentials: true,
    });

    this.isRefreshing = false;
    this.failedQueue = [];

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => config,
      (error: AxiosError) => Promise.reject(error),
    );

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,

      async (error: AxiosError) => {
        const originalRequest = error.config as RetryAxiosRequestConfig;

        if (
          error.response?.status === 401 &&
          originalRequest &&
          !originalRequest._retry
        ) {
          if (!this.isLoggedIn()) {
            this.handleAuthFailure();
            return Promise.reject(error);
          }

          // Nếu đang refresh token thì chờ
          if (this.isRefreshing) {
            return new Promise<void>((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then(() => this.axiosInstance(originalRequest))
              .catch((err) => Promise.reject(err));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            await this.refreshToken();

            this.processQueue(null);

            return this.axiosInstance(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError);

            this.handleAuthFailure();

            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      },
    );
  }

  private async refreshToken(): Promise<void> {
    try {
      await requestRefreshToken();
      console.log("Token refreshed successfully");
    } catch (error) {
      console.error("Failed to refresh token:", error);
      throw error;
    }
  }

  private processQueue(error: unknown): void {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });

    this.failedQueue = [];
  }

  private handleAuthFailure(): void {
    Cookies.remove("loggedIn");
    this.logout().finally(() => {
      window.location.href = "/login";
    });
  }

  private isLoggedIn(): boolean {
    return Cookies.get("loggedIn") === "true";
  }

  public async logout(): Promise<void> {
    try {
      await this.axiosInstance.get("/api/users/logout");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  public checkAuthStatus(): boolean {
    return this.isLoggedIn();
  }

  // =========================
  // HTTP METHODS
  // =========================

  public get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.get<T>(url, config);
  }

  public post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.post<T>(url, data, config);
  }

  public put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.put<T>(url, data, config);
  }

  public delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete<T>(url, config);
  }

  public patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.patch<T>(url, data, config);
  }
}

// Export instance
export const apiClient = new ApiClient();
