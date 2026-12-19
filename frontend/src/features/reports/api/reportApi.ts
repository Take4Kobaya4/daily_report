import type { ReportRequest, ReportResponse } from "@/external/dto/report.dto";

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`API Error: ${status}`);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new ApiError(res.status);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const reportApi = {
  list: () => request<ReportResponse[]>("/api/reports"),
  get: (id: string) => request<ReportResponse>(`/api/reports/${id}`),
  create: (input: ReportRequest) =>
    request<ReportResponse>("/api/reports", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  update: (id: string, input: ReportRequest) =>
    request<ReportResponse>(`/api/reports/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    }),
  remove: (id: string) =>
    request<void>(`/api/reports/${id}`, { method: "DELETE" }),
};
