import type { ApiResponse, HealthData, LoginPayload } from "@/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ||
  "http://localhost:5000/api/v1";

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[] | string> | string[];

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[] | string> | string[]
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      "Tidak dapat terhubung ke server API. Pastikan Flask API sedang berjalan.",
      0
    );
  }

  let body: ApiResponse<T>;
  try {
    body = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError("Respons server tidak valid.", response.status);
  }

  if (!response.ok || !body.success) {
    throw new ApiError(
      body.message || "Permintaan gagal diproses.",
      response.status,
      body.errors
    );
  }

  return body;
}

export const apiClient = {
  get: <T>(path: string, init?: RequestInit) =>
    request<T>(path, { ...init, method: "GET" }),

  post: <T>(path: string, payload?: unknown, init?: RequestInit) =>
    request<T>(path, {
      ...init,
      method: "POST",
      body: payload !== undefined ? JSON.stringify(payload) : undefined,
    }),

  health: () => request<HealthData>("/health", { method: "GET", cache: "no-store" }),

  login: (payload: LoginPayload) =>
    request<Record<string, unknown>>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
