import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, reportApi } from "./reportApi";

function mockFetch(response: Response) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("reportApi", () => {
  it("作成時は JSON で POST し、レスポンスを返す", async () => {
    const body = { id: "1", title: "t" };
    const fetchMock = mockFetch(Response.json(body, { status: 201 }));
    const input = { reportDate: "2026-12-19", title: "t", content: "c" };

    await expect(reportApi.create(input)).resolves.toEqual(body);
    expect(fetchMock).toHaveBeenCalledWith("/api/reports", {
      method: "POST",
      body: JSON.stringify(input),
      headers: { "Content-Type": "application/json" },
    });
  });

  it("削除（204）は本文を読まずに undefined を返す", async () => {
    mockFetch(new Response(null, { status: 204 }));
    await expect(reportApi.remove("1")).resolves.toBeUndefined();
  });

  it("失敗時はステータスを持つ ApiError を投げる", async () => {
    mockFetch(Response.json({ message: "Not Found" }, { status: 404 }));
    const error = await reportApi.get("1").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(404);
  });
});
