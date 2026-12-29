export interface ApiMeta {
  page?: number;
  per_page?: number;
  total?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  meta?: ApiMeta;
  errors?: Record<string, string[] | string> | string[];
}

export interface HealthData {
  service: string;
  version: string;
  status: string;
  database: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}
