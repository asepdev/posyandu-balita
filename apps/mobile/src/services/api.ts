import type { ApiResponse, HealthData, LoginPayload } from "../types/api";

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_BASE_URL || "http://127.0.0.1:5000/api/v1"
).replace(/\/$/, "");

export class MobileApiError extends Error {
  status: number;
  errors?: Record<string, string[] | string> | string[];

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[] | string> | string[]
  ) {
    super(message);
    this.name = "MobileApiError";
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
    response = await fetch(url, { ...options, headers });
  } catch {
    throw new MobileApiError(
      "Tidak dapat terhubung ke server API. Periksa koneksi dan EXPO_PUBLIC_API_BASE_URL.",
      0
    );
  }

  let body: ApiResponse<T>;
  try {
    body = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new MobileApiError("Respons server tidak valid.", response.status);
  }

  if (!response.ok || !body.success) {
    throw new MobileApiError(
      body.message || "Permintaan gagal diproses.",
      response.status,
      body.errors
    );
  }

  return body;
}

export const mobileApi = {
  baseUrl: API_BASE_URL,
  health: () => request<HealthData>("/health", { method: "GET" }),
  login: (payload: LoginPayload) =>
    request<Record<string, unknown>>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
